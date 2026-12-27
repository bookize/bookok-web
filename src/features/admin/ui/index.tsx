"use client";

import { ChevronLeft, ChevronRight, Loader2, X } from "lucide-react";
import {
	type ButtonHTMLAttributes,
	type ReactNode,
	useEffect,
	useId,
	useRef,
} from "react";
import { PAGE_SIZE } from "../api/client";
import type { AdminApiError } from "../api/errors";

const BUTTON = {
	primary: "bg-[#2E5A44] text-white hover:bg-[#244736]",
	secondary: "border border-gray-200 bg-white text-gray-800 hover:bg-gray-50",
	danger: "border border-red-200 bg-white text-red-700 hover:bg-red-50",
};

export function Button({
	variant = "secondary",
	className = "",
	...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
	variant?: keyof typeof BUTTON;
}) {
	return (
		<button
			type="button"
			{...props}
			className={`inline-flex min-h-9 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-3 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${BUTTON[variant]} ${className}`}
		/>
	);
}

const BADGE = {
	gray: "bg-gray-100 text-gray-700",
	green: "bg-emerald-50 text-emerald-800",
	amber: "bg-amber-100 text-amber-900",
	red: "bg-red-50 text-red-700",
	blue: "bg-blue-50 text-blue-800",
};

export function Badge({
	tone = "gray",
	children,
}: {
	tone?: keyof typeof BADGE;
	children: ReactNode;
}) {
	return (
		<span
			className={`inline-flex items-center whitespace-nowrap rounded-md px-2 py-0.5 text-xs font-semibold ${BADGE[tone]}`}
		>
			{children}
		</span>
	);
}

export function PageHeader({
	title,
	description,
	children,
}: {
	title: string;
	description?: string;
	children?: ReactNode;
}) {
	return (
		<div className="mb-5 flex flex-wrap items-end justify-between gap-3">
			<div>
				<h1 className="text-xl font-bold text-gray-900">{title}</h1>
				{description && (
					<p className="mt-1 text-sm text-gray-600">{description}</p>
				)}
			</div>
			{children}
		</div>
	);
}

export const FIELD =
	"w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400";

export function SelectFilter({
	label,
	value,
	options,
	onChange,
}: {
	label: string;
	value: string;
	options: readonly (readonly [value: string, label: string])[];
	onChange: (value: string) => void;
}) {
	return (
		<label className="flex items-center gap-2 text-sm font-medium text-gray-600">
			<span className="whitespace-nowrap">{label}</span>
			<select
				value={value}
				onChange={(e) => onChange(e.target.value)}
				className="min-h-9 rounded-lg border border-gray-300 bg-white px-2 text-sm text-gray-900"
			>
				{options.map(([v, text]) => (
					<option key={v} value={v}>
						{text}
					</option>
				))}
			</select>
		</label>
	);
}

/** 검색어는 최대 50자(서버 제한). 엔터나 버튼으로 찾는다. */
export function SearchBox({
	label,
	value,
	onSearch,
}: {
	label: string;
	value: string;
	onSearch: (q: string) => void;
}) {
	return (
		<form
			key={value}
			className="flex gap-2"
			onSubmit={(e) => {
				e.preventDefault();
				onSearch(String(new FormData(e.currentTarget).get("q") ?? "").trim());
			}}
		>
			<input
				name="q"
				type="search"
				defaultValue={value}
				maxLength={50}
				aria-label={label}
				placeholder={label}
				className={`${FIELD} min-w-0 sm:w-56`}
			/>
			<Button type="submit">찾기</Button>
		</form>
	);
}

export function Loading({ label = "불러오는 중" }: { label?: string }) {
	return (
		<div
			role="status"
			className="flex items-center justify-center gap-2 py-16 text-sm text-gray-500"
		>
			<Loader2 size={18} className="animate-spin" aria-hidden />
			{label}
		</div>
	);
}

export function Empty({ children }: { children: ReactNode }) {
	return (
		<p className="rounded-xl border border-dashed border-gray-300 bg-white py-14 text-center text-sm text-gray-500">
			{children}
		</p>
	);
}

export function ErrorNotice({
	error,
	onRetry,
}: {
	error: AdminApiError;
	onRetry: () => void;
}) {
	return (
		<div
			role="alert"
			className="rounded-xl border border-red-200 bg-red-50 px-4 py-8 text-center"
		>
			<p className="mb-3 text-sm font-semibold text-red-800">{error.message}</p>
			<Button onClick={onRetry}>다시 시도</Button>
		</div>
	);
}

export function Pager({
	page,
	total,
	onChange,
}: {
	page: number;
	total: number;
	onChange: (page: number) => void;
}) {
	const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
	return (
		<nav
			aria-label="페이지"
			className="mt-4 flex items-center justify-between gap-3 text-sm text-gray-600"
		>
			<span>전체 {total.toLocaleString()}건</span>
			<div className="flex items-center gap-2">
				<Button
					aria-label="이전 페이지"
					disabled={page <= 1}
					onClick={() => onChange(Math.min(page - 1, pages))}
				>
					<ChevronLeft size={16} aria-hidden />
				</Button>
				<span className="tabular-nums">
					{page} / {pages}
				</span>
				<Button
					aria-label="다음 페이지"
					disabled={page >= pages}
					onClick={() => onChange(page + 1)}
				>
					<ChevronRight size={16} aria-hidden />
				</Button>
			</div>
		</nav>
	);
}

/** `pending`(저장 중)이면 닫히지 않는다. 저장 `error`는 창 안에 보여 준다. */
export function Modal({
	title,
	pending,
	error,
	onClose,
	children,
}: {
	title: string;
	pending: boolean;
	error: AdminApiError | null;
	onClose: () => void;
	children: ReactNode;
}) {
	const ref = useRef<HTMLDialogElement>(null);
	const titleId = useId();

	useEffect(() => {
		const dialog = ref.current;
		dialog?.showModal();
		return () => dialog?.close();
	}, []);

	return (
		<dialog
			ref={ref}
			aria-labelledby={titleId}
			onCancel={(e) => {
				e.preventDefault();
				if (!pending) onClose();
			}}
			onClose={() => {
				// Escape를 거듭 누르면 브라우저가 cancel 없이 바로 닫기도 한다
				const dialog = ref.current;
				if (!dialog || dialog.open) return;
				if (pending) dialog.showModal();
				else onClose();
			}}
			className="m-auto max-h-[90dvh] w-[min(36rem,calc(100vw-2rem))] overflow-y-auto rounded-2xl bg-white p-5 text-gray-900 shadow-xl backdrop:bg-black/40 sm:p-6"
		>
			<div className="mb-4 flex items-center justify-between gap-3">
				<h2 id={titleId} className="text-lg font-bold">
					{title}
				</h2>
				<button
					type="button"
					aria-label="닫기"
					disabled={pending}
					onClick={onClose}
					className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 disabled:opacity-50"
				>
					<X size={20} aria-hidden />
				</button>
			</div>
			{children}
			{error && (
				<p
					role="alert"
					className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700"
				>
					{error.message}
				</p>
			)}
		</dialog>
	);
}

export function Field({
	label,
	hint,
	children,
}: {
	label: string;
	hint?: string;
	children: ReactNode;
}) {
	return (
		// biome-ignore lint/a11y/noLabelWithoutControl: 입력 칸은 children으로 들어온다
		<label className="block">
			<span className="mb-1.5 block text-sm font-semibold text-gray-800">
				{label}
			</span>
			{children}
			{hint && <span className="mt-1 block text-xs text-gray-500">{hint}</span>}
		</label>
	);
}
