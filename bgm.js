/* 배경음악: 작게 반복 재생 · 화면 분위기에 맞춰 무작위 · ESC 또는 🎵 버튼으로 끄기 · 녹음 중이거나 다른 소리가 나면 자동으로 멈춤 (곡은 직접 만든 것) */
(()=>{const L={hop:30.4762,sunny:33.1034,skip:29.0909,snack:34.2857,star:31.3044,cloud:32.7273,party:28.2353,march:32.5424,sneak:35.5556,heart:38.4,drive:30.9677,splash:32},VOL0=.75;let VOL=VOL0;
 const R=a=>a[Math.floor(Math.random()*a.length)],ls=v=>{try{if(v==null)return sessionStorage.getItem('bgm_on');sessionStorage.setItem('bgm_on',v)}catch{}}/* 끄기는 이번 방문에만 적용, 다시 접속하면 켜짐 */;
 let want=ls()!=='0',ctx=null,g=null,src=null,name='',at=0,mic=0,seq=0,list=['sunny','hop'],quiet=true,sus=0;
 const st=document.createElement('style');st.textContent='#funb{position:fixed;right:max(8px,env(safe-area-inset-right));top:max(6px,env(safe-area-inset-top));z-index:6;display:flex;gap:6px}#funb button{width:32px;height:32px;border:0;border-radius:50%;padding:0;background:#ffffffe0;font-size:16px;line-height:32px;box-shadow:0 2px 7px #00000018;cursor:pointer}#funb button:active{transform:scale(.9)}#funb .off{opacity:.65}body.in #dice{display:none}@media(max-height:720px){body.in #funb{top:2px}body.in #funb button{width:26px;height:26px;line-height:26px;font-size:13px}}#bgmT{position:fixed;right:max(8px,env(safe-area-inset-right));top:calc(max(6px,env(safe-area-inset-top)) + 38px);z-index:6;background:#ffffffe8;color:#5e4035;border-radius:99px;padding:5px 11px;font:400 12px/1.2 Jua,"Noto Sans KR",sans-serif;box-shadow:0 2px 7px #00000018;pointer-events:none}#bgmT[hidden],body.in #bgmT{display:none}@media print{#funb,#bgmT{display:none}}';document.head.append(st);
 const box=document.createElement('div');box.id='funb';box.innerHTML='<button id="dice" type="button" title="다른 화면 보기" aria-label="다른 화면 보기">🎲</button><button id="bgmB" type="button"></button>';document.body.append(box);
 const tip=document.createElement('span');tip.id='bgmT';tip.textContent='화면을 누르면 음악이 나와요 ♪';tip.hidden=true;document.body.append(tip);
 const B=document.getElementById('bgmB'),paint=()=>{B.textContent=want?'🎵':'🔇';B.className=want?'':'off';B.title=want?'배경음악 끄기 (ESC)':'배경음악 켜기';B.setAttribute('aria-label',B.title)};paint();
 const busy=()=>mic>0||document.body.classList.contains('rec')||(typeof recBusy!=='undefined'&&recBusy)||(typeof talkCur==='function'&&talkCur());
 async function start(n){const id=++seq;try{const b=await ctx.decodeAudioData(await(await fetch('bgm/'+n+'.mp3')).arrayBuffer());if(id!==seq||!want)return;
   const t=ctx.currentTime;const o=src;if(o){o.v.gain.setTargetAtTime(0,t,.25);o.stop(t+1.4)}
   const s=ctx.createBufferSource(),v=ctx.createGain();s.buffer=b;s.loop=true;s.loopStart=.12;s.loopEnd=.12+L[n];s.v=v;v.gain.value=src?0:1;if(src)v.gain.setTargetAtTime(1,t,.2);s.connect(v).connect(g);s.start(t,.36);src=s;name=n;at=t}catch(e){}}
 const next=a=>{const c=a.filter(n=>n!==name);start(R(c.length?c:Object.keys(L).filter(n=>n!==name)))};
 function tick(){if(!ctx)return;const q=!want||document.hidden||busy();if(q!==quiet){quiet=q;clearTimeout(sus);g.gain.cancelScheduledValues(ctx.currentTime);
    if(q){g.gain.setTargetAtTime(0,ctx.currentTime,.04);sus=setTimeout(()=>ctx.suspend(),220)}else{ctx.resume();g.gain.setTargetAtTime(VOL,ctx.currentTime,.06)}}
  if(want&&!src&&!seq)next(list);/* 누르자마자 나오도록 미리 받아 둠 */if(!q&&ctx.state==='running'){tip.hidden=true;if(src&&VOL===VOL0&&ctx.currentTime-at>L[name]*2)at=1e9,next(Math.random()<.5?list:Object.keys(L))}}
 function wake(){if(!want)return;if(!ctx){ctx=new(window.AudioContext||webkitAudioContext)();g=ctx.createGain();g.gain.value=0;g.connect(ctx.destination)}if(ctx.state!=='running'&&!document.hidden&&!busy())ctx.resume();tick()}
 const off=()=>{want=false;tip.hidden=true;ls('0');paint();tick()},on=()=>{want=true;ls('1');paint();wake()};
 B.onclick=()=>want&&ctx&&ctx.state==='running'?off():want&&!ctx?on():want?off():on();
 for(const e of['pointerdown','mousedown','pointerup','touchend','click','keydown'])addEventListener(e,v=>{if(v.key==='Escape'||v.target?.closest?.('#bgmB'))return;wake()},{passive:true});
 addEventListener('keydown',e=>{if(e.key==='Escape'&&want)off()});document.addEventListener('visibilitychange',tick);setInterval(tick,250);
 /* 마이크를 켜기 직전에 음악을 끄고, 마이크가 꺼지면 다시 켬 (녹음에 섞이지 않게) */
 const M=navigator.mediaDevices;if(M?.getUserMedia){const gum=M.getUserMedia.bind(M);M.getUserMedia=async c=>{mic++;tick();if(ctx)await new Promise(r=>setTimeout(r,260));
   try{const s=await gum(c),w=setInterval(()=>{if(s.getTracks().every(t=>t.readyState==='ended')){clearInterval(w);mic--}},300);return s}catch(e){mic--;throw e}}}
 window.BGM={mood(a){list=a;if(ctx&&want){seq++;next(a)}},
  /* 결과에 맞는 곡을 정해서(무작위 아님) 아주 작고 잔잔하게 */
  result(st){const M={hungry:'snack',play:'hop',happy:'sunny',lonely:'heart',sleepy:'star',annoyed:'cloud',unknown:'cloud'},n=M[st]||'cloud';list=[n];VOL=.28;if(ctx&&g&&!quiet)g.gain.setTargetAtTime(VOL,ctx.currentTime,.3);if(ctx&&want&&name!==n){seq++;start(n)}},
  normal(){VOL=VOL0;list=['sunny','hop'];if(ctx&&g&&!quiet)g.gain.setTargetAtTime(VOL,ctx.currentTime,.3)},get state(){return{want,name,quiet,ctx:ctx?.state,vol:g?.gain.value}}};
 try{wake()}catch{}
 setTimeout(()=>{if(want&&ctx&&ctx.state!=='running')tip.hidden=false},700);
})();
