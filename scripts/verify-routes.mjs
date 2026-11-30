// Check actual document semantics rather than inferring status from page copy.
const base = process.argv[2] || 'http://localhost:5173';
const cases = [['/',200],['/about',200],['/archive',200],['/favicon.svg',200],['/visitor-receipt.svg',200],['/ghost',404],['/deep/lost/page',404],['/unknown-asset.svg',404]];
for (const [path,status] of cases) {
  for (const method of ['GET','HEAD']) {
    const response=await fetch(new URL(path,base),{method,redirect:'manual'});
    if(response.status!==status)throw new Error(`${method} ${path}: expected ${status}, received ${response.status}`);
    if(method==='GET'&&status===404){const body=await response.text();if(!body.includes('MISPLACED, NOT FORGOTTEN')||!body.includes('Let’s get you home'))throw new Error(`Missing custom recovery UI at ${path}`);}
    console.log(`${method} ${path}: ${response.status}`);
  }
}
console.log('All live document and asset route checks passed.');
