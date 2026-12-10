# bookok-web

고민·연령·분량·분야를 받아 책 3권을 추천하는 Book,ok AI 북 컨시어지 웹(Figma P-1 추천 입력, P-2 추천 결과).
추천·피드백·클릭·소장 도서관 조회는 [bookok-api](https://github.com/bookize/bookok-api)가 맡고, 이 레포는 화면만 가진다.

## 시작하기

Node 26(`.nvmrc`)을 쓴다.

```bash
npm ci
cp .env.example .env.local
npm run dev            # http://localhost:3000 → /recommend
```

- `NEXT_PUBLIC_API_MOCK`이 `false`가 아니면 가짜 데이터(`src/shared/api/mock.ts`)로 동작하고, 결과 화면 오른쪽 아래에 상태 미리보기 패널이 뜬다.
- `false`로 두면 `/api/*`를 `API_PROXY_TARGET`(bookok-api)으로 넘긴다(`next.config.ts`).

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
- `src/widgets/concierge` 화면 단위, `src/features/*` 기능 단위, `src/shared/api` bookok-api 클라이언트·타입·변환

## 출처

[bookok-kids](https://github.com/bookize/bookok-kids) `40f9ecd`의 `/recommend` 화면을 옮겼다. Supabase(분석·인증), 앱(Capacitor), 카카오맵(지도·서점 검색·현위치)은 뺐다.
