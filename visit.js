/* 방문자 수: 한 브라우저를 하루 한 번만 센다 (한국 시간). 숫자만 올리고 내용은 보내지 않음. 카운터: abacus.jasoncameron.dev */
(()=>{const OPEN='Open Dec 24, 2026',H=location.hostname,box=[];
 const st=document.createElement('style');st.textContent='.vc{display:block;text-align:center;font-size:10.5px;line-height:1.5;color:#7d6a60;white-space:nowrap}.vc b{font-weight:700}#pick .vc{font-size:12px;color:#5e4035;margin-top:7px;background:#ffffffc7;border-radius:99px;padding:4px 12px}';document.head.append(st);
 const put=t=>box.forEach(e=>e.innerHTML=OPEN+t);
 const add=(p,where)=>{if(p){const e=document.createElement('span');e.className='vc';p[where](e);box.push(e)}};
 add(document.querySelector('#main .foot'),'append');add(document.querySelector('#pick .nt'),'after');put('');
 if(!/^(jipsayong|agatalk)\.github\.io$/.test(H))return;
 const day=new Date(Date.now()+324e5).toISOString().slice(0,10).replace(/-/g,''),K='visit_day';let seen='';try{seen=localStorage.getItem(K)||''}catch{}
 const n=(m,k)=>fetch(`https://abacus.jasoncameron.dev/${m}/${H}/${k}`,{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer'}).then(r=>r.status===404?0:r.ok?r.json().then(j=>+j.value):Promise.reject(r.status));
 const m=seen===day?'get':'hit';
 Promise.all([n(m,'d'+day),n(m,'total')]).then(([t,a])=>{if(m==='hit')try{localStorage.setItem(K,day)}catch{}
  put(` · Today <b>${t.toLocaleString()}</b> · Total <b>${a.toLocaleString()}</b>`)}).catch(()=>{})})();
