/* 첫 화면 포스터: 열 때마다 파스텔 색과 문구가 무작위로 바뀜 (바로 앞 색은 피함) */
(()=>{const A=document.title.startsWith('아가톡'),pick=$('pick'),R=a=>a[Math.floor(Math.random()*a.length)];
 /* 위, 아래, 언덕 셋, 버튼·제목 */
 const T={pink:['#ffd6e3','#fff1ee','#f8b9cf','#fbd0ae','#d2c4f3','#c93a72'],blue:['#c9dcfb','#eef4ff','#a3c1f2','#bfd3fa','#cfc6f5','#3466bd'],sky:['#c8eefb','#effbff','#9bd8ef','#bdeadb','#c6d9f8','#14728f'],
  white:['#ffffff','#fffaf6','#fbe4ea','#fdf0dc','#e6eefa','#7a5646'],mint:['#cdf3e1','#f1fdf7','#a2ddc2','#d4edb0','#b9e2ee','#1f7a56'],lavender:['#e2d7fb','#f8f4ff','#c9b7f2','#f6c9dd','#bfd3fa','#6f50b8'],lemon:['#fff0bd','#fffbea','#fbd98a','#fbc8a8','#cfe8b8','#9a5a0c']};
 const W=A?['응애, 통역 들어갑니다','옹알이도 대화예요','울음에도 뜻이 있어요','꺄르르, 접수 완료!']:['야옹에도 뜻이 있다냥','멍멍, 접수했개!','눈빛만 봐도 안다냥','산책은 못 참개!'];
 const B=A?[['맘마!','안아줘!','까꿍!'],['코~','쉬야!','꺄르르']]:[['밥 주개','나가개','자개'],['밥!','놀자!','잘래']];
 const F=['#ff9fb8','#ffd37a','#8fd8c0','#9cc4f5','#c9b1f3'],w=document.createElement('div');w.id='pst';w.setAttribute('aria-hidden','true');
 let fl='';for(let r=0;r<2;r++)for(let i=0;i<13;i++){const x=i*34-6+r*16,y=10+r*17+Math.sin((i+r*.5)/12*3.14)*26;fl+=`<path d="M${x} ${y}h24l-12 23z" fill="${F[(i+r*2)%5]}" opacity=".9"/>`}
 let cf='';for(let i=0;i<16;i++)cf+=`<i style="left:${(i*37+5)%98}%;top:${(i*53+14)%74}%;background:${i%3?F[i%5]:'#fff'};transform:rotate(${i*40}deg);${i%3?'':'border-radius:50%;width:7px;height:7px'}"></i>`;
 w.innerHTML=cf+'<b class="cl" style="left:-24px;top:17%"></b><b class="cl" style="right:-30px;top:27%;scale:1.2"></b><b class="cl" style="left:6%;top:45%;scale:.7"></b>'
  +`<svg class="fl" viewBox="0 0 430 80">${fl}<path d="M-5 9Q215 63 435 9M-5 26Q215 80 435 26" fill="none" stroke="#fff" stroke-width="3"/></svg>`
  +`<svg class="rb" viewBox="0 0 200 200">${F.map((c,i)=>`<circle cx="60" cy="150" r="${120-i*13}" fill="none" stroke="${c}" stroke-width="13" opacity=".5"/>`).join('')}</svg>`
  +'<svg class="hl" viewBox="0 0 400 200" preserveAspectRatio="none"><path d="M0 60Q50 10 110 45T230 45T400 35V200H0z" fill="var(--h1)"/><path d="M0 95Q70 130 150 90T300 90T400 80V200H0z" fill="var(--h2)"/><path d="M0 150Q60 110 130 140T270 140T400 130V200H0z" fill="var(--h3)"/></svg>';
 document.body.prepend(w);
 let at=0;const paint=()=>{if(Date.now()-at<1500)return;at=Date.now();let last='';try{last=localStorage.getItem('pst_last')||''}catch{}
  const k=R(Object.keys(T).filter(x=>x!==last)),c=T[k],s=document.body.style;try{localStorage.setItem('pst_last',k)}catch{}
  document.body.dataset.pst=k;['--p1','--p2','--h1','--h2','--h3','--pa'].forEach((n,i)=>s.setProperty(n,c[i]));
  document.querySelector('meta[name=theme-color]')?.setAttribute('content',c[0]);
  $('pstT').textContent=R(W);pick.querySelectorAll('.say').forEach((e,i)=>e.textContent=R(B[i]))};
 /* 안쪽 화면: 같은 배경을 아이별 색으로 */
 const PC={dog:'sky',cat:'pink'},on=()=>{document.body.classList.toggle('in',pick.hidden);if(!pick.hidden)return paint();const c=T[PC[document.body.dataset.pet]];if(!c)return;at=0;['--p1','--p2','--h1','--h2','--h3','--pa'].forEach((n,i)=>document.body.style.setProperty(n,c[i]));document.querySelector('meta[name=theme-color]')?.setAttribute('content',c[0])};
 const _en=enter;enter=function(p){_en(p);on()};
 paint();let was=pick.hidden;new MutationObserver(()=>{if(was!==pick.hidden){was=pick.hidden;on()}}).observe(pick,{attributes:true,attributeFilter:['hidden']})})();
