# 관리자 카카오 로그인 서버 방식 전환 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** `/admin` 카카오 로그인을 bookok-api가 발급한 Firebase 커스텀 토큰으로 처리한다.

**Architecture:** `kakaoLogin.ts`가 인가 요청, 콜백 확인, API 호출을 맡고 `firebase.ts`는 커스텀 토큰 로그인만 맡는다. 콜백 화면은 `AdminGate`의 로그인 확인에서 제외한다.

**Tech Stack:** Next.js 16, React 19, Firebase Auth 13, vitest(node 환경, 새 의존성 없음)

**Spec:** `docs/superpowers/specs/2026-12-28-kakao-server-login-design.md`

## Global Constraints

- 인가 주소: `https://kauth.kakao.com/oauth/authorize`, `response_type=code`, `scope=openid`
- API: `POST /api/v1/auth/kakao`, 본문 `{code, redirectUri, nonce}`, 응답 `{customToken}`
- 환경 변수: `NEXT_PUBLIC_KAKAO_REST_API_KEY`, `NEXT_PUBLIC_KAKAO_REDIRECT_URI`(운영 `https://www.bookok.kr/admin/kakao/callback`)
- `redirectUri`는 환경 변수 값을 그대로 쓴다. 현재 페이지 주소에서 만들지 않는다.
- 클라이언트 시크릿을 웹에 두지 않는다. `code`·토큰·`nonce`를 로그에 남기지 않는다.
- 화면 문구는 한국어 `~요`체, 코드는 탭 들여쓰기(biome)

## Review Focus

- 콜백을 새로고침하거나 주소로 바로 열기: API를 부르지 않고 다시 로그인하라고 안내한다(Task 1).
- 카카오에서 취소(`error=access_denied`): 오류가 아니라 취소로 안내한다(Task 1).
- 개발 모드의 effect 이중 실행: 코드는 한 번만 보낸다(Task 1).
- 미리보기 배포나 다른 도메인에서 열기: 버튼을 숨긴다(Task 1).
- API가 응답하지 않음: 20초 뒤 끊고 네트워크 안내를 보여 준다(Task 1).

---

### Task 1: 카카오 로그인 모듈

**Files:**

- Create: `src/features/admin/auth/kakaoLogin.ts`
- Modify: `src/features/admin/auth/firebase.ts`, `src/features/admin/auth/loginEmail.ts`
- Test: `src/features/admin/auth/kakaoLogin.test.ts`, `src/features/admin/auth/loginEmail.test.ts`

**Interfaces:**

- Consumes: `apiUrl(path: string): string` (`@shared/lib/api`)
- Produces:
  - `isKakaoLoginAvailable(): boolean`
  - `startKakaoLogin(): Promise<void>`
  - `completeKakaoLogin(): Promise<void>`
  - `signInWithToken(customToken: string): Promise<void>` (`firebase.ts`)
  - 실패는 `KakaoLoginError extends Error`이고 `readonly code: string`을 가진다. `loginErrorMessage(err)`가 문구로 바꾼다.

- [ ] **Step 1: 실패하는 테스트를 쓴다**

`./firebase`의 `signInWithToken`을 `vi.mock`으로, `window`(`location`, `history`, `sessionStorage`)와 `fetch`를 `vi.stubGlobal`로 대신한다. 환경 변수는 `vi.stubEnv`로 넣고, 테스트마다 `vi.resetModules()` 뒤 모듈을 다시 불러온다.

| 테스트                                                   | 확인                                                                                                                                                               |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 설정이 있고 origin이 같으면 켜진다                       | `isKakaoLoginAvailable()` 이 `true`                                                                                                                                |
| 설정이 없거나, 주소가 잘못됐거나, origin이 다르면 숨긴다 | 각각 `false`                                                                                                                                                       |
| 인가 주소로 이동한다                                     | `location.assign` 주소의 `client_id`, `redirect_uri`, `response_type=code`, `scope=openid`, 그리고 `sessionStorage`에 저장한 것과 같은 `state`·`nonce`             |
| 성공                                                     | `fetch` 본문이 `{code, redirectUri, nonce}`와 같고 `signInWithToken`이 `customToken`을 받는다. `history.replaceState`가 쿼리 없는 경로로 불리고 저장 값이 지워진다 |
| 두 번 불러도 한 번만 보낸다                              | `completeKakaoLogin()` 두 번에 `fetch` 1회                                                                                                                         |
| `state`가 다르거나 저장 값이 없다                        | `code`가 `kakao/invalid-state`, `fetch` 0회                                                                                                                        |
| 취소                                                     | `error=access_denied`이고 `state`가 맞으면 `kakao/cancelled`, `fetch` 0회                                                                                          |
| API 오류                                                 | `{"error":"kakao_login_failed"}` 401 → `kakao/kakao_login_failed`; JSON이 아닌 502 → `kakao/http-502`                                                              |
| 연결 실패                                                | `fetch` 거절 → `auth/network-request-failed`                                                                                                                       |

`loginEmail.test.ts`에는 Step 4 표의 코드마다 문구 확인을 추가한다.

- [ ] **Step 2: 실패를 확인한다**

Run: `npm test -- src/features/admin/auth`
Expected: FAIL (`./kakaoLogin`을 찾지 못함)

- [ ] **Step 3: `kakaoLogin.ts`를 만들고 `firebase.ts`를 바꾼다**

- 저장 키는 `kakao-login`, 값은 `{state, nonce}` JSON. 두 값은 각각 `crypto.randomUUID()`.
- `completeKakaoLogin`은 모듈 변수에 Promise를 보관해 같은 페이지에서 한 번만 실행한다. 쿼리를 읽은 직후 주소창과 저장 값을 지우고, `state`를 `error`보다 먼저 확인한다.
- `fetch`에 `AbortSignal.timeout(20_000)`과 `cache: "no-store"`를 넣는다. 재시도하지 않는다.
- `firebase.ts`에서 `signInWithKakao`와 `OAuthProvider`를 지우고 `signInWithToken`(`signInWithCustomToken` 사용)을 추가한다.

- [ ] **Step 4: `loginErrorMessage`에 문구를 추가한다**

| 코드                                              | 문구                                                                                        |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `kakao/cancelled`                                 | 카카오 로그인을 취소했어요.                                                                 |
| `kakao/invalid-state`, `kakao/kakao_login_failed` | 카카오 로그인이 만료됐거나 올바르지 않아요. 처음부터 다시 로그인해 주세요.                  |
| `kakao/account_disabled`                          | 기존 `auth/user-disabled`와 같은 문구                                                       |
| `kakao/rate_limited`                              | 기존 `auth/too-many-requests`와 같은 문구                                                   |
| `kakao/upstream_unavailable`                      | 지금은 카카오 로그인을 쓸 수 없어요. 잠시 후 다시 시도하거나 다른 방법으로 로그인해 주세요. |

그 밖의 코드(400 `kakao/invalid_input` 포함)는 기존 기본 문구가 코드와 함께 보여 준다.

- [ ] **Step 5: 통과를 확인한다**

Run: `npm test -- src/features/admin/auth`
Expected: PASS. 이 시점의 `LoginScreen.tsx`는 지운 함수를 가져오므로 Task 2와 함께 커밋한다.

### Task 2: 콜백 화면과 버튼 연결

**Files:**

- Create: `app/admin/kakao/callback/page.tsx`, `src/widgets/admin/KakaoCallbackScreen.tsx`
- Modify: `src/widgets/admin/AdminGate.tsx`, `src/widgets/admin/LoginScreen.tsx`, `.env.example`, `README.md`

**Interfaces:**

- Consumes: Task 1의 `isKakaoLoginAvailable`, `startKakaoLogin`, `completeKakaoLogin`, `loginErrorMessage`

- [ ] **Step 1: `KakaoCallbackScreen`을 만든다**

effect에서 `completeKakaoLogin()`을 부르고 성공하면 `router.replace("/admin")`. 진행 중에는 `<Loading label="카카오 로그인 중" />`, 실패하면 `role="alert"` 문구와 `/admin`으로 가는 '다시 로그인' 버튼을 보여 준다. `page.tsx`는 이 화면만 그린다.

- [ ] **Step 2: `AdminGate`에서 콜백을 제외한다**

Firebase 설정 확인 다음에, `usePathname()`의 끝 `/`를 뗀 값이 `/admin/kakao/callback`이면 로그인 상태와 상관없이 `children`을 그린다.

- [ ] **Step 3: `LoginScreen`을 바꾼다**

`isKakaoLoginAvailable()`이 참일 때만 카카오 버튼을 그리고, 누르면 `attempt(startKakaoLogin)`을 부른다.

- [ ] **Step 4: 환경 변수를 문서에 적는다**

`.env.example`과 `README.md`에 두 변수, 비우면 버튼이 숨는다는 점, 로컬은 카카오 콘솔과 로컬 API의 `KAKAO_REDIRECT_URIS`에 `http://localhost:3000/admin/kakao/callback`이 필요하다는 점을 적는다.

- [ ] **Step 5: 전체를 확인한다**

Run: `npm test && npm run typecheck && npm run lint && npm run build`
Expected: 모두 통과, 빌드 경로 목록에 `/admin/kakao/callback`이 있다.

로컬 서버에 시험용 환경 변수를 넣고 브라우저로 확인한다: 버튼이 보이고 카카오 주소로 이동한다. `/admin/kakao/callback?code=x&state=y`를 바로 열면 다시 로그인하라는 안내가 보이고 주소창에서 쿼리가 사라진다. 실제 카카오 로그인은 API #120 배포와 설정 뒤에 확인한다.

- [ ] **Step 6: 커밋한다**

```bash
git add app src .env.example README.md
git commit -m "feat: 관리자 카카오 로그인을 서버 방식으로 전환"
```
