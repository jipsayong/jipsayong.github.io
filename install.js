/* 첫 화면 「앱 다운로드」: 안드로이드·PC는 설치 창, 아이폰은 홈 화면 추가 안내, 카톡·인스타 안에서는 바깥 브라우저로 열기 */
(()=>{let ev=null;const U=navigator.userAgent,ios=/iphone|ipad|ipod/i.test(U)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),and=/android/i.test(U),
  inapp=/KAKAOTALK|Instagram|FBAN|FBAV|NAVER\(inapp|Line\/|; wv\)/i.test(U),standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
 const B=[$('instBtn'),$('instBtn2')].filter(Boolean),showB=on=>B.forEach(b=>b.hidden=!on),url=location.origin+'/';
 showB(!standalone);
 addEventListener('beforeinstallprompt',e=>{e.preventDefault();ev=e;showB(true)});
 addEventListener('appinstalled',()=>{showB(false);ev=null;$('instSheet').hidden=true});
 const guide=()=>{$('instTxt').innerHTML=inapp?'<p>1. 화면 구석의 <b>⋯ 메뉴</b>를 눌러요.<br>2. <b>「다른 브라우저로 열기」</b>를 눌러요.<br>3. 열린 화면에서 <b>「앱 다운로드」</b>를 다시 눌러요.</p>'
  :ios?'<p>1. <b>공유 버튼 ⬆️</b>을 눌러요.<br>2. <b>「홈 화면에 추가」</b>를 눌러요.<br>3. <b>「추가」</b>를 누르면 끝!</p>'
  :and?'<p>1. 오른쪽 위 <b>⋮ 메뉴</b>를 눌러요.<br>2. <b>「앱 설치」</b> 또는 <b>「홈 화면에 추가」</b>를 눌러요.</p><p style="color:#8a7a72;font-size:12px">이미 설치했다면 홈 화면에서 열어 주세요.</p>'
  :'<p>주소창 오른쪽 <b>설치 아이콘</b>을 눌러요. (크롬·엣지)<br>휴대폰은 <b>'+location.host+'</b>로 열어 주세요.</p>';$('instSheet').hidden=false};
 B.forEach(b=>b.onclick=async()=>{
  if(ev){const e=ev;ev=null;e.prompt();const r=await e.userChoice.catch(()=>null);if(r?.outcome==='accepted')showB(false);return}
  if(/KAKAOTALK/i.test(U))location.href='kakaotalk://web/openExternal?url='+encodeURIComponent(url);
  else if(inapp&&and)location.href='intent://'+location.host+'/#Intent;scheme=https;package=com.android.chrome;end';
  guide()});
 $('instX').onclick=()=>$('instSheet').hidden=true;addEventListener('keydown',e=>{if(e.key==='Escape')$('instSheet').hidden=true})})();
