'use client';

import {useEffect, useRef, useState} from 'react';
import {LittleStar, OfficeDrawing} from './artwork';
import {Discovery, Envelope, Plant, Sock} from './discoveries';

const files = [
  {name:'A very important sock',tag:'PERSONAL EFFECTS',description:'One sock. One missing friend. A very small reunion.',item:'A PERFECT PAIR',hint:'Find its other half',icon:'sock'},
  {name:'A perfectly good someday',tag:'UNFINISHED BUSINESS',description:'Someone left this here while waiting for the right moment. Give it a little room to grow.',item:'A LITTLE BIT OF COURAGE',hint:'Grow a little beginning',icon:'plant'},
  {name:'Your missing page',tag:'DIGITAL WANDERERS',description:'We checked every drawer. The page isn’t here. But Pip has a letter for you.',item:'ONE (1) FOUND HUMAN',hint:'Open a letter from Pip',icon:'letter'},
];
const routes = [
  {title:'The front desk',href:'/',description:'A familiar place to start again.'},
  {title:'The lost property archive',href:'/archive',description:'Small stories from the things left behind.'},
  {title:'About the department',href:'/about',description:'Meet the office and its very small mission.'},
];
const pipLines = [
  'Oh! A person. I mostly get socks.',
  'Take your time. The internet can wait.',
  'My filing system runs on kindness. And biscuits.',
  'A wrong turn is still a turn you took. Very brave.',
  'Between us, I’ve never actually found the stapler.',
];
function distance(a:string,b:string) {
  const row=Array.from({length:b.length+1},(_,i)=>i);
  for(let i=1;i<=a.length;i++){let previous=row[0];row[0]=i;for(let j=1;j<=b.length;j++){const old=row[j];row[j]=Math.min(row[j]+1,row[j-1]+1,previous+(a[i-1]===b[j-1]?0:1));previous=old;}}
  return row[b.length];
}
function playTone(context:AudioContext,celebrate=false) {
  if(context.state==='closed')return;
  void context.resume().catch(()=>{});
  (celebrate?[523.25,659.25,783.99]:[523.25]).forEach((frequency,index)=>{
    const oscillator=context.createOscillator(); const gain=context.createGain();
    const start=context.currentTime+index*.11;
    oscillator.type='sine';oscillator.frequency.value=frequency;
    gain.gain.setValueAtTime(0,start);gain.gain.linearRampToValueAtTime(.035,start+.015);gain.gain.exponentialRampToValueAtTime(.0001,start+.25);
    oscillator.connect(gain);gain.connect(context.destination);oscillator.start(start);oscillator.stop(start+.26);
    oscillator.onended=()=>{oscillator.disconnect();gain.disconnect();};
  });
}
function DownloadReceipt() {
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="700" viewBox="0 0 1000 700"><rect width="1000" height="700" fill="#f5f0dc"/><rect x="35" y="35" width="930" height="630" rx="8" fill="none" stroke="#243c47" stroke-width="2"/><rect x="49" y="49" width="902" height="602" rx="3" fill="none" stroke="#243c47" stroke-dasharray="3 7"/><g text-anchor="middle" fill="#243c47"><text x="500" y="110" font-family="Arial" font-size="16" letter-spacing="4">THE DEPARTMENT OF LOST PAGES</text><text x="500" y="180" font-family="Georgia" font-size="22" font-style="italic">Visitor receipt · No. 00404</text><text x="500" y="305" font-family="Georgia" font-size="86">Officially found.</text><text x="500" y="365" font-family="Georgia" font-size="28">You took a wrong turn. You made something good of it.</text><text x="500" y="440" font-family="Arial" font-size="18">A sock reunited. A someday grown. A little kindness found.</text><text x="500" y="555" font-family="Georgia" font-size="30" font-style="italic">Filed with love, Pip</text><text x="500" y="606" font-family="Arial" font-size="13" letter-spacing="3">YOU ARE HERE. THAT COUNTS.</text></g><g transform="translate(760 495) rotate(-12)"><rect width="155" height="65" rx="4" fill="none" stroke="#ad4c36" stroke-width="4"/><text x="78" y="28" text-anchor="middle" fill="#ad4c36" font-family="Arial" font-size="17" font-weight="bold">FOUND</text><text x="78" y="50" text-anchor="middle" fill="#ad4c36" font-family="Arial" font-size="17" font-weight="bold">&amp; LOVED</text></g></svg>`;
  const url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));
  const link=document.createElement('a');link.href=url;link.download='officially-found-visitor-receipt.svg';link.click();
  setTimeout(()=>URL.revokeObjectURL(url),10000);
}

export default function Office({home=false}:{home?:boolean}) {
  const [path,setPath]=useState('/a-page-that-wandered-away');
  const [query,setQuery]=useState(''); const [searched,setSearched]=useState(false);
  const [selected,setSelected]=useState<number|null>(null); const [ready,setReady]=useState(false);
  const [found,setFound]=useState<number[]>([]); const [note,setNote]=useState('');
  const [saveStatus,setSaveStatus]=useState('Only saved in this browser.');
  const [returning,setReturning]=useState(false); const [speech,setSpeech]=useState('Psst. The drawers have stories.');
  const [sound,setSound]=useState(false); const [soundError,setSoundError]=useState('');
  const dialog=useRef<HTMLDialogElement>(null);const lastTrigger=useRef<HTMLElement|null>(null);
  const search=useRef<HTMLInputElement>(null); const audio=useRef<AudioContext|null>(null);const pipIndex=useRef(0);

  useEffect(()=>{
    setPath(window.location.pathname);
    try {
      setReturning(sessionStorage.getItem('lost-visitor')==='yes');sessionStorage.setItem('lost-visitor','yes');
      setNote(localStorage.getItem('lost-note')||'');
      const progress=JSON.parse(localStorage.getItem('lost-found-v2')||'[]');
      if(Array.isArray(progress))setFound([...new Set(progress.filter((i:unknown):i is number=>typeof i==='number'&&[0,1,2].includes(i)))]);
    }catch{}
    return ()=>{if(audio.current&&audio.current.state!=='closed')void audio.current.close().catch(()=>{});};
  },[]);
  useEffect(()=>{
    if(selected!==null&&!dialog.current?.open)dialog.current?.showModal();
    if(selected===null)dialog.current?.close();
  },[selected]);
  useEffect(()=>{
    function shortcut(e:KeyboardEvent){const target=e.target as HTMLElement; if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&selected===null&&!target.closest('input,textarea,[contenteditable="true"]')){e.preventDefault();search.current?.focus();}}
    window.addEventListener('keydown',shortcut);return()=>window.removeEventListener('keydown',shortcut);
  },[selected]);

  function chime(celebrate=false){if(sound&&audio.current)playTone(audio.current,celebrate);}
  function toggleSound(){
    if(sound){setSound(false);void audio.current?.suspend().catch(()=>{});return;}
    try{if(!audio.current||audio.current.state==='closed')audio.current=new AudioContext();setSound(true);setSoundError('');playTone(audio.current);}catch{setSoundError('Sound isn’t available in this browser.');}
  }
  function hello(){setSpeech(pipLines[pipIndex.current%pipLines.length]);pipIndex.current++;chime();}
  function open(index:number){if(!dialog.current?.open)lastTrigger.current=document.activeElement as HTMLElement;setReady(found.includes(index));setSelected(index);chime();}
  function close(){dialog.current?.close();setSelected(null);lastTrigger.current?.focus();}
  function stamp(){
    if(selected===null||selected>2||!ready||found.includes(selected))return;
    const next=[...found,selected];setFound(next);try{localStorage.setItem('lost-found-v2',JSON.stringify(next));}catch{}
    setSpeech(next.length===3?'Three little wonders. One officially found human.':'A little less lost. A little more lovely.');chime(true);
  }
  function saveNote(){try{localStorage.setItem('lost-note',note);setSaveStatus('Tucked away on this device.');}catch{setSaveStatus('This browser couldn’t save your note. You can still copy it.');}}

  const best=routes.slice().sort((a,b)=>distance(path.slice(0,128),a.href)-distance(path.slice(0,128),b.href))[0];
  const guess=distance(path.slice(0,128),best.href)<=3?best:routes[0];
  const normalized=query.trim().toLowerCase();
  const matches=routes.filter(r=>(r.title+' '+r.href+' '+r.description).toLowerCase().includes(normalized));
  const nextFile=files.findIndex((_,i)=>!found.includes(i));
  const complete=found.length===3;
  const current=selected!==null&&selected<3?files[selected]:null;
  const stamped=selected!==null&&found.includes(selected);

  return <div className="site-shell">
    <a className="skip-link" href="#main">Skip to the front desk</a>
    <header className="header">
      <a className="brand" href="/" aria-label="The Department of Lost Pages home"><span className="brand-seal"><LittleStar/></span><span>THE DEPARTMENT<br/>OF LOST PAGES<span className="brand-period">.</span></span></a>
      <div className="header-right"><button className="sound-toggle" onClick={toggleSound} aria-pressed={sound}><span aria-hidden="true">{sound?'♫':'♪'}</span> Sound {sound?'on':'off'}</button><button className="pass-button" onClick={()=>open(3)}><span aria-hidden="true">✳</span> Visitor pass <b>{found.length}/3</b></button><a className="home-link" href="/">Back to somewhere <span className="home-icon" aria-hidden="true">⌂</span></a></div>
    </header>
    {soundError&&<p className="sound-error" role="status">{soundError}</p>}
    <main id="main">
      <section className="hero">
        <div className="hero-copy"><p className="eyebrow"><span className="tiny-cross">✳</span>{home?'A SMALL OFFICE. A BIG SOFT SPOT.':'ERROR 404 · MISPLACED, NOT FORGOTTEN'}</p>
          <h1>{home?<>Every lost page<br/>deserves a<br/><em>way home.</em></>:<>Some pages<br/>take a little<br/><em>detour.</em></>}</h1>
          <p className="hero-description">{home?'Welcome to the internet’s lost-and-found. Meet Pip, open a drawer, and turn a wrong turn into a little wonder.':'The page you’re looking for has wandered off. Pip’s filed a report. While we look, there are a few other things that need finding.'}</p>
          <div className="hero-actions"><a className="primary-button" href={home?'/a-page-that-wandered-away':'/'}>{home?'Take a wrong turn':'Let’s get you home'}<span aria-hidden="true">⌂</span></a><button className="text-button" onClick={()=>open(nextFile===-1?3:nextFile)}>Stay for a little wonder</button></div>
          <div className="mini-pass"><div className="mini-stamps" aria-hidden="true">{['♧','✳','♡'].map((symbol,i)=><span key={i} className={found.includes(i)?'collected':''}>{found.includes(i)?'✓':symbol}</span>)}</div><button onClick={()=>open(3)}>{complete?'Your visitor receipt is ready':`${found.length} of 3 little wonders found`}<small>{returning?'Welcome back. Your place is saved.':'No rush. No wrong answers. Just a detour.'}</small></button></div>
        </div>
        <div className="hero-visual"><div className="big-404" aria-hidden="true">404<span className="code-star">✳</span></div><OfficeDrawing onOpen={open} onPip={hello} found={found} speech={speech}/><button className="file-sticker" onClick={()=>open(3)} aria-label="Open your visitor pass"><span>{complete?<>OFFICIALLY<br/>FILED AS</>:<>NOT ALL WHO<br/>WANDER ARE</>}</span><strong>{complete?'found.':'lost.'}</strong></button></div>
      </section>
      <section className="recovery" aria-labelledby="recovery-heading"><div className="recovery-heading"><span className="folder-symbol" aria-hidden="true">⌕</span><div><p className="eyebrow">LET’S RETRACE YOUR STEPS</p><h2 id="recovery-heading">Looking for something specific?</h2></div></div><form className="search-form" role="search" onSubmit={e=>{e.preventDefault();setSearched(true);}}><label className="sr-only" htmlFor="search">Search this department</label><input ref={search} id="search" placeholder="A page, a place, a little direction…" value={query} onChange={e=>setQuery(e.target.value)} autoComplete="off" aria-controls="route-results"/><kbd aria-hidden="true">/</kbd><button type="submit" aria-label="Find a page">Find it <span aria-hidden="true">⌕</span></button></form></section>
      {(searched||normalized)&&<section id="route-results" className="search-results" aria-live="polite"><div className="results-heading"><h2>{matches.length?'A few places that do exist':'No matching file. These places are still open.'}</h2><button onClick={()=>{setQuery('');setSearched(false);search.current?.focus();}} aria-label="Clear search">Clear</button></div><div className="route-grid">{(matches.length?matches:routes).map(r=><a href={r.href} key={r.href}><strong>{r.title}</strong><span>{r.description}</span><code>{r.href}</code></a>)}</div></section>}
      {!home&&<div className="case-line"><span>YOUR MISSING ADDRESS <code>{path}</code></span><a href={guess.href}>Perhaps you meant {guess.href==='/'?'the front desk':guess.href}?</a></div>}
      <section className="wonder-desk" aria-labelledby="wonders-title"><div className="desk-heading"><div><p className="eyebrow">THE LOST & FOUND COUNTER</p><h2 id="wonders-title">A little curiosity.<br/><em>A rather good detour.</em></h2></div><p>Three drawers. Three tiny good things.<br/>Find them all. Pip has a receipt with your name on it.<br/><span>(Well, “found human.” Pip’s bad with names.)</span></p></div><div className="wonder-grid">{files.map((file,i)=><button className={'wonder-card '+(found.includes(i)?'wonder-found':'')} key={file.name} onClick={()=>open(i)}><span className="card-status">{file.tag}<b>{found.includes(i)?'✓ FOUND':'UNCLAIMED'}</b></span><div className="card-art">{i===0?<Sock/>:i===1?<Plant stage={found.includes(1)?3:1}/>:<Envelope open={found.includes(2)}/>}</div><h3>{file.name}</h3><p>{file.hint}</p><span className="card-action">{found.includes(i)?'Visit this little wonder':'Open the file'} <span aria-hidden="true">+</span></span></button>)}</div><div className={'quest-bottom '+(complete?'quest-complete':'')}><div className="quest-progress"><div className="progress-track"><span style={{width:(found.length/3*100)+'%'}}/></div><span role="status">{complete?'All three found. The department is delighted.':`${found.length} of 3 wonders filed. A small adventure, at your own pace.`}</span></div><button className="text-button" onClick={()=>open(complete?3:nextFile)}>{complete?'Collect your visitor receipt':'Find the next little thing'}</button></div></section>
    </main>
    <footer><span>A little lost is still a little adventure.</span><nav aria-label="Footer"><a href="/archive">The archive</a><a href="/about">About this place</a><span>Made with a little kindness <span aria-hidden="true">✳</span></span></nav></footer>

    <dialog ref={dialog} onCancel={e=>{e.preventDefault();close();}} onClick={e=>{if(e.target===e.currentTarget)close();}} aria-labelledby="file-title" className={selected===3?'receipt-dialog':'discovery-dialog'}>
      <div className="file-modal"><button className="close-modal" onClick={close} aria-label="Close the file">×</button>
        {current&&selected!==null?<>
          <p className="eyebrow">DEPARTMENT OF LOST PAGES · {current.tag}</p><h2 id="file-title">{current.name}</h2><p>{current.description}</p>
          <Discovery key={selected} index={selected} done={stamped} onReady={()=>setReady(true)}/>
          <div className={'claim-slip '+(stamped?'is-stamped':'')}><span>CONTENTS OF THIS FILE</span><strong>{current.item}</strong><button className={'stamp-button '+(stamped?'filed-button':'')} aria-disabled={stamped||!ready} onClick={stamp}>{stamped?'✓ FOUND & LOVED':ready?'Stamp this as found':'A little discovery first'}</button></div>
          <p className="small-note" role="status">{stamped?'Pip has made it official. A small win for the filing system.':ready?'That’s a little wonder worth keeping. Give it a stamp.':'A tiny good thing. No forms, no fees.'}</p>
          {selected===2&&<div className="note-box"><label htmlFor="note">Leave a note for your future lost self</label><textarea id="note" maxLength={180} value={note} placeholder="You found your way last time. You will again." onChange={e=>{setNote(e.target.value);setSaveStatus('Only saved in this browser.');}}/><button onClick={saveNote}>Keep this note</button><span role="status">{saveStatus}</span></div>}
          {stamped&&<button className="next-discovery" onClick={()=>open(complete?3:nextFile)}>{complete?'Your visitor receipt is ready':'Discover the next drawer'} <span aria-hidden="true">✳</span></button>}
        </>:<div className={'visitor-receipt '+(complete?'receipt-complete':'')}>
          <p className="eyebrow">THE DEPARTMENT OF LOST PAGES</p><div className="receipt-spark" aria-hidden="true">✳</div><p className="receipt-number">Visitor receipt · No. 00404</p><h2 id="file-title">{complete?'Officially found.':'Your little detour.'}</h2><p>{complete?'You took a wrong turn. You made something good of it.':'Three little wonders are waiting to be found. Your place is saved in this browser.'}</p><div className="receipt-stamps">{files.map((file,i)=><button key={file.name} className={found.includes(i)?'earned':''} onClick={()=>open(i)} aria-label={(found.includes(i)?'Revisit: ':'Discover: ')+file.name}><span aria-hidden="true">{found.includes(i)?'✓':['♧','✳','♡'][i]}</span><strong>{['A pair reunited','A someday grown','A kindness found'][i]}</strong><small>{found.includes(i)?'FILED WITH LOVE':'WAITING FOR YOU'}</small></button>)}</div>
          {complete?<><div className="receipt-love">FOUND & LOVED</div><p className="receipt-signature">Filed with love, Pip</p><button className="primary-button receipt-download" onClick={DownloadReceipt}>Keep your visitor receipt <span aria-hidden="true">♡</span></button><p className="download-note">An illustrated SVG keepsake. Yours to save.</p></>:<button className="primary-button" onClick={()=>open(nextFile===-1?0:nextFile)}>Find a little wonder <span aria-hidden="true">✳</span></button>}
          <div className="receipt-motto">YOU ARE HERE. THAT COUNTS.</div>
        </div>}
        <a className="modal-home" href="/">The front desk is always here</a>
      </div>
    </dialog>
  </div>;
}
