import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
const root=path.resolve('dist/client');
const assets=[];
function walk(directory){for(const entry of fs.readdirSync(directory,{withFileTypes:true})){const full=path.join(directory,entry.name);if(entry.isDirectory())walk(full);else if(/\.(js|css|svg)$/.test(entry.name)&&entry.name!=='sw.js')assets.push('/'+path.relative(root,full).replaceAll('\\','/'));}}
walk(root);
const version=createHash('sha256').update(assets.sort().join('\n')).digest('hex').slice(0,16);
fs.writeFileSync(path.join(root,'offline-manifest.json'),JSON.stringify({version,assets}));
fs.writeFileSync(path.join(root,'sw.js'),fs.readFileSync('public/sw.js','utf8').replace('__BUILD_VERSION__',version));
console.log(`Prepared ${assets.length} offline assets (${version}).`);
