/* 첫 화면 포스터: 열 때마다 분위기(그림·문구·색·장식·음악)가 한 세트로 무작위로 바뀜 (최근 것은 피함) */
(()=>{const A=document.title.startsWith('아가톡'),pick=$('pick'),R=a=>a[Math.floor(Math.random()*a.length)];
 /* 위, 아래, 언덕 셋, 버튼·제목 */
 const T={pink:['#ffd6e3','#fff1ee','#f8b9cf','#fbd0ae','#d2c4f3','#c93a72'],blue:['#c9dcfb','#eef4ff','#a3c1f2','#bfd3fa','#cfc6f5','#3466bd'],sky:['#c8eefb','#effbff','#9bd8ef','#bdeadb','#c6d9f8','#14728f'],
  white:['#ffffff','#fffaf6','#fbe4ea','#fdf0dc','#e6eefa','#7a5646'],mint:['#cdf3e1','#f1fdf7','#a2ddc2','#d4edb0','#b9e2ee','#1f7a56'],lavender:['#e2d7fb','#f8f4ff','#c9b7f2','#f6c9dd','#bfd3fa','#6f50b8'],lemon:['#fff0bd','#fffbea','#fbd98a','#fbc8a8','#cfe8b8','#9a5a0c'],
  peach:['#ffe0c7','#fff6ec','#ffc7a1','#ffe1a6','#f9c7d3','#b04f18'],aqua:['#c3f2ef','#effcfb','#94dcd8','#bfe6fb','#fbe9b6','#0f746d'],night:['#cbcdf6','#f4f0ff','#b4b3ec','#cbc5f5','#f3cbe3','#574cad']};
 const M={hello:{c:["sky", "lemon", "white", "mint"],d:'·',m:["sunny", "hop", "skip"],t:["야옹에도 뜻이 있다냥", "멍멍, 접수했개!", "눈빛만 봐도 안다냥", "오늘도 반갑개!", "집사야, 나 왔다냥"],s:[["안녕하개!", "반갑개", "쓰다듬개"],["왔냥?", "안냥!", "집사 왔냥"]]},
  meal:{c:["peach", "lemon"],d:'🦴🐟',m:["snack", "hop"],t:["밥심으로 산다냥", "밥그릇은 사랑이개", "한 입만 더 주개", "오늘 메뉴는 뭐냥?"],s:[["밥 주개", "냠냠하개", "한 그릇 더!"],["배고프냥", "밥 달라냥", "맛있겠냥"]]},
  play:{c:["mint", "sky"],d:'⭐',m:["hop", "skip", "party"],t:["공놀이는 못 참개!", "공 던지면 달리개", "사냥 본능 발동이냥", "5분만 더 놀자냥"],s:[["던지개!", "신나개!", "공이개!"],["잡았다냥!", "놀자냥", "폴짝!"]]},
  sleep:{c:["night", "lavender"],d:'★',m:["cloud", "star"],t:["꿈에서도 간식이냥", "쉿, 충전 중이개", "낮잠도 실력이다냥", "5분만 더 자개"],s:[["쿨쿨…", "자개", "코~"],["하암~", "졸리냥", "새근새근"]]},
  love:{c:["pink", "peach"],d:'♥',m:["heart", "sunny"],t:["집사가 제일 좋개", "너만 보면 골골댄다냥", "배 만져도 되개", "오늘도 반했다냥"],s:[["사랑하개", "배 긁어주개", "뽀뽀하개"],["좋아한다냥", "심쿵!", "내 거냥"]]},
  spa:{c:["aqua", "sky"],d:'●',m:["splash", "sunny"],t:["뽀송해질 준비 됐개", "빗질은 예술이다냥", "거품 목욕 시간이개", "오늘도 꽃단장이냥"],s:[["보글보글", "시원하개", "거품이개!"],["거기거기!", "시원하냥", "예뻐졌냥?"]]},
  dance:{c:["lavender", "pink"],d:'♪',m:["party", "skip"],t:["엉덩이가 들썩이개", "흥은 못 숨긴다냥", "몸이 먼저 흔들리개", "골골송 신곡 나왔다냥"],s:[["둠칫!", "흔들개", "부르르!"],["랄라냥", "골골골~", "박자 타냥"]]},
  treat:{c:["lemon", "mint"],d:'✨',m:["snack", "skip"],t:["내 보물은 뼈다귀개", "캣닙 인형은 내 거냥", "이건 절대 못 주개", "세상 다 가졌다냥"],s:[["냠냠", "최고개!", "내 거개"],["행복하냥", "안 준다냥", "킁킁 좋냥"]]},
  detect:{c:["mint", "lemon"],d:'🐾',m:["sneak", "march"],t:["간식 도둑을 찾는다냥", "범인은 집사였개", "킁킁, 냄새가 나개", "츄르는 어디로 갔냥"],s:[["수상하개", "여기개!", "찾았개!"],["범인은 너냥", "흠… 수상하냥", "딱 걸렸냥"]]},
  walk:{c:["sky", "mint"],d:'🍃',m:["drive", "sunny"],t:["산책은 못 참개!", "여행 가방 쌌다냥", "어디든 따라가개", "훌쩍 떠나 볼까냥"],s:[["나가개!", "목줄 챙겼개", "출발하개"],["여행 간다냥", "따라오라냥", "다녀온다냥"]]},
  party:{c:["pink", "lemon"],d:'·',m:["party", "hop"],t:["오늘은 내가 주인공이개", "축하한다냥!", "매일이 생일이개", "파티는 못 참냥"],s:[["축하하개!", "신나개!", "케이크 주개"],["생일이냥?", "축하한냥", "선물 내놔냥"]]},
  boss:{c:["white", "lavender"],d:'👑',m:["march", "sneak"],t:["집사, 결재 올리개", "이 집의 왕은 나냥", "사장님 출근이개", "무릎을 내놓으라냥"],s:[["회의 시작하개", "간식 결재!", "대표님이개"],["고개를 들라냥", "짐이 왔다냥", "충성하라냥"]]},
  cool:{c:["sky", "lemon"],d:'⭐',m:["drive", "splash"],t:["오늘 좀 멋지개", "선글라스 어떠냥?", "지금은 휴가 중이개", "쿨한 게 매력이냥"],s:[["눈부시개", "멋지개!", "휴가개!"],["멋지냥?", "쿨~하냥", "눈부시냥"]]}},PS=['dog','cat'];
 const F=['#ff9fb8','#ffd37a','#8fd8c0','#9cc4f5','#c9b1f3'],w=document.createElement('div');w.id='pst';w.setAttribute('aria-hidden','true');
 let fl='';for(let r=0;r<2;r++)for(let i=0;i<13;i++){const x=i*34-6+r*16,y=10+r*17+Math.sin((i+r*.5)/12*3.14)*26;fl+=`<path d="M${x} ${y}h24l-12 23z" fill="${F[(i+r*2)%5]}" opacity=".9"/>`}
 const cf='<div class="dc"></div><u class="mn"></u>';
 w.innerHTML=cf+'<b class="cl" style="left:-24px;top:17%"></b><b class="cl" style="right:-30px;top:27%;scale:1.2"></b><b class="cl" style="left:6%;top:45%;scale:.7"></b>'
  +`<svg class="fl" viewBox="0 0 430 80">${fl}<path d="M-5 9Q215 63 435 9M-5 26Q215 80 435 26" fill="none" stroke="#fff" stroke-width="3"/></svg>`
  +`<svg class="rb" viewBox="0 0 200 200">${F.map((c,i)=>`<circle cx="60" cy="150" r="${120-i*13}" fill="none" stroke="${c}" stroke-width="13" opacity=".5"/>`).join('')}</svg>`
  +'<svg class="hl" viewBox="0 0 400 200" preserveAspectRatio="none"><path d="M0 60Q50 10 110 45T230 45T400 35V200H0z" fill="var(--h1)"/><path d="M0 95Q70 130 150 90T300 90T400 80V200H0z" fill="var(--h2)"/><path d="M0 150Q60 110 130 140T270 140T400 130V200H0z" fill="var(--h3)"/></svg>';
 document.body.prepend(w);
 const st=document.createElement('style');st.textContent='#pst .dc i{width:auto;height:auto;border-radius:0;opacity:.8;font:normal 18px/1 Jua,sans-serif}#pst .dc i.c{width:11px;height:5px;border-radius:3px}#pst .dc i.b{border-radius:50%;background:#ffffffb8!important;box-shadow:inset 0 0 0 2px #fff}#pst .mn{display:none;position:absolute;right:16%;top:13%;width:64px;height:64px;border-radius:50%;box-shadow:inset -16px -6px 0 0 #ffe9a3;transform:rotate(-20deg)}#pst[data-m=sleep] .mn{display:block}#pst[data-m=sleep] .rb,body.in #pst .mn,body.in #pst .dc{display:none}@media(max-width:640px){#pst .mn{right:7%;top:17%;width:48px;height:48px}}@media(prefers-reduced-motion:no-preference){#pst .dc i{animation:dcf 5s ease-in-out infinite alternate}@keyframes dcf{to{translate:0 -14px;rotate:14deg}}#pick .pch.pp{animation:ppp .5s cubic-bezier(.2,1.5,.5,1)}@keyframes ppp{0%{transform:scale(.7);opacity:0}}}';document.head.append(st);
 const deco=d=>{const D=[...d],o=w.querySelector('.dc');o.textContent='';for(let i=0;i<16;i++){const e=document.createElement('i'),ch=D[i%D.length],c=F[i%5],y=(i*53+14)%72;let x=(i*37+5)%97;if(y>16&&y<48)x=x<50?x*.3:97-(97-x)*.3;/* 글씨 자리는 비움 */e.style.cssText=`left:${x}%;top:${y}%;animation-delay:${-i*.7}s;`;
   if(d==='·'){e.className='c';e.style.background=i%3?c:'#fff';e.style.transform=`rotate(${i*40}deg)`}else if(d==='●'){const z=9+i*7%20;e.className='b';e.style.width=e.style.height=z+'px'}else{e.textContent=ch;e.style.color=c;e.style.fontSize=13+i*5%12+'px'}o.append(e)}};
 const G=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:v}catch{return d}},S=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
 const fit=()=>{const h=$('pstT');h.style.fontSize='';const m=Math.min(innerWidth-24,700);if(h.scrollWidth>m||h.getBoundingClientRect().width>m)h.style.fontSize=parseFloat(getComputedStyle(h).fontSize)*m/Math.max(h.scrollWidth,h.getBoundingClientRect().width)*.98+'px'};
 let at=0;const paint=(force,want)=>{if(!force&&Date.now()-at<1500)return;at=Date.now();
  const past=G('pst_past','').split(',').filter(Boolean),hr=new Date().getHours();let ks=Object.keys(M).filter(x=>!past.includes(x));if((hr>=21||hr<6)&&ks.includes('sleep'))ks.push('sleep','sleep');
  const k=want||R(ks),m=M[k],lc=G('pst_last',''),cs=m.c.filter(x=>x!==lc),cn=R(cs.length?cs:m.c),c=T[cn],s=document.body.style;S('pst_past',[k,...past].slice(0,A?5:6).join());S('pst_last',cn);
  document.body.dataset.pst=cn;w.dataset.m=k;['--p1','--p2','--h1','--h2','--h3','--pa'].forEach((n,i)=>s.setProperty(n,c[i]));
  document.querySelector('meta[name=theme-color]')?.setAttribute('content',c[0]);deco(m.d);
  const lt=G('pst_t',''),tt=m.t.filter(x=>x!==lt),t=R(tt);S('pst_t',t);$('pstT').textContent=t;fit();document.fonts?.ready.then(fit);
  pick.querySelectorAll('.say').forEach((e,i)=>e.textContent=R(m.s[i]));
  pick.querySelectorAll('.pch').forEach((e,i)=>{const u=k==='hello'?`img/poster_${PS[i]}.webp`:`img/mood/${k}_${PS[i]}.webp?v=2`,n=new Image;e.dataset.u=u;n.onload=()=>{if(e.dataset.u!==u)return;e.src=u;e.classList.remove('pp');void e.offsetWidth;e.classList.add('pp')};n.src=u});
  window.BGM?.mood(m.m)};
 $('dice')?.addEventListener('click',()=>paint(1));$('pstT').addEventListener('click',()=>paint(1));addEventListener('resize',fit);window.PST=k=>paint(1,k);
 /* 안쪽 화면: 같은 배경을 아이별 색으로 */
 const PC={dog:'sky',cat:'pink'},on=()=>{document.body.classList.toggle('in',pick.hidden);if(!pick.hidden)return paint();const c=T[PC[document.body.dataset.pet]];if(!c)return;at=0;['--p1','--p2','--h1','--h2','--h3','--pa'].forEach((n,i)=>document.body.style.setProperty(n,c[i]));document.querySelector('meta[name=theme-color]')?.setAttribute('content',c[0])};
 const _en=enter;enter=function(p){_en(p);on()};
 paint();let was=pick.hidden;new MutationObserver(()=>{if(was!==pick.hidden){was=pick.hidden;on()}}).observe(pick,{attributes:true,attributeFilter:['hidden']})})();
