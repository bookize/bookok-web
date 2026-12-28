# bookok-web

고민·연령·분량·분야를 받아 책 3권을 추천하는 Book,ok AI 독서 추천 웹(Figma P-1 추천 입력, P-2 추천 결과).
추천·피드백·클릭·소장 도서관 조회는 [bookok-api](https://github.com/bookize/bookok-api)가 맡고, 이 레포는 화면만 가진다.

## 시작하기

Node 26(`.nvmrc`)을 쓴다.

```bash
npm ci
cp .env.example .env.local
npm run dev            # http://localhost:3000 → /recommend
```

- `NEXT_PUBLIC_API_MOCK`이 `false`가 아니면 가짜 데이터(`src/shared/api/mock.ts`)로 동작하고, 결과 화면 오른쪽 아래에 상태 미리보기 패널이 뜬다.
- `false`로 두면 브라우저가 `NEXT_PUBLIC_API_BASE_URL`(bookok-api)의 `/api/v1/*`를 직접 호출한다. Next.js 중계(rewrites)는 두지 않는다. 중계하면 모든 사용자가 Vercel IP로 보여 비로그인 호출 제한이 서비스 전체에 걸린다.
- 추천 요청에는 브라우저마다 만든 익명 ID를 `X-Session-Id`로 보낸다(`src/shared/lib/session.ts`). 서버는 IP·세션마다 하루 10회, 1분 3회로 제한하고, 429의 `reason`(`minute`·`daily`·`global`)에 따라 안내 문구가 달라진다.
- 로컬 bookok-api를 쓰면 그쪽 `.env`의 `CORS_ORIGINS`에 `http://localhost:3000`을 넣는다.

## 키즈 관리자(`/admin`)

신고·문의, 글, 댓글, 회원, 팝업, 통계를 관리한다. bookok-api `/api/v1/kids/admin/*`를 Firebase ID 토큰으로 부르고, 관리자 판단은 서버(`users.is_admin`)가 한다.

- `NEXT_PUBLIC_FIREBASE_*`(이름은 `.env.example`)가 필요하다. 사이트 도메인은 Firebase Authentication의 승인 도메인에 있어야 Google 팝업 로그인이 된다.
- 카카오 로그인은 `/admin/kakao/callback`이 받은 인증 코드를 bookok-api `POST /api/v1/auth/kakao`로 보내고, 받은 커스텀 토큰으로 로그인한다. `NEXT_PUBLIC_KAKAO_*`가 비어 있거나 콜백 주소와 다른 도메인이면 버튼을 숨긴다.
- 로컬에서 카카오 로그인을 쓰려면 `http://localhost:3000/admin/kakao/callback`을 카카오 콘솔(REST API 키의 Redirect URI)과 로컬 bookok-api의 `KAKAO_REDIRECT_URIS`에 넣는다.
- 로그인하기 전에는 메뉴를 그리지 않는다(`src/widgets/admin/AdminGate.tsx`). API 호출은 `src/features/admin/api/client.ts`에만 둔다.
- 응답 타입 `src/features/admin/api/schema.ts`는 `npm run gen:admin-api`로 다시 만든다. 기본은 운영 OpenAPI이고, `OPENAPI_URL=http://localhost:8000/openapi.json`처럼 바꿀 수 있다.
- 로컬에서는 bookok-api를 `KIDS_CLOUDSQL_ENABLED=true`, `FIREBASE_PROJECT_ID=bookok-491905`, `CORS_ORIGINS=["http://localhost:3000"]`으로 띄우고, 한 번 로그인한 뒤 로컬 DB에서 그 회원의 `is_admin`을 켠다.

## 검사

| 명령                | 내용                                                                 |
| ------------------- | -------------------------------------------------------------------- |
| `npm run typecheck` | 타입 검사(`tsc --noEmit`)                                            |
| `npm run lint`      | Biome 검사(린트·포맷·import 정렬) + ESLint(React Compiler·Next 전용) |
| `npm test`          | Vitest                                                               |
| `npm run format`    | Biome 포맷·import 정렬                                               |

CI(`.github/workflows/ci.yml`)는 Node 26에서 위 검사와 `npm run build`를 돌린다.

## 구조

- `app/recommend` 추천 입력, `app/recommend/result` 추천 결과
- `app/admin` 키즈 관리자(`src/widgets/admin`, `src/features/admin`)
- `src/widgets/concierge` 화면 단위, `src/features/*` 기능 단위, `src/shared/api` bookok-api 클라이언트·타입·변환

## 출처

[bookok-kids](https://github.com/bookize/bookok-kids) `40f9ecd`의 `/recommend` 화면을 옮겼다. Supabase(분석·인증), 앱(Capacitor), 카카오맵(지도·서점 검색·현위치)은 뺐다.
