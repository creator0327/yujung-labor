# 유정노동법률사무소 홈페이지 (www.yujung-labor.com)

## 구조
- 정적 HTML 사이트. GitHub Pages(main 브랜치, / root)로 게시. 커스텀 도메인 www.yujung-labor.com (CNAME 파일)
- 도메인: 가비아. DNS = A @ 185.199.108~111.153, CNAME www → creator0327.github.io.
- 2026-11-20 젠스파크(Genspark)에서 이전 완료. 젠스파크는 더 이상 사용하지 않음.

## 상담신청
- consult.html 폼 → js/main.js 의 CONSULT_ENDPOINT (Google Apps Script 웹앱)로 POST
- 접수 내용은 구글 시트 "유정 상담신청"의 "상담신청" 탭에 저장, creator0327@gmail.com 으로 알림 메일
- 옛 admin.html(젠스파크 DB용, 비밀번호가 코드에 노출)은 삭제함. 관리자 페이지는 구글 시트로 대체

## 자주 하는 수정
- 사무소 연혁: about.html `.timeline-full` 안의 `.tl-item` (최신 연도가 맨 위)
- 구성원 경력: members.html `#yoo-career`, `#shin-career` 의 `.career-item` (최신 순)
- 지도: location.html 은 구글 지도 임베드 (네이버 지도는 iframe 삽입 차단)
- 수정 후 main에 push 하면 1~2분 내 반영

## 공식 위촉·임명 현황 (메인 회전 카드, 2026-11-30 완료)
- index.html `#certs` 섹션, 스타일 css/certs.css, 데이터·동작 js/certs.js 의 CERTS 목록
- 이미지: images/certs/{이름}.jpg(확대용, 세로 1400px) + {이름}-s.jpg(카드용, 세로 520px)
- 추가 방법: 사진 2장 넣고 CERTS에 한 줄 추가(who: yoo/shin, start: 정렬용 연월). 건수 표시는 사용자 요청으로 뺌
- 생년월일 블러 처리: shin-04,06,07,12,13,15 / yoo-14,18,25 (2026-12-04 기준 총 42장: 유상건 26, 신혜경 16)
- 메인 팝업: popup3(직장 내 괴롭힘 전문, 2026-12-11 추가, 사례 목록은 #scroll-harassment에서 자동으로 가져옴) + popup2(가짜 3.3%). PC는 나란히, 휴대폰은 popup3 닫으면 popup2가 이어서 뜸. 소상공인 팝업은 2026-11-28 삭제
- consult.html?category=값 으로 상담분야 미리 선택 가능
