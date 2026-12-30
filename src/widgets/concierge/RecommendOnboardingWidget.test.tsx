// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ConciergeProvider } from "./ConciergeContext";
import RecommendOnboardingWidget from "./RecommendOnboardingWidget";

const nav = vi.hoisted(() => ({ query: "", push: vi.fn() }));
vi.mock("next/navigation", () => ({
	useRouter: () => ({ push: nav.push }),
	useSearchParams: () => new URLSearchParams(nav.query),
}));

const CONCERN = "요즘 집중력이 떨어져서 고민이에요";
const fetchMock = vi.fn();

// 레이아웃의 Provider는 유지되고 화면만 바뀌는 실제 이동을 흉내 낸다.
function App({ page = "form" }: { page?: "form" | "result" }) {
	return (
		<ConciergeProvider>
			{page === "form" && <RecommendOnboardingWidget />}
		</ConciergeProvider>
	);
}

const checkbox = () =>
	screen.getByRole<HTMLInputElement>("checkbox", { name: /만 14세 이상/ });
const submitButton = () =>
	screen.getByRole<HTMLButtonElement>("button", { name: "추천받기" });
const textarea = () =>
	screen.getByRole<HTMLTextAreaElement>("textbox", { name: /고민/ });
const typeConcern = () =>
	fireEvent.change(textarea(), { target: { value: CONCERN } });

beforeEach(() => {
	nav.query = "";
	nav.push.mockReset();
	window.localStorage.clear();
	fetchMock.mockReset();
	fetchMock.mockImplementation(async () =>
		Response.json({ requestId: "r", concernApplied: true, items: [] }),
	);
	vi.stubGlobal("fetch", fetchMock);
	vi.stubEnv("NEXT_PUBLIC_API_MOCK", "false");
	vi.stubEnv("NEXT_PUBLIC_API_BASE_URL", "https://api.test");
});

afterEach(() => {
	cleanup();
	vi.unstubAllGlobals();
	vi.unstubAllEnvs();
});

describe("만 14세 이상 확인", () => {
	it("처음에는 해제되어 있고 추천받기가 꺼져 있다", () => {
		render(<App />);
		typeConcern();

		expect(checkbox().checked).toBe(false);
		expect(submitButton().disabled).toBe(true);
	});

	it("체크하지 않으면 폼이 제출돼도 요청을 보내지 않는다", () => {
		render(<App />);
		typeConcern();
		const form = textarea().closest("form");
		if (!form) throw new Error("form not found");
		fireEvent.submit(form);

		expect(fetchMock).not.toHaveBeenCalled();
		expect(nav.push).not.toHaveBeenCalled();
	});

	it("체크하면 고민만 보내고 확인 여부는 저장소에 남기지 않는다", async () => {
		render(<App />);
		typeConcern();
		fireEvent.click(checkbox());
		fireEvent.click(submitButton());

		await vi.waitFor(() => expect(submitButton().disabled).toBe(false));
		expect(nav.push).toHaveBeenCalledWith("/recommend/result");
		expect(fetchMock).toHaveBeenCalledTimes(1);
		expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toEqual({
			concern: CONCERN,
		});
		expect(Object.keys(window.localStorage)).toEqual(["bookok_session_id"]);
		expect(window.sessionStorage).toHaveLength(0);
	});

	it("예시 고민을 눌러도 바뀌지 않는다", () => {
		render(<App />);
		fireEvent.click(screen.getByRole("button", { name: /번아웃이 와서/ }));

		expect(textarea().value).toContain("번아웃");
		expect(checkbox().checked).toBe(false);
	});

	it("수정하러 돌아오면 고민과 체크가 유지된다", async () => {
		const { rerender } = render(<App />);
		typeConcern();
		fireEvent.click(checkbox());
		fireEvent.click(submitButton());
		await vi.waitFor(() => expect(submitButton().disabled).toBe(false));

		rerender(<App page="result" />);
		expect(screen.queryByRole("checkbox")).toBeNull();
		nav.query = "edit=1";
		rerender(<App />);

		expect(textarea().value).toBe(CONCERN);
		expect(checkbox().checked).toBe(true);
	});

	it("새로고침하면 해제된다", () => {
		const { unmount } = render(<App />);
		fireEvent.click(checkbox());
		expect(checkbox().checked).toBe(true);

		unmount();
		render(<App />);

		expect(checkbox().checked).toBe(false);
	});

	it("안내 문구를 확인란의 설명으로 연결한다", () => {
		render(<App />);
		const description = (checkbox().getAttribute("aria-describedby") ?? "")
			.split(" ")
			.map((id) => document.getElementById(id)?.textContent)
			.join(" ");

		expect(description).toContain("외부 AI(OpenAI)로 전송되고");
		expect(description).toContain("만 14세 미만이라면");
	});

	it("처리방침은 입력이 사라지지 않게 새 탭으로, 키즈는 /kids/로 연결한다", () => {
		render(<App />);
		const privacy = screen.getByRole("link", { name: /개인정보 처리방침/ });
		const kids = screen.getByRole("link", { name: "북콕 키즈 보기" });

		expect(privacy.getAttribute("href")).toMatch(/^\/privacy\/?$/);
		expect(privacy.getAttribute("target")).toBe("_blank");
		expect(kids.getAttribute("href")).toMatch(/^\/kids\/?$/);
	});
});
