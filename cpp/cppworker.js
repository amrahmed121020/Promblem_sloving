// Real C++ compiler (clang + lld compiled to WebAssembly) running inside the student's browser.
const BASE=new URL('.',self.location.href).href;
let CL,LD,cMod,lMod,FILES,DATA,inited=false;
const say=m=>self.postMessage(m);
async function unzip(ab){return new Response(new Blob([ab]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()}
async function getBin(name,pct){
 const r=await fetch(BASE+name);if(!r.ok)throw new Error('download '+name+' '+r.status);
 let ab=await r.arrayBuffer();const u=new Uint8Array(ab);
 if(u[0]===0x1f&&u[1]===0x8b)ab=await unzip(ab);
 say({type:'progress',pct});return ab}
async function init(){
 importScripts(BASE+'clang-glue.js');CL=createClang;importScripts(BASE+'lld-glue.js');LD=createClang;
 let n=0;const [c,l,s]=await Promise.all([getBin('clang.wasm.gz',45),getBin('lld.wasm.gz',70),getBin('sysroot.bin.gz',90)]);
 [cMod,lMod]=await Promise.all([WebAssembly.compile(c),WebAssembly.compile(l)]);
 const hl=new DataView(s).getUint32(0,true);
 FILES=JSON.parse(new TextDecoder().decode(new Uint8Array(s,4,hl)));DATA=new Uint8Array(s,4+hl);
 inited=true;say({type:'progress',pct:100});say({type:'ready'})}
const mk=(F,mod,name,errs)=>F({noInitialRun:true,thisProgram:name,print:()=>{},printErr:s=>errs.push(s),
 instantiateWasm:(imp,cb)=>{WebAssembly.instantiate(mod,imp).then(i=>cb(i));return {}}});
function mkdirp(FS,dir,seen){if(seen.has(dir))return;const p=dir.slice(0,dir.lastIndexOf('/'));if(p)mkdirp(FS,p,seen);try{FS.mkdir(dir)}catch(e){}seen.add(dir)}
function fill(FS,pred){const seen=new Set();for(const [p,o,l] of FILES){if(!pred(p))continue;mkdirp(FS,p.slice(0,p.lastIndexOf('/')),seen);FS.writeFile(p,DATA.subarray(o,o+l))}}
const clean=t=>t.replace(/\x1b\[[0-9;]*m/g,'').split('/work/main.cpp').join('solution.cpp');
async function build(code){
 const errs=[],c=await mk(CL,cMod,'clang++',errs);
 fill(c.FS,p=>p.startsWith('/sysroot/include')||p.startsWith('/sysroot/lib/clang'));
 mkdirp(c.FS,'/work',new Set());c.FS.writeFile('/work/main.cpp',code);
 const ex=c.callMain(['-std=c++17','-target','wasm32-wasip1','--sysroot=/sysroot','-resource-dir','/sysroot/lib/clang/22','-isystem','/sysroot/include/wasm32-wasip1/c++/v1','-I','/sysroot/include/cpp23-overlay','-include','/sysroot/include/quiz_compat.h','-O0','-fno-exceptions','-w','-ferror-limit=8','-c','-o','/work/main.o','/work/main.cpp']);
 if(ex!==0)return{err:clean(errs.join('\n'))};
 const obj=c.FS.readFile('/work/main.o'),l=await mk(LD,lMod,'wasm-ld',errs);
 fill(l.FS,p=>p.startsWith('/sysroot/lib/wasm32-wasip1'));mkdirp(l.FS,'/work',new Set());l.FS.writeFile('/work/main.o',obj);
 const lx=l.callMain(['--allow-undefined','--max-memory=268435456','-z','stack-size=4194304','-L/sysroot/lib/wasm32-wasip1','/sysroot/lib/wasm32-wasip1/crt1.o','/work/main.o','-lc','-lc++','-lc++abi','-o','/work/main.wasm']);
 if(lx!==0)return{err:clean(errs.join('\n'))};
 return{wasm:l.FS.readFile('/work/main.wasm')}}
function exec(wasm,stdin){
 const IN=new TextEncoder().encode(stdin),out=[],err=[];let pos=0,total=0,mem;
 const dv=()=>new DataView(mem.buffer),u8=()=>new Uint8Array(mem.buffer),MAX=1<<20;
 const zero2=(a,b)=>{dv().setUint32(a,0,true);dv().setUint32(b,0,true);return 0};
 const W={args_sizes_get:zero2,args_get:()=>0,environ_sizes_get:zero2,environ_get:()=>0,
  clock_time_get:(id,pr,p)=>{dv().setBigUint64(p,BigInt(Date.now())*1000000n,true);return 0},
  clock_res_get:(id,p)=>{dv().setBigUint64(p,1000000n,true);return 0},
  fd_close:()=>0,fd_fdstat_set_flags:()=>0,fd_sync:()=>0,fd_datasync:()=>0,fd_advise:()=>0,fd_allocate:()=>0,fd_tell:()=>0,
  fd_fdstat_get:(fd,p)=>{const v=dv();v.setUint8(p,fd<3?2:4);v.setUint16(p+2,0,true);v.setBigUint64(p+8,0xffffffffffffffffn,true);v.setBigUint64(p+16,0xffffffffffffffffn,true);return 0},
  fd_seek:(fd,o,w,p)=>{dv().setBigUint64(p,0n,true);return fd<3?70:0},
  fd_write:(fd,iov,n,np)=>{const v=dv(),m=u8();let t=0;for(let i=0;i<n;i++){const p=v.getUint32(iov+i*8,true),l=v.getUint32(iov+i*8+4,true);const b=m.slice(p,p+l);(fd===2?err:out).push(b);t+=l;total+=l}
   v.setUint32(np,t,true);if(total>MAX)throw{exitCode:-2};return 0},
  fd_read:(fd,iov,n,np)=>{const v=dv(),m=u8();let t=0;if(fd===0){for(let i=0;i<n;i++){const p=v.getUint32(iov+i*8,true),l=v.getUint32(iov+i*8+4,true),k=Math.min(l,IN.length-pos);m.set(IN.subarray(pos,pos+k),p);pos+=k;t+=k;if(k<l)break}}
   v.setUint32(np,t,true);return 0},
  fd_prestat_get:()=>8,fd_prestat_dir_name:()=>8,fd_filestat_get:()=>0,path_open:()=>44,
  proc_exit:c=>{throw{exitCode:c}},proc_raise:()=>0,sched_yield:()=>0,poll_oneoff:()=>0,
  random_get:(p,l)=>{const a=new Uint8Array(l);crypto.getRandomValues(a);u8().set(a,p);return 0}};
 const imp=new Proxy(W,{get:(t,p)=>p in t?t[p]:()=>52});
 const inst=new WebAssembly.Instance(new WebAssembly.Module(wasm),{wasi_snapshot_preview1:imp,wasi_unstable:imp,env:new Proxy({},{get:()=>()=>0})});
 mem=inst.exports.memory;let exitCode=0,trap='';
 try{inst.exports._start()}catch(e){if(e&&typeof e==='object'&&'exitCode' in e)exitCode=e.exitCode;else{exitCode=134;trap=String(e&&e.message||e)}}
 const dec=a=>{let n=0;a.forEach(x=>n+=x.length);const r=new Uint8Array(n);let o=0;a.forEach(x=>{r.set(x,o);o+=x.length});return new TextDecoder().decode(r)};
 return{stdout:dec(out),stderr:dec(err),exitCode,trap}}
self.onmessage=async e=>{
 const m=e.data;
 if(m.type==='init'){try{await init()}catch(x){say({type:'initerror',message:String(x&&x.message||x)})}return}
 if(m.type==='run'){
  const t0=Date.now();
  try{
   const b=await build(m.code);
   if(b.err){say({type:'result',id:m.id,stage:'compile',ok:false,stderr:b.err,stdout:'',exitCode:1,ms:Date.now()-t0});return}
   say({type:'compiled',id:m.id});
   const r=exec(b.wasm,m.stdin||'');
   say({type:'result',id:m.id,stage:'run',ok:r.exitCode===0,stdout:r.stdout,stderr:r.stderr+(r.trap?'\nProgram crashed: '+r.trap:''),exitCode:r.exitCode,ms:Date.now()-t0});
  }catch(x){say({type:'result',id:m.id,stage:'compile',ok:false,stdout:'',stderr:'Internal error: '+String(x&&x.message||x),exitCode:1,ms:Date.now()-t0})}
 }};
