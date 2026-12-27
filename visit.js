/* 방문자 수: 한 브라우저를 하루 한 번만 센다 (한국 시간). 숫자만 올리고 내용은 보내지 않음. 카운터: abacus.jasoncameron.dev */
(()=>{const H=location.hostname;if(!/^(jipsayong|agatalk|dadamnote)\.github\.io$/.test(H))return;
 const day=new Date(Date.now()+324e5).toISOString().slice(0,10).replace(/-/g,''),K='visit_day';let seen='';try{seen=localStorage.getItem(K)||''}catch{}
 const n=(m,k)=>fetch(`https://abacus.jasoncameron.dev/${m}/${H}/${k}`,{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer'}).then(r=>r.status===404?0:r.ok?r.json().then(j=>+j.value):Promise.reject(r.status));
 const m=seen===day?'get':'hit';
 Promise.all([n(m,'d'+day),n(m,'total')]).then(([t,a])=>{if(m==='hit')try{localStorage.setItem(K,day)}catch{}
  const one=H!=='dadamnote.github.io',col=H==='agatalk.github.io'?'#5b93c8':'#c8735a';
  const put=()=>{let e=document.getElementById('visitCorner');if(!e){e=document.createElement('div');e.id='visitCorner';document.body.appendChild(e);
   const st=document.createElement('style');st.textContent='#visitCorner{position:fixed;right:6px;bottom:4px;font:9px/1.25 system-ui,sans-serif;color:#9a8f88;text-align:right;pointer-events:none;z-index:5;opacity:.85;white-space:nowrap}#visitCorner.inl{position:static;display:block;text-align:center;margin:0 0 2px;opacity:1}#visitCorner b{font-weight:600;color:'+col+'}body.locked #visitCorner{display:none}.visit:not(#visitCorner){display:none!important}@media print{#visitCorner{display:none}}';document.head.appendChild(st)}
   const ft=one&&document.querySelector('.foot');
   const fit=()=>{const m=ft&&innerWidth<=640&&ft.getClientRects().length>0;if(m){if(e.parentNode!==ft)ft.prepend(e);e.classList.add('inl');e.style.bottom='';return}
    if(e.parentNode!==document.body)document.body.appendChild(e);e.classList.remove('inl');e.style.bottom='';e.style.visibility='hidden';let top=innerHeight;
    for(const x of document.elementsFromPoint(innerWidth-12,innerHeight-8)){let y=x;while(y&&y!==document.body){if(getComputedStyle(y).position==='fixed'&&y!==e&&y.getBoundingClientRect().height<innerHeight*.5){top=Math.min(top,y.getBoundingClientRect().top);break}y=y.parentElement}}
    if(top<innerHeight)e.style.bottom=(innerHeight-top+2)+'px';e.style.visibility=''};
   if(!e.dataset.f){e.dataset.f=1;addEventListener('resize',fit);setInterval(fit,1500)}
   const T=t.toLocaleString(),A=a.toLocaleString();
   e.innerHTML=one?'Today: <b>'+T+'</b> · Total: <b>'+A+'</b>':'Today: <b>'+T+'</b><br>Total: <b>'+A+'</b>';fit()};
  put();addEventListener('load',put)}).catch(()=>{})})();
