# 맑은별 성장연구소 홈페이지

정적 HTML/CSS/JS 사이트 (빌드 과정 없음). `index.html` 하나에 메인·센터소개·상담안내·상담영역·상담예약 화면이 모두 들어 있고, 주소 뒤 `#about`, `#guide`, `#programs`, `#reserve`로 화면이 바뀝니다.

- `css/style.css` — 전체 스타일
- `js/site.js` — 공통 스크립트 (메뉴, 상담 프로그램 데이터, 예약 폼 · Formspree 전송)
- `js/home.js` — 메인 화면 전용 (슬라이드, 상담영역 캐러셀, 센터 공간)
- `images/`, `fonts/` — 이미지와 글꼴 (고운바탕, Pretendard)

## 배포
Netlify에서 이 저장소를 연결하면 됩니다. 빌드 명령 없음, 공개 디렉터리는 저장소 루트(`/`).

## 예약 폼
`js/site.js`의 `FORMSPREE_ID`로 신청 내용이 Formspree를 거쳐 이메일로 전송됩니다.
