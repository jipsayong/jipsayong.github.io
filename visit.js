/* 방문자 수: 한 브라우저를 하루 한 번만 센다 (한국 시간). 숫자만 올리고 내용은 보내지 않음. 카운터: abacus.jasoncameron.dev */
(()=>{const H=location.hostname;if(!/^(jipsayong|agatalk|dadamnote)\.github\.io$/.test(H)||navigator.webdriver)return;
 const day=new Date(Date.now()+324e5).toISOString().slice(0,10).replace(/-/g,''),K='visit_day';let seen='';try{seen=localStorage.getItem(K)||''}catch{}
 const n=(m,k)=>fetch(`https://abacus.jasoncameron.dev/${m}/${H}/${k}`,{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer'}).then(r=>r.status===404?0:r.ok?r.json().then(j=>+j.value):Promise.reject(r.status));
 const m=seen===day?'get':'hit';
 Promise.all([n(m,'d'+day),n(m,'total')]).then(([t,a])=>{if(m==='hit')try{localStorage.setItem(K,day)}catch{}
  const put=()=>{for(const e of document.querySelectorAll('.visit')){e.textContent=`오늘 ${t.toLocaleString()} · 전체 ${a.toLocaleString()}`;e.hidden=false}};
  put();addEventListener('load',put)}).catch(()=>{})})();
