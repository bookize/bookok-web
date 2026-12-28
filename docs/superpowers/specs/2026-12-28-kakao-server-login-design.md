# 관리자 카카오 로그인 서버 방식 전환 설계

## 목적

`/admin`의 카카오 로그인을 Firebase 팝업(`oidc.kakao`)에서 bookok-api 처리 방식으로 바꾼다.
Firebase `oidc.kakao`의 클라이언트 ID가 키즈 앱의 네이티브 앱 키라서 웹 팝업은 동작하지 않을 것으로 보인다.
API: bookok-api #119, PR #120.

## 하지 않는 것

- 구글·이메일 로그인, 키즈 앱, Firebase `oidc.kakao` 설정은 바꾸지 않는다.
- 카카오 클라이언트 시크릿을 웹에 두지 않는다.

## 방식 비교

- **같은 탭 이동(선택)**: 팝업 차단과 창 사이 통신이 없다. 로그인 화면을 잠시 떠난다.
- 팝업: 화면이 유지되지만 차단될 수 있고 창 사이 통신이 필요하다.

## 동작

1. 버튼을 누르면 `state`·`nonce`를 만들어 `sessionStorage`에 저장하고 카카오 인가 주소(`scope=openid`)로 이동한다.
2. `/admin/kakao/callback`이 `state`를 확인하고 주소창에서 `code`를 지운다. 저장한 값은 한 번 쓰고 지운다.
3. `POST /api/v1/auth/kakao`에 `{code, redirectUri, nonce}`를 한 번만 보낸다(개발 모드의 effect 이중 실행 포함).
4. 받은 `customToken`으로 `signInWithCustomToken`을 부르고 `/admin`으로 이동한다.
5. 취소·실패는 안내 문구와 '다시 로그인' 버튼을 보여 준다. API 오류는 400·401·403 `account_disabled`·429·503을 구분한다.

권한 없음 화면의 '다른 계정으로 로그인'을 누르면 다음 카카오 로그인에 `prompt=login`을 붙인다. 카카오 로그인 상태가 남아 같은 계정으로 돌아오는 것을 막는다.

콜백 페이지는 `AdminGate`의 로그인 확인에서 제외한다.

## 설정

- `NEXT_PUBLIC_KAKAO_REST_API_KEY`: 인가 요청에 쓰는 공개 값
- `NEXT_PUBLIC_KAKAO_REDIRECT_URI`: 고정 값. 운영은 `https://www.bookok.kr/admin/kakao/callback`(끝에 `/` 없음)
- 값이 없거나 현재 origin이 콜백 주소의 origin과 다르면 카카오 버튼을 숨긴다.

사이트의 `trailingSlash` 설정이 콜백을 `/callback/`으로 308 이동시키지만 쿼리는 유지된다.

## 테스트와 배포

- 인가 주소 생성, `state` 검증, 오류 문구를 단위 테스트한다.
- 웹을 먼저 배포해도 버튼이 숨겨져 있다. API 배포·설정 뒤 Vercel에 두 값을 넣고 다시 배포해 켠다.
