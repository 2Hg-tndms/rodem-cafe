# 로뎀카페 키오스크 (1단계 정리본)

4.9MB짜리 단일 `index.html` 번들을 화면별 파일과 공통 파일로 나눈 버전입니다.
화면 모양과 동작은 현재 배포본과 같습니다.

## 폴더 구조

```
kiosk.html      손님 주문 화면 (메뉴 → 옵션 → 결제 → 접수 완료 / 마감 안내)
counter.html    카운터 화면 (주문 목록 · 영업 상태 · 자동출력 · 주문 수정)
sales.html      매출 화면 (주별 · 월별 · 원가 · 매출 기록 수정)

menu.js         [공통] 메뉴·가격·계좌·진동벨 개수 등 설정 + 계산 도우미
api.js          [공통] 서버(/api/orders, /api/sales) 통신, 영수증 출력, 비밀번호
style.css       [공통] 글꼴, 색·크기 토큰, 공통 스타일

assets/menu/*.webp   메뉴 사진 (256×256, 배경 투명)
assets/qr.webp       카카오페이 QR
fonts/*.woff2        실제 쓰는 글자만 남긴 글꼴
vendor/              React 18.3.1, 디자인 런타임, 디자인 컴포넌트 (손대지 않는 파일)

api/orders.js, api/sales.js, package.json   Vercel 서버 함수 (기존 그대로)
vercel.json     "/" → kiosk.html 연결, 정적 파일 캐시
tools/subset-fonts.py   글꼴 서브셋 다시 만들기
```

## 주소

| 화면 | 주소 |
|---|---|
| 손님 주문 | `/` (= `/kiosk.html`) — 기존 QR·링크 그대로 사용 |
| 카운터 | `/counter.html` (또는 `/counter`) · 키오스크 로고 5번 탭 |
| 매출 | `/sales.html` (또는 `/sales`) · 카운터의 "매출 화면" 버튼 |

예전 주소 `/#counter`, `/#sales` 로 들어와도 새 화면으로 자동으로 넘어갑니다.
비밀번호는 같은 탭 안에서 한 번만 입력하면 카운터↔매출을 오갈 때 다시 묻지 않습니다(기존과 동일).

## 자주 하는 수정

- **메뉴·가격 바꾸기** → `menu.js` 의 `MENU`. 세 화면에 모두 반영됩니다.
- **새 메뉴 사진** → `assets/menu/<id>.webp` (256×256, 투명 배경). `<id>` 는 `MENU` 의 `id`.
- **메뉴 이름에 새 글자 추가** → `python tools/subset-fonts.py` 한 번 실행
  (안 돌리면 그 글자만 기본 글꼴로 보입니다).
- **계좌·진동벨 개수·완료 화면 시간** → `menu.js` 위쪽 "운영 설정".
- **비밀번호** → `api.js` 의 `PASSWORDS`.

## 템플릿 표기

각 html 의 `<x-dc>` 안이 화면 구조, 맨 아래 `class Component` 가 동작입니다.
템플릿의 `sc-camel-on-click="{{ ... }}"` 은 `onClick` 과 같은 뜻입니다
(디자인 런타임이 대소문자를 지키도록 쓰는 표기 — 이렇게 써야 파일을 다시 읽어오지 않고 바로 뜹니다).

## 1단계에서 바뀐 점

- 웹폰트 3.55MB → 약 124KB: Gowun Dodum·Jua·Rosarivo·Open Sans(400/600)를 쓰는 글자만 남김.
  Open Sans 중복 선언과 Roboto 제거(시각·보조 문구는 Open Sans로 표시).
- 메뉴 사진: 512px PNG(base64 내장) → 256px WebP 파일 25장 (약 160KB).
- React·런타임을 CDN 대신 `vendor/` 에서 직접 불러옴 → 외부 요청 없음.
- 손님 화면 전체 크기 약 4.97MB → 약 0.64MB. 카운터·매출 화면은 메뉴 사진을 안 받습니다.

## 2단계(Electron) 준비 메모

- 영수증 출력은 `api.js` 의 `printOrder()` 한 곳에만 있습니다. Electron 에서는 이 함수만
  앱 안의 출력 함수로 바꾸면 counter.html 은 그대로 쓸 수 있습니다.
- 서버 주소(`/api/orders`, `/api/sales`)도 `api.js` 에만 있어서, 앱에서는 앞에
  `https://rodem-cafe-navy.vercel.app` 를 붙이도록 한 줄만 바꾸면 됩니다.
