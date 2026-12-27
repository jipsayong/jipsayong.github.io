/* 글씨 크기: 기본은 예전보다 약 1pt 크게, 각 탭 첫 카드 제목 줄 오른쪽 A- · A · A+ (기기에 기억) */
(()=>{
 const KEY='fz_scale',DEF=1.08,MIN=0.94,MAX=1.4,STEP=0.08;
 let z=parseFloat(localStorage.getItem(KEY));if(!(z>=MIN&&z<=MAX))z=DEF;
 const st=document.createElement('style');
 st.textContent='#t_talk .card,#t_care .card,#t_log .card,#t_prof .card{zoom:var(--fz,'+DEF+')}'+
  '.fzc{float:right;display:inline-flex;gap:2px;margin-left:6px;vertical-align:middle;zoom:calc(1/var(--fz,'+DEF+'))}'+
  '.fzc button{border:1px solid #f0dcd6;background:#fff;color:#8a6a60;border-radius:6px;padding:1px 6px;font:600 11px/1.4 inherit;cursor:pointer;min-width:24px}'+
  '.fzc button.on{background:#fbeae5;color:#a0503c;border-color:#e8bfb3}';
 document.head.append(st);
 const apply=()=>{document.documentElement.style.setProperty('--fz',z.toFixed(2));try{localStorage.setItem(KEY,z.toFixed(2))}catch(e){}
  for(const g of document.querySelectorAll('.fzc'))g.children[1].classList.toggle('on',Math.abs(z-DEF)<.01)};
 const mk=()=>{const g=document.createElement('span');g.className='fzc';
  for(const [t,ti,f] of [['A-','글씨 작게',()=>z=Math.max(MIN,z-STEP)],['A','기본 크기',()=>z=DEF],['A+','글씨 크게',()=>z=Math.min(MAX,z+STEP)]]){
   const b=document.createElement('button');b.type='button';b.textContent=t;b.title=ti;b.onclick=e=>{e.stopPropagation();f();z=Math.round(z*100)/100;apply()};g.append(b)}
  return g};
 const place=()=>{for(const id of ['t_talk','t_care','t_log']){const sec=document.getElementById(id);if(!sec)continue;
   const h=sec.querySelector('.card h3');if(h&&!h.querySelector('.fzc'))h.prepend(mk())}apply()};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(place,300));else setTimeout(place,300);
 apply();
})();
