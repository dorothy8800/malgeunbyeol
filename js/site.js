/* 맑은별 성장연구소 — 공통 스크립트 (모든 페이지) */
(function(){
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
let PAGE='home';
const ARROW='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const CHEV='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M6 9l6 6 6-6"/></svg>';

/* ---------- 사이트맵 ---------- */
const SITEMAP=[
 {id:'about',t:'센터소개',href:'#about',sub:[['인사말·비전','#greeting'],['전문가 소개','#expert'],['센터 공간','#space'],['오시는 길','#location']]},
 {id:'guide',t:'상담안내',href:'#guide',sub:[['상담 내용','#target'],['심리검사','#test'],['상담절차','#process'],['바우처','#voucher']]},
 {id:'shop',t:'상품판매',href:'#shop',sub:[['마음구급상자','#shop-kit'],['도서','#shop-book'],['수업 키트','#shop-class'],['캐릭터 키링','#shop-keyring']]},
 {id:'community',t:'커뮤니티',href:'#community',sub:[['공지사항','#notice'],['갤러리','#gallery'],['Q&A','#qna']]}
];
/* 상담예약은 메뉴에서 빼고 버튼으로만 둡니다 */
const READY=new Set([]);
$('#gnb').innerHTML=SITEMAP.map(m=>`<li><a href="${m.href}" data-v="${m.id}">${m.t}</a><div class="sub">${m.sub.map(s=>`<a href="${s[1]}">${s[0]}</a>`).join('')}</div></li>`).join('');
$('#maccs').innerHTML=SITEMAP.map(m=>`<div class="macc"><button aria-expanded="false">${m.t}${CHEV}</button><div class="msub"><div>${m.sub.map(s=>`<a href="${s[1]}">${s[0]}</a>`).join('')}</div></div></div>`).join('');
$$('.macc>button').forEach(b=>b.onclick=()=>{const p=b.parentNode,o=!p.classList.contains('open');$$('.macc').forEach(x=>{x.classList.remove('open');x.firstElementChild.setAttribute('aria-expanded',false)});if(o){p.classList.add('open');b.setAttribute('aria-expanded',true)}});

/* ---------- 상담 내용 6가지 (메인 상담영역 카드 · 상담안내 원형 카드 공용) ---------- */
const CARE=[
 {id:'care-child',img:'c-child.jpg',age:'유아 · 아동',t:'유·아동상담',s:'놀이·모래·미술로 마음 표현',d:'<b>말로 하기 어려운 마음을</b> 놀이와 그림으로 표현하도록 도와요. 부모님 상담도 함께해요.'},
 {id:'care-teen',img:'c-teen.jpg',age:'청소년',t:'청소년상담',s:'친구·학교·진로 고민',d:'<b>친구 관계, 학교생활, 진로 고민을</b> 아이 눈높이에서 함께 풀어가요.'},
 {id:'care-adult',img:'c-adult.jpg',age:'성인',t:'성인상담',s:'관계 속 불안과 지친 마음',d:'<b>관계 속 불안과 지친 마음을</b> 돌아보고, 스스로 회복하는 힘을 길러요.'},
 {id:'care-family',img:'c-family.jpg',age:'부부 · 가족',t:'부부·가족상담',s:'다시 대화하는 방법 찾기',d:'<b>서로를 이해하고,</b> 다투더라도 다시 대화하는 방법을 찾아요.'},
 {id:'care-parent',img:'c-parent.jpg',age:'부모',t:'부모교육·코칭',s:'양육 방법과 놀이 지도',d:'<b>아이와 잘 지내는 방법을</b> 놀이 지도와 양육 코칭으로 알려드려요.'},
 {id:'care-group',img:'c-group.jpg',age:'또래 · 집단',t:'집단상담',s:'또래와 함께 자라는 힘',d:'<b>또래와 함께</b> 관계 맺는 힘과 자신감을 키워요.'}
];
if($('#areaList'))$('#areaList').innerHTML=CARE.map((c,i)=>`<a class="area rv d${i%3}" href="#${c.id}"><div class="ph"><img src="images/${c.img}" alt="" loading="lazy"></div><div class="bd"><span class="age">${c.age}</span><h3>${c.t}</h3><p>${c.s}</p></div><span class="go">${ARROW}</span></a>`).join('');
if($('#careList'))$('#careList').innerHTML=CARE.map((c,i)=>`<article class="care rv d${i%2}" id="${c.id}"><img src="images/${c.img}" alt="" loading="lazy"><div><span class="age">${c.age}</span><h3>${c.t}</h3><p>${c.d}</p></div></article>`).join('');

/* ---------- toast ---------- */
const toast=$('#toast'); let tt;
function showToast(m){toast.textContent=m;toast.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove('show'),2200)}
window.showToast=showToast;

/* ---------- header / floating ---------- */
const hd=$('#hd'); let lastY=0;
const fbar=$('#fbar'), totop=$('#totop'); let fbarClosed=false;
function onScroll(){
  const y=scrollY;
  hd.classList.toggle('scrolled',y>20||PAGE!=='home');
  hd.classList.toggle('hide',PAGE==='home' && y>lastY && y>400 && !document.body.classList.contains('menu-open') && !hd.matches(':hover'));
  lastY=y;
  const nearEnd=y+innerHeight>document.body.scrollHeight-260;
  if(fbar)fbar.classList.toggle('show',y>innerHeight*.8 && !nearEnd && !fbarClosed);
  totop.classList.toggle('show',y>innerHeight);
}
addEventListener('scroll',onScroll,{passive:true}); onScroll();
$('#gnb').addEventListener('mouseenter',()=>hd.classList.add('hover'));
/* 메뉴 클릭 후 하위메뉴 닫기 (마우스가 메뉴를 벗어나면 다시 열림) */
$('#gnb').addEventListener('click',e=>{const li=e.target.closest('#gnb>li');if(!li)return;li.classList.add('shut');document.activeElement&&document.activeElement.blur();hd.classList.remove('hover')});
$$('#gnb>li').forEach(li=>li.addEventListener('mouseleave',()=>li.classList.remove('shut')));
$('#gnb').addEventListener('mouseleave',()=>hd.classList.remove('hover'));
if(fbar)$('#fbarX').onclick=()=>{fbarClosed=true;fbar.classList.add('closed')};
totop.onclick=()=>scrollTo({top:0,behavior:'smooth'});

/* 메인: 스크롤 위치에 따라 메뉴 강조 */
const topLinks=$$('#gnb>li>a');
const setTop=v=>topLinks.forEach(a=>a.classList.toggle('on',a.dataset.v===v));
{
  const MAP={'sec-about':'about','sec-location':'about','sec-programs':'guide','sec-worry':'guide','sec-process':'guide'};
  const so=new IntersectionObserver(es=>es.forEach(e=>{if(PAGE==='home'&&e.isIntersecting)setTop(MAP[e.target.id])}),{rootMargin:'-45% 0px -50% 0px'});
  addEventListener('scroll',()=>{if(PAGE==='home'&&scrollY<innerHeight*.6)setTop('')},{passive:true});
  Object.keys(MAP).forEach(id=>{const el=document.getElementById(id);el&&so.observe(el)});
}

/* mobile menu */
const burger=$('#burger');
function setMenu(open){document.body.classList.toggle('menu-open',open);burger.setAttribute('aria-expanded',open);burger.setAttribute('aria-label',open?'메뉴 닫기':'메뉴 열기');document.body.style.overflow=open?'hidden':''}
burger.onclick=()=>setMenu(!document.body.classList.contains('menu-open'));

/* links: 준비중 안내 / 같은 페이지 앵커 / 탭 전환 / 모바일 메뉴 닫기 */
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href]'); if(!a)return;
  const h=a.getAttribute('href');
  if(READY.has(h)){e.preventDefault();setMenu(false);showToast(a.textContent.trim()+' 페이지는 준비 중입니다');return}
  const m=h.match(/^#([\w-]+)$/);
  if(m){e.preventDefault();setMenu(false);go(m[1]);return}
  if(document.body.classList.contains('menu-open'))setMenu(false);
});

/* ---------- modals ---------- */
let lastFocus;
function openModal(id){
  const m=$('#m-'+id);
  if(!m){ if(id==='reserve'){setMenu(false);go('reserve')} return }
  if(!$('.modal.open'))lastFocus=document.activeElement;
  m.classList.add('open');document.body.style.overflow='hidden';
  setTimeout(()=>{const f=m.querySelector('input,select,button:not(.close)');f&&f.focus({preventScroll:true})},80)
}
function closeModal(m){m.classList.remove('open');if(!$('.modal.open')){document.body.style.overflow=document.body.classList.contains('menu-open')?'hidden':'';lastFocus&&lastFocus.focus&&lastFocus.focus({preventScroll:true})}}
window.MB_openModal=openModal; window.MB_closeModal=closeModal;
document.addEventListener('click',e=>{
  const o=e.target.closest('[data-open]');
  if(o){e.preventDefault(); openModal(o.dataset.open);return}
  const c=e.target.closest('[data-close]'); if(c){closeModal(c.closest('.modal'));return}
});
addEventListener('keydown',e=>{
  if(e.key==='Escape'){const m=$$('.modal.open').pop(); if(m)closeModal(m); else if(document.body.classList.contains('menu-open'))setMenu(false)}
});

/* ---------- 예약 폼: 이름 · 연락처 · 희망일시 · 상담대상 ---------- */
/* Formspree 설정: formspree.io 에서 폼을 만든 뒤 받은 폼 ID(예: xyzabcd)를 아래에 넣으세요.
   신청 내용은 그 폼에 연결된 이메일(design413_@naver.com)로 전송됩니다. */
const FORMSPREE_ID='myejeewa';
const form=$('#rForm'), done=$('#rDone'), rDate=$('#rDate'), rTime=$('#rTime');
const pad=n=>String(n).padStart(2,'0');
function fillTimes(){
  const d=rDate.value?new Date(rDate.value+'T00:00'):null, sat=d&&d.getDay()===6;
  const hours=sat?[10,11,12,13,14,15]:[9,10,11,12,13,14,15,16,17];
  rTime.innerHTML='<option value="">시간 상관없음</option>'+hours.map(h=>`<option>${pad(h)}:00</option>`).join('');
}
function resetForm(){form.reset();form.hidden=false;done.hidden=true;$$('#rForm .field').forEach(f=>f.classList.remove('err'));$('#rAgreeWrap').classList.remove('err');$('#rDateMsg').textContent='희망 날짜를 선택해 주세요.';fillTimes()}
window.MB_resetForm=()=>form&&resetForm();
if(form){
  const t0=new Date(); rDate.min=`${t0.getFullYear()}-${pad(t0.getMonth()+1)}-${pad(t0.getDate())}`;
  rDate.addEventListener('change',()=>{
    if(!rDate.value){fillTimes();return}
    const d=new Date(rDate.value+'T00:00'), day=d.getDay(), f=rDate.closest('.field');
    if(day===0){$('#rDateMsg').textContent='일요일은 휴무입니다. 다른 날짜를 선택해 주세요.';f.classList.add('err');rDate.value=''}
    else{f.classList.remove('err');$('#rDateMsg').textContent='희망 날짜를 선택해 주세요.';if(day===6)showToast('토요일은 예약 상담으로 운영됩니다')}
    fillTimes();
  });
  fillTimes();
  $('#rTel').addEventListener('input',e=>{let v=e.target.value.replace(/\D/g,'').slice(0,11);e.target.value=v.length<4?v:v.length<8?v.replace(/(\d{3})(\d+)/,'$1-$2'):v.replace(/(\d{2,3})(\d{3,4})(\d{4})/,'$1-$2-$3')});
  form.addEventListener('submit',async e=>{
    e.preventDefault(); let ok=true;
    const n=$('#rName'),t=$('#rTel');
    const chk=(el,cond)=>{el.closest('.field').classList.toggle('err',!cond);if(!cond)ok=false};
    chk(n,n.value.trim().length>0);
    chk(t,/^0\d{1,2}-?\d{3,4}-?\d{4}$/.test(t.value.trim()));
    chk(rDate,!!rDate.value);
    const ag=$('#rAgree').checked; $('#rAgreeWrap').classList.toggle('err',!ag); if(!ag)ok=false;
    if(!ok){const f=form.querySelector('.err input')||$('#rAgree');f.focus();return}
    const d=new Date(rDate.value+'T00:00'), wk='일월화수목금토'[d.getDay()];
    const when=`${d.getMonth()+1}월 ${d.getDate()}일(${wk}) ${rTime.value||'시간 무관'}`;
    const safe=s=>s.replace(/[<>&"]/g,'');
    $('#rDoneMsg').innerHTML=`<b>${safe(n.value.trim())}</b>님, ${form.who.value} 상담 · ${when}<br>신청을 받았습니다. 센터에서 <b>${safe(t.value)}</b>로<br>전화드려 일정을 확정할게요.`;
    const btn=form.querySelector('button[type=submit]');
    if(FORMSPREE_ID){
      if(form._gotcha&&form._gotcha.value)return; /* 스팸 방지 */
      const label=btn.innerHTML; btn.disabled=true; btn.innerHTML='전송 중…';
      try{
        const res=await fetch('https://formspree.io/f/'+FORMSPREE_ID,{method:'POST',headers:{'Accept':'application/json','Content-Type':'application/json'},
          body:JSON.stringify({_subject:`[맑은별 상담예약] ${n.value.trim()} · ${form.who.value}`,이름:n.value.trim(),연락처:t.value.trim(),희망일시:when,상담대상:form.who.value,개인정보동의:'동의',신청일시:new Date().toLocaleString('ko-KR')})});
        if(!res.ok)throw new Error(res.status);
      }catch(err){
        btn.disabled=false; btn.innerHTML=label;
        showToast('전송에 실패했어요. 062-672-0800으로 전화 주세요');
        return;
      }
      btn.disabled=false; btn.innerHTML=label;
    }
    form.hidden=true; done.hidden=false;
  });
  const again=$('#rAgain'); if(again)again.onclick=()=>resetForm();
}

/* ---------- 주소 복사 ---------- */
$$('[data-copy]').forEach(b=>b.onclick=async()=>{const a=b.dataset.copy;try{await navigator.clipboard.writeText(a);showToast('주소가 복사되었어요')}catch(e){showToast(a)}});

/* ---------- 서브페이지: 탭 메뉴 강조 ---------- */
$$('.stabs').forEach(nav=>{
  const stabs=[...nav.querySelectorAll('a')];
  const ids=stabs.map(a=>a.getAttribute('href').slice(1));
  const setOn=id=>stabs.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+id));
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)setOn(e.target.id)}),{rootMargin:'-40% 0px -55% 0px'});
  ids.forEach(id=>{const el=document.getElementById(id);el&&io.observe(el)});
  setOn(ids[0]);
  const first=document.getElementById(ids[0]);
  addEventListener('scroll',()=>{if(first&&first.offsetParent&&scrollY<first.offsetTop-200)setOn(ids[0])},{passive:true});
});

/* ---------- 페이지 전환 (해시 라우팅) ---------- */
const VIEWS=['home','about','guide','shop','community','reserve'];
function viewOf(id){
  if(VIEWS.includes(id))return id;
  const el=document.getElementById(id); const v=el&&el.closest('.view');
  return v?v.dataset.view:'home';
}
function show(id,smooth){
  const v=viewOf(id);
  if(v!==PAGE){
    $$('.view').forEach(x=>x.hidden=x.dataset.view!==v);
    PAGE=v; document.body.dataset.page=v; smooth=false;
    const titles={home:'',about:'센터소개',guide:'상담안내',shop:'상품판매',community:'커뮤니티',reserve:'상담예약'};
    document.title=(titles[v]?titles[v]+' | ':'')+'맑은별 성장연구소 | 아동·청소년·성인·가족 심리상담';
  }
  setTop(v==='home'?'':v);
  onScroll();
  const el=VIEWS.includes(id)?null:document.getElementById(id);
  if(el){requestAnimationFrame(()=>el.scrollIntoView({behavior:smooth?'smooth':'auto'}));if(el.classList.contains('care')||el.classList.contains('shop-card')){el.classList.remove('flash');void el.offsetWidth;el.classList.add('flash')}}
  else scrollTo({top:0,behavior:smooth?'smooth':'auto'});
  if(v==='reserve'&&form&&!form.hidden){} 
}
function go(id){
  if(location.hash!=='#'+id){ try{history.pushState(null,'','#'+id)}catch(_){location.hash=id;return} }
  show(id,true);
}
window.MB_go=go;
addEventListener('popstate',()=>show(location.hash.slice(1)||'home',false));
addEventListener('hashchange',()=>show(location.hash.slice(1)||'home',false));
show(location.hash.slice(1)||'home',false);

/* ---------- 숫자 롤링 + 등장 모션 ---------- */
$$('.roll').forEach(r=>{
  r.innerHTML=[...r.dataset.to].map(d=>`<span class="col" data-d="${d}">${[...Array(10).keys(),...Array(10).keys()].map(n=>`<span>${n}</span>`).join('')}</span>`).join('');
});
function runRoll(el){el.querySelectorAll('.col').forEach((c,i)=>{const d=+c.dataset.d;c.style.transitionDelay=(i*.12)+'s';c.style.transform=`translateY(-${(10+d)*1.1}em)`})}
const ro=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');e.target.querySelectorAll('.roll').forEach(runRoll);ro.unobserve(e.target)}}),{threshold:.15,rootMargin:'0px 0px -40px 0px'});
$$('.rv,.rv-img').forEach(el=>ro.observe(el));
window.MB_ARROW=ARROW;
})();
