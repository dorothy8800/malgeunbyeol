/* 맑은별 성장연구소 — 공통 스크립트 (모든 페이지) */
(function(){
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
let PAGE='home';
const ARROW='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const CHEV='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M6 9l6 6 6-6"/></svg>';

/* ---------- 사이트맵 ---------- */
const SITEMAP=[
 {id:'about',t:'센터소개',href:'#about',sub:[['인사말·비전','#greeting'],['전문가 소개','#expert'],['오시는 길','#location']]},
 {id:'guide',t:'상담안내',href:'#guide',sub:[['대상별 상담','#target'],['심리검사','#test'],['상담절차','#process']]},
 {id:'programs',t:'상담영역',href:'#programs',sub:[['일반상담','#general'],['바우처상담','#voucher']]},
 {id:'community',t:'커뮤니티',href:'#community',sub:[['공지사항','#notice'],['갤러리','#gallery'],['Q&A','#qna']]},
 {id:'shop',t:'상품판매',href:'#shop',sub:[['맑은별 마음구급상자','#shop-kit'],['책판매','#shop-book'],['수업키트','#shop-class']]},
 {id:'reserve',t:'상담예약',href:'#reserve',sub:[['온라인 예약 신청','#reserve']]}
];
const READY=new Set(['#community','#notice','#gallery','#qna','#shop','#shop-kit','#shop-book','#shop-class']);
$('#gnb').innerHTML=SITEMAP.map(m=>`<li><a href="${m.href}" data-v="${m.id}">${m.t}</a><div class="sub">${m.sub.map(s=>`<a href="${s[1]}">${s[0]}</a>`).join('')}</div></li>`).join('');
$('#maccs').innerHTML=SITEMAP.map(m=>`<div class="macc"><button aria-expanded="false">${m.t}${CHEV}</button><div class="msub"><div>${m.sub.map(s=>`<a href="${s[1]}">${s[0]}</a>`).join('')}</div></div></div>`).join('');
$$('.macc>button').forEach(b=>b.onclick=()=>{const p=b.parentNode,o=!p.classList.contains('open');$$('.macc').forEach(x=>{x.classList.remove('open');x.firstElementChild.setAttribute('aria-expanded',false)});if(o){p.classList.add('open');b.setAttribute('aria-expanded',true)}});

/* ---------- 상담 프로그램 데이터 (기존 사이트 내용 기준) ---------- */
const PROGRAMS={
 general:[
  {t:'모래놀이 상담',img:'p-sandplay.jpg',tags:['유아','아동','청소년','성인'],d:'융의 분석심리학을 바탕으로, 제한된 모래상자 안에 작은 소품과 오감을 활용해 개인의 내면세계를 이미지로 표현합니다. 그 과정을 통해 스스로 치유하고 자아가 성장하도록 돕습니다.',l:['내면세계를 이미지로 표현','언어 표현이 어려운 경우에도 효과적','찾아가는 집단 모래놀이 운영']},
  {t:'놀이 상담',img:'hero.jpg',tags:['유아','아동'],d:'아동에게 놀이는 곧 언어입니다. 자기표현이 미숙한 아동이 정서를 원활하게 표현하도록 돕고, 심리적 어려움을 치유하며 창의적인 사고와 의사소통을 촉진해 긍정적인 자아상을 형성하도록 돕습니다.',l:['놀이를 통한 정서 표현','창의적 사고 · 의사소통 촉진','긍정적 자아상 형성']},
  {t:'미술 상담',img:'t-child.jpg',tags:['아동','청소년','성인'],d:'언어로 표현하기 어려운 내면의 세계를 미술 활동으로 표현하고 객관적으로 바라볼 수 있도록 돕습니다. 아동부터 성인까지 미술치료사와 창작 활동을 하며 심리적·사회적 갈등을 완화하고 자신의 강점과 잠재능력을 키웁니다.',l:['미술 활동을 통한 내면 표현','심리적 · 사회적 갈등 완화','강점과 잠재능력 발견']},
  {t:'언어치료 및 언어평가',img:'group.jpg',tags:['유아','아동'],d:'언어 표현, 언어 이해, 발음 등 언어 능력을 진단하고, 이를 바탕으로 개별 특성에 맞는 치료 계획을 세워 아동의 언어 발달을 촉진합니다.',l:['언어 표현 · 이해 · 발음 진단','개별 맞춤 치료 계획','언어 발달 촉진']},
  {t:'성인 심리상담',img:'p-parent.jpg',tags:['성인'],d:'대인관계에서 오는 내적인 불안과 마음의 어려움을 해결하는 데 중점을 둡니다. 개인의 내적·심리적 어려움을 성찰하며 앞으로의 문제를 스스로 해결할 수 있는 힘을 기르도록 돕습니다.',l:['대인관계 · 내적 불안','심리적 어려움 성찰','문제해결능력 향상']},
  {t:'부부·가족상담',img:'t-family.jpg',tags:['부부','가족'],d:'서로 다른 경험과 욕구를 이해하고, 갈등 속에서도 소통하는 방법을 함께 찾습니다. 부모교육과 양육코칭을 통해 건강한 가족 관계를 회복하도록 돕습니다.',l:['부부 갈등 · 의사소통','부모–자녀 관계','부모교육 · 양육놀이코칭']},
  {t:'기업 EAP 상담',img:'counsel-room.jpg',tags:['기업','근로자'],d:'EAP(근로자 지원 프로그램)는 회사·업무·가정 관계에서 오는 스트레스를 상담하고 해결하도록 돕는 프로그램입니다. 업무에 부정적인 영향을 주는 다양한 심리적 이슈를 해결해 효율적으로 일할 수 있도록 회사 차원에서 제공하는 종합 심리 지원입니다.',l:['임직원 개인 심리상담','업무 · 가정 스트레스 관리','근로자 가족 지원']},
  {t:'집단상담',img:'creative.jpg',tags:['아동','청소년','부모'],d:'학교와 지역 기관을 찾아가는 집단 모래놀이 프로그램과 부모교육 리더십, 또래 집단 상담을 운영합니다.',l:['찾아가는 집단 모래놀이','부모교육 리더십 · 양육코칭','또래 집단 상담']}
 ],
 voucher:[
  {t:'아동·청소년 심리지원 서비스',img:'t-teen.jpg',tags:['3~18세'],who:'3~18세 · 광주 거주지역 주민센터 신청 (소견서 첨부)',d:'모래놀이상담, 놀이상담, 미술상담, 언어상담으로 개인의 심리·정서 및 행동상의 문제를 돕습니다.',l:['정서장애 · ADHD · 학교부적응','사회성 · 자신감 결여, 대인관계','눈깜박임 · 우울감 등 심리 상담']},
  {t:'부모-자녀 놀이코칭 서비스',img:'play.jpg',tags:['만 3~6세'],who:'만 3~6세 이하 영·유아와 부모',d:'연령에 맞는 놀이로 정서지능 발달을 지원하고, 놀이 평가와 아동발달검사로 아이의 특성을 파악합니다.',l:['부모-자녀 놀이활동','감정 코칭 · 소통 방법 훈련','부모교육 · 양육코칭']},
  {t:'건강한 가족공동체 만들기',img:'t-family.jpg',tags:['가족'],who:'세대주 한정, 구성원 2인 이상 가구 신청',d:'가족 교육과 상담으로 가족의 탄력성을 높이고 가족생활 만족도와 가족 건강성을 증진합니다.',l:['좋은 부모 역할 교육','성공 습관 훈련','개인 또는 집단상담']},
  {t:'e튼튼이 카드',img:'p-craft.jpg',tags:['특수교육대상자'],who:'치료지원이 필요한 특수교육대상자',d:'진단·평가 결과와 장애·발달 정도를 기초로 대상자를 선정하고, 개별화교육지원팀에서 치료지원 영역과 방법을 결정합니다.',l:['심의 통과 시 치료지원카드 발급','월 12만 원 치료지원']},
  {t:'청년마음건강지원사업',img:'counsel-room.jpg',tags:['만 19~34세'],who:'만 19세 이상 34세 이하 청년 (소득 기준 없음)',d:'심리정서 지원으로 건강성을 회복하고 삶의 질을 높이며, 심리적 문제를 예방해 건강한 사회구성원으로 설 수 있도록 돕습니다.',l:['우울 · 불안 · 강박 등 심리정서 개입','스트레스 대처능력 향상','의사소통 · 대인관계 향상']},
  {t:'마을놀이지원 서비스 “톡톡톡 또래숲”',img:'sandshelf.jpg',tags:['만 7~12세'],who:'만 7세~12세 이하 초등학생',d:'다양한 놀이 경험과 기회를 제공해 아동의 자아효능감과 자아탄력성, 또래 관계와 사회성을 키웁니다.',l:['전통놀이 · 보드게임 · 쿠킹클래스','애착인형 · 그릇 만들기','또래 집단 상담']}
 ]
};
window.MB_PROGRAMS=PROGRAMS;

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
  const MAP={'sec-about':'about','sec-space':'about','sec-location':'about','sec-guide':'guide','sec-programs':'programs','sec-reserve':'reserve'};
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

/* ---------- 상담영역 카드 ---------- */
const card=(p,i,v)=>`<article class="rv in"><div class="ph"><img src="images/${p.img}" alt="${p.t}" loading="lazy"><span class="no">${String(i+1).padStart(2,'0')}</span></div><div class="bd">${v?`<div class="who">${p.who}</div>`:''}<h3>${p.t}</h3><p>${p.d}</p><ul>${p.l.map(x=>`<li>${x}</li>`).join('')}</ul></div></article>`;
if($('#gList'))$('#gList').innerHTML=PROGRAMS.general.map((p,i)=>card(p,i,false)).join('');
if($('#vList'))$('#vList').innerHTML=PROGRAMS.voucher.map((p,i)=>card(p,i,true)).join('');

/* ---------- 페이지 전환 (해시 라우팅) ---------- */
const VIEWS=['home','about','guide','programs','reserve'];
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
    const titles={home:'',about:'센터소개',guide:'상담안내',programs:'상담영역',reserve:'상담예약'};
    document.title=(titles[v]?titles[v]+' | ':'')+'맑은별 성장연구소 | 아동·청소년·성인·가족 심리상담';
  }
  setTop(v==='home'?'':v);
  onScroll();
  const el=VIEWS.includes(id)?null:document.getElementById(id);
  if(el)requestAnimationFrame(()=>el.scrollIntoView({behavior:smooth?'smooth':'auto'}));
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
