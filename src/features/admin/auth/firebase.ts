import { type FirebaseApp, getApp, getApps, initializeApp } from "firebase/app";
import {
	type Auth,
	GoogleAuthProvider,
	getAuth,
	onAuthStateChanged,
	signInWithCustomToken,
	signInWithEmailAndPassword,
	signInWithPopup,
	signOut,
	type User,
} from "firebase/auth";
import { toLoginEmail } from "./loginEmail";

// 브라우저에서만 부른다. NEXT_PUBLIC_*은 빌드 때 치환되므로 이름을 그대로 써야 한다.
const firebaseConfig = {
	apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
	authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
	projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
	appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

export const isFirebaseConfigured =
	Object.values(firebaseConfig).every(Boolean);

const APP_NAME = "kids-admin";

function adminAuth(): Auth {
	const app: FirebaseApp = getApps().some((a) => a.name === APP_NAME)
		? getApp(APP_NAME)
		: initializeApp(firebaseConfig, APP_NAME);
	const auth = getAuth(app);
	auth.languageCode = "ko";
	return auth;
}

export type { User };

export function watchUser(onChange: (user: User | null) => void): () => void {
	return onAuthStateChanged(adminAuth(), onChange);
}

export async function signInWithGoogle(): Promise<void> {
	const provider = new GoogleAuthProvider();
	provider.setCustomParameters({ prompt: "select_account" });
	await signInWithPopup(adminAuth(), provider);
}

/** bookok-api가 발급한 커스텀 토큰으로 로그인한다. */
export async function signInWithToken(customToken: string): Promise<void> {
	await signInWithCustomToken(adminAuth(), customToken);
}

export async function signInWithPassword(
	idOrEmail: string,
	password: string,
): Promise<void> {
	await signInWithEmailAndPassword(
		adminAuth(),
		toLoginEmail(idOrEmail),
		password,
	);
}

export function signOutAdmin(): Promise<void> {
	return signOut(adminAuth());
}

/** 로그인한 회원의 Firebase ID 토큰. 로그인 전이면 null. */
export async function getIdToken(
	forceRefresh: boolean,
): Promise<string | null> {
	const user = adminAuth().currentUser;
	return user ? user.getIdToken(forceRefresh) : null;
}
