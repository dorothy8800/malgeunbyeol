/* 맑은별 성장연구소 — 메인 페이지 전용 */
(function(){
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const PROGRAMS=window.MB_PROGRAMS, ARROW=window.MB_ARROW, openModal=window.MB_openModal, closeModal=window.MB_closeModal;
const pad=n=>String(n).padStart(2,'0');
const spaces=[
 {t:'대기실',img:'lobby.jpg',d:'아이와 부모가 편안하게 기다릴 수 있도록 밝은 채광과 책, 소파를 갖춘 공간입니다. 상담 전 긴장을 내려놓는 첫 번째 쉼터가 되어줍니다.'},
 {t:'개인 상담실',img:'counsel-room.jpg',d:'조용하고 아늑한 1:1 상담 공간입니다. 외부와 분리된 환경에서 마음 깊은 이야기를 안심하고 나눌 수 있습니다.'},
 {t:'놀이실',img:'play.jpg',d:'다양한 놀잇감이 준비된 놀이치료 공간입니다. 아이는 놀이를 통해 감정을 표현하고 긍정적인 자아상을 키워갑니다.'},
 {t:'모래놀이실',img:'sand.jpg',d:'모래상자와 수백 개의 피규어가 마련된 공간입니다. 내담자의 비밀을 최우선으로 하며, 스스로 치유하고 성장하도록 돕습니다.'},
 {t:'피규어 컬렉션',img:'sandshelf.jpg',d:'사람, 동물, 자연, 상징물까지 세심하게 분류된 피규어로 말로 다 하지 못한 마음을 표현할 수 있습니다.'},
 {t:'배움실 (집단교육실)',img:'group.jpg',d:'부모교육, 리더십, 양육 코칭과 아동 언어 발달을 돕는 집단 교육이 이루어지는 공간입니다.'},
 {t:'창의실',img:'creative.jpg',d:'미술 활동과 소그룹 프로그램을 위한 공간으로, 아이들의 창의적인 표현을 지지합니다.'}
];

/* ---------- hero slider ---------- */
const slides=$$('#heroMedia .slide'), bars=$$('#heroBars button'), cap=$('#heroCap'), media=$('#heroMedia');
let hi=0, playing=true, timer;
function goHero(i){
  slides[hi].classList.remove('on'); bars[hi].classList.remove('on');
  hi=(i+slides.length)%slides.length;
  slides[hi].classList.add('on');
  bars.forEach(b=>{const n=b.querySelector('i');n.style.animation='none';n.offsetWidth;n.style.animation=''});
  bars[hi].classList.add('on'); cap.textContent=slides[hi].dataset.cap;
  restart();
}
function restart(){clearTimeout(timer); if(playing) timer=setTimeout(()=>goHero(hi+1),6000)}
bars.forEach((b,i)=>b.onclick=()=>goHero(i));
$('#heroPlay').onclick=function(){
  playing=!playing; media.classList.toggle('paused',!playing);
  this.setAttribute('aria-label',playing?'일시정지':'재생');
  this.innerHTML=playing?'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>':'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4l13 8-13 8z"/></svg>';
  if(playing){goHero(hi)}else clearTimeout(timer);
};
restart();


/* ---------- programs: 일반상담/바우처상담 탭 + 캐러셀 ---------- */
const car=$('#pCar'), ptabs=$('#ptabs'), pill=ptabs.querySelector('i');
let curTab='general';
const pPrev=$('#pPrev'),pNext=$('#pNext'),pBar=$('#pBar');
function carUpdate(){
  const max=car.scrollWidth-car.clientWidth, r=max>0?car.scrollLeft/max:0;
  const w=Math.min(1,Math.max(car.clientWidth/car.scrollWidth,.15));
  pBar.style.width=(w*100)+'%'; pBar.style.transform=`translateX(${w<1?r*(1/w-1)*100:0}%)`;
  pPrev.disabled=car.scrollLeft<5; pNext.disabled=car.scrollLeft>max-5;
}
function renderCards(){
  car.innerHTML=PROGRAMS[curTab].map((p,i)=>`<article class="pcard"><div class="ph"><img src="images/${p.img}" alt="${p.t}" loading="lazy" draggable="false"></div><div class="bd"><div class="tags">${p.tags.map(t=>`<span>${t}</span>`).join('')}</div><h3>${p.t}</h3><p>${p.d}</p><button class="more" data-pd="${i}">자세히 보기 ${ARROW}</button></div></article>`).join('');
  car.scrollLeft=0; car.classList.remove('swap'); void car.offsetWidth; car.classList.add('swap'); carUpdate();
}
function movePill(){const b=ptabs.querySelector('button.on');pill.style.width=b.offsetWidth+'px';pill.style.transform=`translateX(${b.offsetLeft-6}px)`}
function setTab(t){
  if(!PROGRAMS[t])return;
  ptabs.querySelectorAll('button').forEach(b=>{const on=b.dataset.tab===t;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});
  movePill(); if(t!==curTab){curTab=t;renderCards()}
}
ptabs.addEventListener('click',e=>{const b=e.target.closest('button');b&&setTab(b.dataset.tab)});
function cardStep(){const c=car.querySelector('.pcard');return c?c.offsetWidth+24:300}
pPrev.onclick=()=>car.scrollBy({left:-cardStep()});
pNext.onclick=()=>car.scrollBy({left:cardStep()});
car.addEventListener('scroll',carUpdate,{passive:true}); addEventListener('resize',()=>{carUpdate();movePill()});
renderCards(); requestAnimationFrame(movePill); document.fonts&&document.fonts.ready.then(movePill);
let down=false,sx=0,sl=0,moved=false;
car.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;down=true;moved=false;sx=e.clientX;sl=car.scrollLeft});
addEventListener('pointermove',e=>{if(!down)return;const dx=e.clientX-sx;if(Math.abs(dx)>5){moved=true;car.classList.add('drag')}car.scrollLeft=sl-dx});
addEventListener('pointerup',()=>{if(!down)return;down=false;car.classList.remove('drag')});
car.addEventListener('click',e=>{if(moved){e.preventDefault();e.stopPropagation();moved=false}},true);

window.MB_onAnchor=null;

/* 프로그램 상세 모달 */
document.addEventListener('click',e=>{const pd=e.target.closest('[data-pd]'); if(pd){e.preventDefault();showProgram(+pd.dataset.pd)}});
function showProgram(i){
  const p=PROGRAMS[curTab][i];
  $('#pdImg').src='images/'+p.img; $('#pdImg').alt=p.t;
  $('#pdTags').innerHTML=p.tags.map(t=>`<span>${t}</span>`).join('');
  $('#pdTitle').textContent=p.t; $('#pdDesc').textContent=p.d;
  $('#pdList').innerHTML=p.l.map(x=>`<li>${x}</li>`).join('');
  $('#pdMore').href='#'+curTab;
  $('#pdBtn').onclick=()=>{closeModal($('#m-program'));window.MB_resetForm();openModal('reserve')};
  openModal('program');
}

/* ---------- space gallery ---------- */
const sTabs=$('#sTabs'), sThumbs=$('#sThumbs'), sImg=$('#sImg'); let si=0;
sTabs.innerHTML=spaces.map((s,i)=>`<button role="tab" data-i="${i}">${s.t}</button>`).join('');
if(sThumbs)sThumbs.innerHTML=spaces.map((s,i)=>`<button data-i="${i}" aria-label="${s.t}"><img src="images/${s.img}" alt="" loading="lazy"></button>`).join('');
function goSpace(i,first){
  si=(i+spaces.length)%spaces.length; const s=spaces[si];
  $$('#sTabs button').forEach((b,k)=>{b.classList.toggle('on',k===si);b.setAttribute('aria-selected',k===si)});
  const tb=$$('#sThumbs button')[si]; if(tb){$$('#sThumbs button').forEach((b,k)=>b.classList.toggle('on',k===si));tb.parentNode.scrollTo({left:tb.offsetLeft-tb.parentNode.offsetWidth/2+tb.offsetWidth/2,behavior:'smooth'})}
  $('#sIdx').textContent=pad(si+1)+' / '+pad(spaces.length);
  $('#sTitle').textContent=s.t; $('#sDesc').textContent=s.d;
  if(first){sImg.src='images/'+s.img;sImg.alt=s.t;return}
  sImg.classList.add('out');
  const pre=new Image(); pre.src='images/'+s.img;
  setTimeout(()=>{sImg.src=pre.src;sImg.alt=s.t;(pre.decode?pre.decode():Promise.resolve()).catch(()=>{}).then(()=>sImg.classList.remove('out'))},300);
}
sTabs.onclick=e=>{const b=e.target.closest('button');b&&goSpace(+b.dataset.i)};
if(sThumbs)sThumbs.onclick=e=>{const b=e.target.closest('button');b&&goSpace(+b.dataset.i)};
$('#sPrev').onclick=()=>goSpace(si-1); $('#sNext').onclick=()=>goSpace(si+1);
const sMain=$('#sMain');
function openLight(){if(matchMedia('(max-width:640px)').matches)return;$('#lbImg').src='images/'+spaces[si].img;$('#lbImg').alt=spaces[si].t;openModal('light')}
sMain.onclick=openLight; sMain.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openLight()}};
let tx=0; sMain.addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});
sMain.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-tx;if(Math.abs(dx)>50){goSpace(si+(dx<0?1:-1))}});
goSpace(0,true);

addEventListener('keydown',e=>{if($('#m-light.open')&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){goSpace(si+(e.key==='ArrowRight'?1:-1));$('#lbImg').src='images/'+spaces[si].img}});
})();

/* ---------- 활동 갤러리: 더보기 + 크게 보기 ---------- */
(function(){
  const grid=document.getElementById('glGrid'), more=document.getElementById('glMore');
  if(!grid)return;
  if(more)more.onclick=()=>{grid.classList.add('all');more.parentNode.remove()};
  grid.querySelectorAll('.gl-item').forEach(f=>{
    f.tabIndex=0; f.setAttribute('role','button');
    const open=()=>{const im=f.querySelector('img');const lb=document.getElementById('lbImg');lb.src=im.src;lb.alt=im.alt;window.MB_openModal('light')};
    f.onclick=open; f.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}};
  });
})();
