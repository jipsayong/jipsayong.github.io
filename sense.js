/* 소리 재기(높이·길이·억양·맑기·간격) + 「지금 모습」 단서 — app.js 앞에서 읽음. 단서 배수는 자료를 보고 정한 추정값(확률 아님) */
const med=a=>{if(!a.length)return 0;const b=[...a].sort((x,y)=>x-y),m=b.length>>1;return b.length%2?b[m]:(b[m-1]+b[m])/2};
/* x: 16kHz 소리, ok(초): 그 순간이 우리 아이 소리인지 → {n,len,max,gap,f0,slope,ton,voiced} */
function acou(x,ok){
 const H=320,W=640,n=Math.max(0,Math.floor((x.length-W-170)/H)),e=new Float32Array(n);
 for(let i=0;i<n;i++){let s=0;for(let j=i*H,k=j+W;j<k;j+=2)s+=x[j]*x[j];e[i]=Math.sqrt(s/(W/2))}
 const srt=[...e].sort((a,b)=>a-b),fl=srt[Math.floor(n*.1)]||0,pk=srt[Math.floor(n*.98)]||0,th=Math.max(pk*.15,Math.min(fl*2.2,pk*.4),.002);
 const segs=[];let a=-1,z=-1;
 for(let i=0;i<=n;i++){const on=i<n&&e[i]>th&&ok(i*H/16000);if(on){if(a<0)a=i;z=i}else if(a>=0&&(i===n||i-z>4)){if(z-a>=2)segs.push([a,z+1]);a=-1}}
 const calls=segs.map(([a,b])=>{const f=[],t=[];const st=Math.max(1,Math.floor((b-a)/40));
  for(let i=a;i<b;i+=st){const o=i*H;let e0=0,bv=0;const R=new Float32Array(162);
   for(let l=9;l<=161;l++){let c=0,p=0,q=0;for(let j=o;j<o+W;j+=2){const u=x[j],v=x[j+l];c+=u*v;p+=u*u;q+=v*v}R[l]=c/(Math.sqrt(p*q)+1e-9);if(R[l]>bv)bv=R[l]}
   let l=10;for(;l<161;l++)if(R[l]>=bv*.88&&R[l]>=R[l-1]&&R[l]>=R[l+1])break;
   t.push(Math.max(0,bv));if(bv>.55&&l<161)f.push(16000/l)}
  const k=Math.max(1,Math.floor(f.length/3)),ok3=f.length>=4,h0=med(f.slice(0,k)),h1=med(f.slice(-k));
  return {len:(b-a)*.02,f0:med(f),slope:ok3&&h0?(h1-h0)/h0:0,ton:med(t),vo:f.length/Math.max(1,t.length)}});
 const gaps=segs.slice(1).map((s,i)=>(s[0]-segs[i][1])*.02),v=calls.filter(c=>c.f0&&c.vo>.3);
 return {n:calls.length,len:med(calls.map(c=>c.len)),max:Math.max(0,...calls.map(c=>c.len)),gap:med(gaps),f0:med(v.map(c=>c.f0)),slope:med(v.map(c=>c.slope)),ton:med(calls.map(c=>c.ton)),voiced:v.length}}
/* 두 번째 후보와 확실도: 소리만으로는 「낮음」이 기본, 모습·배운 기록·분명한 소리가 있을 때만 올림 */
const second=r=>{const L=Object.entries(r.p||{}).sort((a,b)=>b[1]-a[1]);return L[1]&&L[0][1]>0&&L[1][1]>=L[0][1]*.72?L[1][0]:''};
const sure=(r,n)=>r.taught||(n>=10&&r.conf>=.5)?'높음':(r.cue&&r.cueHit)||r.clear||(n>=5&&r.conf>=.4)?'보통':'낮음';
/* 지금 모습 단서 */
const _baby=[['👐 손 빨고 입 벌림',{hungry:3.2}],['🥱 하품·눈 비빔',{sleepy:3.4}],['🩲 기저귀 묵직',{diaper:6}],['🦵 다리 오므림',{uncomf:3.4},0,/배앓이|더부룩|배가/],['🤗 안으면 그침',{hold:4}],['🙈 고개 돌림',{bored:2.4,sleepy:1.6,hungry:.5}],['😄 방긋·눈맞춤',{happy:4}],['🤒 뜨겁고 축 처짐',{uncomf:5},1,/더워|열이|아파|불편/]];
const CUES={
 cat:[['🍚 밥그릇 앞',{hungry:3.2}],['🚪 문·창문 앞',{play:2.6,hungry:.6},0,/문 열어|나가/],['🐾 꼬리 쫑긋·비비기',{happy:3,hungry:1.3,annoyed:.3}],['😼 귀 납작·꼬리 탁탁',{annoyed:5,happy:.3,play:.5}],['🪶 사냥 자세',{play:3.4}],['😌 눈 천천히 깜빡',{happy:3,sleepy:1.6,annoyed:.3}],['🥱 하품·눕기',{sleepy:3.6}],['🏠 혼자 있었음',{lonely:3.2}],['📦 숨음·떨림',{lonely:4,annoyed:1.6,happy:.2},1,/무서|이불/]],
 dog:[['🍚 밥그릇 앞',{hungry:3.4}],['🎾 엉덩이 들고 숙임',{play:4,annoyed:.3}],['🐕 꼬리 높이 살랑',{happy:2.4,play:2,lonely:.5}],['🔔 초인종·낯선 사람',{annoyed:4,play:.5},0,/지켜|누구/],['🚪 현관·목줄 앞',{play:3.2},0,/산책|외출/],['😠 몸 굳음·이빨',{annoyed:6,play:.2,happy:.2},0,/지켜|화났/],['🐾 꼬리 말림·귀 뒤로',{lonely:3.4,annoyed:1.5,happy:.2,play:.3},0,/무서/],['🏠 혼자 있었음',{lonely:3.2}],['😪 누워서 쉼',{sleepy:4}]],
 boy:_baby,girl:_baby};
function setP(r){const c=r.cue&&(CUES[r.pet]||[]).find(x=>x[0]===r.cue),q={};let t=0;for(const k of STATES){q[k]=(r.base[k]+(c&&c[1][k]>2?.12:0))*(c?c[1][k]??1:1);t+=q[k]}
 for(const k of STATES)q[k]/=t||1;r.p=q;r.st=STATES.reduce((a,k)=>q[k]>q[a]?k:a,STATES[0]);r.conf=q[r.st];r.cueHit=!!c&&(c[1][r.st]||0)>1.5;r.sos=(c&&c[2])||r.sos0?1:0}
function drawCues(r){const box=$('cues');if(!box)return;box.textContent='';box.hidden=!r.base||r.st==='unknown'||!!r.taught;if(box.hidden)return;
 const s=document.createElement('small');s.textContent='지금 모습을 누르면 더 정확해요';box.append(s);
 for(const [t] of CUES[r.pet]||[]){const b=document.createElement('button');b.type='button';b.textContent=t;b.className=r.cue===t?'on':'';b.setAttribute('aria-pressed',r.cue===t);
  b.onclick=()=>{const old=r.st;r.cue=r.cue===t?'':t;setP(r);const c=r.cue&&CUES[r.pet].find(x=>x[0]===r.cue),h=c&&c[3]&&r.cueHit&&stList(r.st).find(x=>c[3].test(x[1]));if(h){r.pic=h[0];r.line=h[1]}else if(r.st!==old)r.pic=null;showResult(r);const lg=LS.get('log',[]),it=lg.find(x=>x.when===r.when);if(it){Object.assign(it,{st:r.st,pic:r.pic,line:r.line});LS.set('log',lg);renderLog();renderTrait()}};box.append(b)}}
