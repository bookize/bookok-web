"use client";

import { adminApi } from "@features/admin/api/client";
import { gradeLabel, LITERACY_AREA } from "@features/admin/lib/labels";
import { useAdminQuery } from "@features/admin/lib/useAdminQuery";
import {
	Badge,
	Button,
	Empty,
	ErrorNotice,
	Loading,
	SelectFilter,
} from "@features/admin/ui";
import { useState } from "react";

const STEP = 50;

export default function LiteracyItemsSection() {
	const [grade, setGrade] = useState("");
	const [onlyFlagged, setOnlyFlagged] = useState(false);
	const [limit, setLimit] = useState(STEP);
	const { data, error, reload } = useAdminQuery(`literacy:${grade}`, (signal) =>
		adminApi.literacyItems(grade === "" ? null : Number(grade), signal),
	);
	const items = data?.items.filter((i) => !onlyFlagged || i.needsReview) ?? [];

	return (
		<section className="mt-10">
			<div className="mb-3 flex flex-wrap items-end justify-between gap-3">
				<div>
					<h2 className="text-lg font-bold text-gray-900">문해력 문항 분석</h2>
					<p className="mt-1 text-sm text-gray-600">
						5번 이상 푼 문항 중 정답률이 25% 미만이거나 95% 초과, ‘모르겠어요’가
						30% 이상, 변별도가 음수면 재검수로 표시해요.
					</p>
				</div>
				<div className="flex flex-wrap items-center gap-4">
					<SelectFilter
						label="학년"
						value={grade}
						options={[
							["", "전체"],
							...[0, 1, 2, 3, 4, 5, 6].map(
								(g) => [String(g), gradeLabel(g)] as const,
							),
						]}
						onChange={(value) => {
							setGrade(value);
							setLimit(STEP);
						}}
					/>
					<label className="flex min-h-9 items-center gap-2 text-sm font-medium text-gray-700">
						<input
							type="checkbox"
							checked={onlyFlagged}
							onChange={(e) => {
								setOnlyFlagged(e.target.checked);
								setLimit(STEP);
							}}
							className="size-4 accent-[#2E5A44]"
						/>
						재검수만
					</label>
				</div>
			</div>

			{error ? (
				<ErrorNotice error={error} onRetry={reload} />
			) : !data ? (
				<Loading />
			) : (
				<>
					<p className="mb-3 text-sm text-gray-700">
						응답 {data.summary.totalResponses.toLocaleString()}건 · 풀어 본 문항{" "}
						{data.summary.uniqueItemsTested.toLocaleString()}/
						{data.summary.totalVerifiedItems.toLocaleString()}개 · 평균 정답률{" "}
						{data.summary.avgAccuracyRate}% · 평균 모르겠어요{" "}
						{data.summary.avgUnsureRate}% · 재검수 {data.summary.flaggedCount}개
					</p>
					{items.length === 0 ? (
						<Empty>
							{onlyFlagged
								? "재검수할 문항이 없어요."
								: "검수를 마친 문항이 없어요."}
						</Empty>
					) : (
						<div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
							<table className="w-full min-w-[56rem] text-left text-sm">
								<thead className="border-b border-gray-200 text-xs whitespace-nowrap text-gray-500">
									<tr>
										<th className="px-4 py-3 font-semibold">학년·영역</th>
										<th className="px-4 py-3 font-semibold">문항</th>
										<th className="px-3 py-3 text-right font-semibold">풀이</th>
										<th className="px-3 py-3 text-right font-semibold">
											정답률
										</th>
										<th className="px-3 py-3 text-right font-semibold">
											모르겠어요
										</th>
										<th className="px-3 py-3 text-right font-semibold">
											평균 시간
										</th>
										<th className="px-3 py-3 text-right font-semibold">
											변별도
										</th>
										<th className="px-4 py-3 font-semibold">상태</th>
									</tr>
								</thead>
								<tbody className="divide-y divide-gray-200">
									{items.slice(0, limit).map((item) => {
										const tried = item.attemptCount > 0;
										return (
											<tr key={item.questionId}>
												<td className="px-4 py-3 whitespace-nowrap text-gray-700">
													{gradeLabel(item.gradeLevel)} ·{" "}
													{LITERACY_AREA[item.area] ?? item.area}
												</td>
												<td className="px-4 py-3 text-gray-900">
													{item.passageTitle && (
														<span className="block text-xs text-gray-500">
															{item.passageTitle}
														</span>
													)}
													{item.question}
												</td>
												<td className="px-3 py-3 text-right tabular-nums">
													{item.attemptCount}
												</td>
												<td className="px-3 py-3 text-right tabular-nums">
													{tried ? `${item.accuracyRate}%` : "–"}
												</td>
												<td className="px-3 py-3 text-right tabular-nums">
													{tried ? `${item.unsureRate}%` : "–"}
												</td>
												<td className="px-3 py-3 text-right tabular-nums">
													{tried ? `${item.avgTimeSec}초` : "–"}
												</td>
												<td className="px-3 py-3 text-right tabular-nums">
													{item.discriminationIndex?.toFixed(2) ?? "–"}
												</td>
												<td className="px-4 py-3">
													<span className="flex flex-col items-start gap-1">
														{item.needsReview
															? item.reviewReasons.map((reason) => (
																	<Badge key={reason} tone="amber">
																		{reason}
																	</Badge>
																))
															: "–"}
													</span>
												</td>
											</tr>
										);
									})}
								</tbody>
							</table>
						</div>
					)}
					{items.length > limit && (
						<div className="mt-3 text-center">
							<Button onClick={() => setLimit((n) => n + STEP)}>
								더 보기 ({(items.length - limit).toLocaleString()}개 남음)
							</Button>
						</div>
					)}
				</>
			)}
		</section>
	);
}
