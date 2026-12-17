/* 맑은별 성장연구소 — 메인 페이지 전용 */
(function(){
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const openModal=window.MB_openModal, closeModal=window.MB_closeModal;
const pad=n=>String(n).padStart(2,'0');
const spaces=[
 {t:'대기실',img:'lobby.jpg',d:''},
 {t:'모래놀이실',img:'sand.jpg',d:''},
 {t:'놀이치료실',img:'play.jpg',d:''},
 {t:'집단상담실',img:'group.jpg',d:''},
 {t:'개인 상담실',img:'counsel-room.jpg',d:''}
];

/* ---------- hero slider: 이미지가 천천히 살짝만 바뀌도록 (페이드 2.5초 · 7초마다) ---------- */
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
function restart(){clearTimeout(timer); if(playing) timer=setTimeout(()=>goHero(hi+1),7000)}
bars.forEach((b,i)=>b.onclick=()=>goHero(i));
$('#heroPlay').onclick=function(){
  playing=!playing; media.classList.toggle('paused',!playing);
  this.setAttribute('aria-label',playing?'일시정지':'재생');
  this.innerHTML=playing?'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>':'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4l13 8-13 8z"/></svg>';
  if(playing){goHero(hi)}else clearTimeout(timer);
};
restart();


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
