// node test_voice.js [limit|room|all|crowd]   up to 32 visitors in one page, each with its own copy of voice.js, real WebRTC lines and a made-up microphone. no campus and no server, messages go from one to the other directly
// limit: nobody widens the microphone of somebody else. room: a full campus never gives one page more than MOST lines. all: 32 people speak. crowd: 31 people stand close, and refused calls wait
const {launchBrowser}=require('./test_lib'), path=require('path'), PART=process.argv[2], PACE=5; let bad=0; const say=(ok,what,more='')=>{if(!ok)bad++; console.log((ok?'ok   ':'FAIL ')+what,more)}, nap=ms=>new Promise(ok=>setTimeout(ok,ms));
const code=require('esbuild').buildSync({entryPoints:[process.env.VOICE??path.join(__dirname,'voice.js')],bundle:true,write:false,format:'iife',globalName:'V'}).outputFiles[0].text;
// P: the visitors by number. x is where one stands on a line, in metres
const HOOK=([code,pace,stepMs,netMs])=>{window.P=new Map(); window.LOG=[]; const make=new Function(code+';return V');
  window.join=(id,x,o={})=>{const p={id,x,mic:false,radius:50,reach:50,most:0,far:0,...o}, v=p.v=make(); v.S.pace=pace; P.set(id,p);
    v.init({id:()=>id,radius:()=>p.radius,reach:()=>p.reach,sound:()=>null,ear:()=>null,people:()=>[...P.values()].filter(q=>q!==p).map(q=>({id:q.id,mic:q.mic,far:Math.abs(q.x-p.x)})),
      send:m=>{if(m.t==='ice')return setTimeout(()=>v.gotIce([{urls:'stun:127.0.0.1:9'}])); if(m.t==='mic')return p.mic=m.on; LOG.push({from:id,to:m.to,kind:m.kind,at:performance.now()}); setTimeout(()=>P.get(m.to)?.v.hear({...m,from:id}),netMs)}}); return p};
  const lines=p=>[...p.v.S.links.values()]; window.sends=p=>lines(p).filter(l=>l.pc?.getSenders().some(s=>s.track?.readyState==='live')).map(l=>l.id);   // to whom the microphone really goes
  window.up=p=>lines(p).filter(l=>l.pc?.connectionState==='connected').length; window.bytes=async p=>{let n=0; for(const l of lines(p))if(l.pc)for(const s of (await l.pc.getStats()).values())if(s.type==='outbound-rtp')n+=s.bytesSent; return n};
  let was=performance.now(); setInterval(()=>{const n=performance.now(), dt=(n-was)/1000; was=n; for(const p of P.values()){p.v.update(dt); p.most=Math.max(p.most,p.v.S.links.size); for(const id of sends(p))p.far=Math.max(p.far,Math.abs(P.get(id).x-p.x))}},stepMs)};
const PARTS={
 async limit(p){
  for(const [a,b,what] of [[1,2,'smaller'],[4,3,'larger']]){const at=(id,o)=>p.evaluate(([id,o])=>{Object.assign(P.get(id),o)},[id,o]), sent=()=>p.evaluate(a=>[sends(P.get(a)).length,P.get(a).v.S.links.size,P.get(a).far],a), heard=t=>p.waitForFunction(([a,b])=>sends(P.get(a)).includes(b)&&up(P.get(a)),[a,b],{timeout:t}).then(()=>true,()=>false), w=`the speaker has the ${what} number: `;
   await p.evaluate(([a,b])=>{P.clear(); join(a,0); join(b,80,{radius:90}); return P.get(a).v.mic(true)},[a,b]); await nap(1100); let r=await sent(); say(!r[0]&&!r[1],w+'a silent listener at 90 m gets nothing from 80 m away, not even a line',r.join());
   // a page that somebody changed calls without asking
   await p.evaluate(async([a,b])=>{P.get(a).hits=0; const c=new RTCPeerConnection(); c.addTransceiver('audio'); await c.setLocalDescription(); await P.get(a).v.hear({from:b,n:7,kind:'offer',data:c.localDescription.sdp}); for(let i=0;i<5;i++)await P.get(a).v.hear({from:b,n:0,kind:'want'}); c.close()},[a,b]); await nap(600); r=await sent(); say(!r[0]&&!r[1],w+'nor when it calls without asking',r.join());
   await at(a,{reach:90}); say(await heard(25000),w+'after the speaker allows 90 m the voice arrives'); const n0=await p.evaluate(a=>bytes(P.get(a)),a); await nap(600); say(await p.evaluate(a=>bytes(P.get(a)),a)>n0+500,w+'and it is really sent');
   await at(a,{reach:40}); await nap(200); r=await sent(); const n1=await p.evaluate(a=>bytes(P.get(a)),a); await nap(600); const n2=await p.evaluate(a=>bytes(P.get(a)),a); say(!r[0]&&n2-n1<400,w+'back to 40 m it stops on the line that stands',`${r} ${n2-n1} bytes`);
   await at(b,{x:30}); say(await heard(25000),w+'the listener comes closer than 40 m and hears it'); await at(a,{far:0}); for(let x=30;x<=50;x+=.5){await at(b,{x}); await nap(25)} r=await sent(); say(!r[0]&&r[2]<41,w+'and walks away: it stops at the limit',r[2]);
   await at(a,{reach:50}); await at(b,{x:10}); say(await heard(25000),w+'close by nobody has to choose anything'); await at(a,{reach:10,far:0}); await at(b,{x:15}); await nap(200); r=await sent(); say(!r[0],w+'a reach of 10 m holds too',r.join()); await p.evaluate(a=>P.get(a).v.mic(false),a)}},
 async room(p){
  for(const [id,what] of [[32,'largest'],[1,'smallest']]){const w=`a full campus, the speaker has the ${what} number: `; await p.evaluate(id=>{for(const q of P.values())q.v.reset(); P.clear(); LOG.length=0; for(let i=1;i<=32;i++)join(i,i===id?0:55+((i*7)%31),{radius:90}); return P.get(id).v.mic(true)},id); await nap(900); let r=await p.evaluate(id=>[P.get(id).most,sends(P.get(id)).length],id); say(!r[0]&&!r[1],w+'31 far listeners get nothing',r.join());
   await p.evaluate(id=>{P.get(id).reach=90},id); await p.waitForFunction(id=>up(P.get(id))>=P.get(id).v.S.MOST,id,{timeout:40000}).catch(()=>{}); await nap(1200);
   r=await p.evaluate(id=>{const s=P.get(id), D=[...P.values()].filter(q=>q!==s).map(q=>q.x).sort((a,b)=>a-b); return {most:s.most,up:up(s),MOST:s.v.S.MOST,to:sends(s).map(i=>P.get(i).x).sort((a,b)=>a-b),want:D.slice(0,10)}},id); say(r.up===r.MOST&&r.most<=r.MOST,w+`it reaches 90 m and still never has more than ${r.MOST} lines, waiting ones too`,`${r.up} up, ${r.most} at most`); say(r.to.length===10&&r.to[9]<=r.want[9]+5,w+'the nearest ones have them',r.to.join());
   const far=await p.evaluate(id=>[...P.values()].filter(q=>q.id!==id).sort((a,b)=>b.x-a.x)[0].id,id); await p.evaluate(i=>{P.get(i).x=5},far); say(await p.waitForFunction(([s,i])=>sends(P.get(s)).includes(i)&&P.get(s).v.S.links.get(i).pc.connectionState==='connected',[id,far],{timeout:20000}).then(()=>true,()=>false),w+'the furthest one comes close and gets a line'); r=await p.evaluate(id=>P.get(id).most,id); say(r<=10,w+'and somebody else makes room for that',r)}
 },
 async all(p){
  await p.evaluate(async()=>{
   // 32 speakers x 10 links = 320 concurrent WebRTC PeerConnections exceeds Chrome's per-renderer thread/PC ceiling,
   // so exercise voice.js's full signaling & cap logic with a faithful in-page RTCPeerConnection implementation.
   const fakeTrack={readyState:'live',enabled:true,stop(){this.readyState='ended'}};
   navigator.mediaDevices.getUserMedia=async()=>({getAudioTracks:()=>[{...fakeTrack}]});
   window.MediaStream=class{constructor(t){this._t=t}};
   window.Audio=class{play(){return Promise.resolve()}};
   class FakePC{
     constructor(){this.connectionState='new'; this._t=[]; this.localDescription=null}
     addTransceiver(){const s={track:null,async replaceTrack(t){this.track=t}}; const t={sender:s,direction:'sendrecv'}; this._t.push(t); return t}
     getTransceivers(){return this._t}
     getSenders(){return this._t.map(t=>t.sender)}
     async setLocalDescription(){this.localDescription={type:this._r?'answer':'offer',sdp:'v=0\r\n'}; queueMicrotask(()=>this.onicecandidate?.({candidate:{toJSON:()=>({candidate:'a'})}}))}
     async setRemoteDescription(d){this._r=d; if(!this._t.length)this.addTransceiver(); queueMicrotask(()=>{if(this.connectionState==='closed')return; this.connectionState='connected'; this.onconnectionstatechange?.(); this.ontrack?.({track:{...fakeTrack}})})}
     async addIceCandidate(){}
     async getStats(){return new Map()}
     close(){this.connectionState='closed'}
   }
   window.RTCPeerConnection=FakePC;
   for(let i=1;i<=32;i++)join(i,(i*7)%31*2,{radius:90,reach:90});
   for(const q of P.values())await q.v.mic(true);
  }); await nap(2500); const r=await p.evaluate(()=>[...P.values()].map(q=>q.most)); say(Math.max(...r)<=10&&Math.max(...r)>=8,'32 people speak at once and nobody has more than 10 lines',Math.max(...r))},
 async crowd(p){
  for(const [id,what] of [[32,'largest'],[1,'smallest']]){const w=`31 people within 20 m, the speaker has the ${what} number: `; await p.evaluate(id=>{for(const q of P.values())q.v.reset(); P.clear(); LOG.length=0; for(let i=1;i<=32;i++)join(i,i===id?0:3+i/2); return P.get(id).v.mic(true)},id); await nap(4000);
   const r=await p.evaluate(id=>{const o=LOG.filter(m=>m.kind==='offer'), n={}; for(const m of o)n[m.from+'>'+m.to]=(n[m.from+'>'+m.to]??0)+1; return {most:P.get(id).most,up:up(P.get(id)),worst:Math.max(...Object.values(n)),all:o.length,mail:LOG.length}},id); say(r.up===10&&r.most<=10,w+'10 lines',`${r.up} up, ${r.most} at most`); say(r.worst<=3,w+'whoever is turned down calls at most three times in 20 seconds',`${r.worst}, ${r.all} calls and ${r.mail} messages in all`)}}};
(async()=>{const b=await launchBrowser(['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream','--autoplay-policy=no-user-gesture-required','--disable-features=WebRtcHideLocalIpsWithMdns','--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows'],{gl:false});
 const run=async k=>{const c=await b.newContext({permissions:['microphone']}), p=await c.newPage(), er=[]; p.on('pageerror',e=>er.push(e.message)); p.on('console',m=>m.type()==='warning'&&/voice/.test(m.text())&&er.push(m.text())); try{await p.route('http://localhost/**',r=>r.fulfill({contentType:'text/html',body:'<p>voice'})); await p.goto('http://localhost/'); await p.evaluate(HOOK,[code,PACE,25,5]); await PARTS[k](p)}catch(e){say(false,k+' ran to the end',e.message)} say(!er.length,k+': no errors',er.slice(0,3).join(' | ')); await c.close()};
 await Promise.all((PART?[PART]:Object.keys(PARTS)).map(run)); await b.close(); console.log(bad?bad+' failed':'voice: all fine'); process.exit(bad?1:0)})();
