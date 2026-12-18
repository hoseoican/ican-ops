/* 운영센터 설정
   ICAN_API    : 구글 Apps Script 웹 앱 주소(…/exec). 비어 있으면 '미리보기'(예시 자료, 이 컴퓨터에만 저장)로 동작합니다.
   ICAN_HUB_API: 사업 현황 센터 웹 앱 주소(예산 화면 「현황 센터로 보내기」가 여기로 보냄)
   ICAN_CENTER : 왼쪽 아래 「운영 관리」 단추 주소(강사 배치 · 서류 · 학교)
   ICAN_BIZ    : 사업 정보. key = 운영 관리(hoseo_ops)의 사업 구분, short = 화면에 크게 쓰는 이름, season = 운영 관리에서 읽을 시기 이름 */
window.ICAN_BIZ = { key:'rural', name:'초등방과후(소외지역형)', short:'소외지역형', season:'2026 2학기', demo:false };   /* demo:false = 미리보기에도 예시 자료를 넣지 않음 */
window.ICAN_API = 'https://script.google.com/macros/s/AKfycbz1k0t2Kcb2yIZil1kYe_K9MZI72GaC-872IW2k5U40RGw3KQvDOR0wJyq8VSPJUa2f8A/exec';
window.ICAN_CENTER = 'https://hoseoican.github.io/hoseo_ops/app.html?admin';
window.ICAN_HUB_API = 'https://script.google.com/macros/s/AKfycbx8JKt9tVXUyAtNeT8haptvMV6iM5eKfYoWlVtywtpAGZQDAIqbUHEzfMJ1LRCKHPsl/exec';
