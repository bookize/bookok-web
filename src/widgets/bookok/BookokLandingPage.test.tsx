// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import BookokLandingPage from "./BookokLandingPage";

afterEach(() => {
	cleanup();
});

describe("BookokLandingPage", () => {
	it("핵심 섹션과 Figma에서 추출한 북콕 앱 목업 이미지를 모두 렌더링한다", () => {
		render(<BookokLandingPage />);

		expect(
			screen.getByRole("heading", {
				level: 1,
				name: /읽고 기록할수록/i,
			}),
		).toBeTruthy();

		const expectedImages = [
			"/images/bookok/bookok_b_logo.png",
			"/images/bookok/home.png",
			"/images/bookok/ai_librarian.png",
			"/images/bookok/onboarding.png",
			"/images/bookok/report.png",
			"/images/bookok/reading_lab.png",
			"/images/bookok/personality_result.png",
		];

		const srcs = Array.from(document.querySelectorAll("img")).map((img) =>
			decodeURIComponent(img.getAttribute("src") ?? ""),
		);
		for (const src of expectedImages) {
			expect(
				srcs.some((actual) => actual.includes(src)),
				`missing image ${src}`,
			).toBe(true);
		}
	});

	it("3문항 독서 성향 맛보기를 완료하면 결과와 다시 해보기 동작을 제공한다", () => {
		render(<BookokLandingPage />);

		fireEvent.click(
			screen.getByRole("button", {
				name: /세상과 인간을 더 깊이 이해하고 싶을 때/,
			}),
		);
		fireEvent.click(
			screen.getByRole("button", {
				name: /익숙한 상식을 뒤집어 주는 날카로운 질문/,
			}),
		);
		fireEvent.click(
			screen.getByRole("button", {
				name: /깊은 사유를 이끄는 인문·역사·교양 과학서/,
			}),
		);

		expect(screen.getByText("지적 탐구형 독자")).toBeTruthy();
		expect(
			screen.getByRole("link", { name: /지금 고민 적고 책 3권 추천받기/ }),
		).toBeTruthy();

		fireEvent.click(screen.getByRole("button", { name: /다시 해보기/ }));
		expect(screen.getByText("Q1 · 책을 펼치는 순간")).toBeTruthy();
	});
});
