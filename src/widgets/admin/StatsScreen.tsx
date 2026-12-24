"use client";

import {
	type AdminStats,
	adminApi,
	type StatsPeriod,
} from "@features/admin/api/client";
import { useAdminQuery } from "@features/admin/lib/useAdminQuery";
import { useUrlFilters } from "@features/admin/lib/useUrlFilters";
import {
	ErrorNotice,
	Loading,
	PageHeader,
	SelectFilter,
} from "@features/admin/ui";
import Link from "next/link";
import LiteracyItemsSection from "./LiteracyItemsSection";

const PERIODS: readonly (readonly [StatsPeriod, string])[] = [
	["today", "오늘"],
	["7d", "최근 7일"],
	["30d", "최근 30일"],
	["all", "전체 기간"],
];

type MetricKey = {
	[K in keyof AdminStats]: AdminStats[K] extends { inPeriod: number }
		? K
		: never;
}[keyof AdminStats];

const METRICS: readonly (readonly [MetricKey, string])[] = [
	["members", "전체 회원"],
	["kidsMembers", "키즈 회원 (자녀 등록)"],
	["children", "자녀"],
	["readBooks", "독서 기록"],
	["literacyAssessments", "문해력 진단"],
	["posts", "글"],
	["comments", "댓글"],
	["reports", "신고·문의"],
];

export default function StatsScreen() {
	const { get, set } = useUrlFilters();
	const period = PERIODS.find(([v]) => v === get("period"))?.[0] ?? "7d";
	const { data, error, reload } = useAdminQuery(`stats:${period}`, (signal) =>
		adminApi.stats({ period }, signal),
	);
	const periodLabel = PERIODS.find(([v]) => v === period)?.[1];

	return (
		<>
			<PageHeader title="통계">
				<SelectFilter
					label="기간"
					value={period}
					options={PERIODS}
					onChange={(value) => set({ period: value })}
				/>
			</PageHeader>
			{error ? (
				<ErrorNotice error={error} onRetry={reload} />
			) : !data ? (
				<Loading />
			) : (
				<dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
					{METRICS.map(([key, label]) => (
						<div
							key={key}
							className="rounded-xl border border-gray-200 bg-white p-4"
						>
							<dt className="text-sm text-gray-600">{label}</dt>
							<dd className="mt-1 text-2xl font-bold text-gray-900">
								{data[key].total.toLocaleString()}
							</dd>
							{period !== "all" && (
								<dd className="mt-0.5 text-xs text-gray-600">
									{periodLabel} +{data[key].inPeriod.toLocaleString()}
								</dd>
							)}
							{key === "reports" && data.pendingReports > 0 && (
								<dd className="mt-0.5 text-xs">
									<Link
										href="/admin/reports/?status=pending"
										className="font-semibold text-red-700 underline"
									>
										대기 {data.pendingReports.toLocaleString()}건
									</Link>
								</dd>
							)}
						</div>
					))}
				</dl>
			)}
			<LiteracyItemsSection />
		</>
	);
}
