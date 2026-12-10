"use client";

import { useState, type ReactNode } from "react";
import { BookOpen, ExternalLink, MapPin, Sparkles } from "lucide-react";
import type { RecommendedBookItem } from "@shared/api/types";

interface BookRecommendationCardProps {
  book: RecommendedBookItem;
  feedbackSlot?: ReactNode;
  onOpenLibraryMap: (book: RecommendedBookItem) => void;
  onOutboundClick?: (target: "yes24_addon") => void;
}

/**
 * Highlights quoted TOC chapter fragments like 「2장. ...」 inside AI reason text.
 */
function renderHighlightedReason(reason: string) {
  const parts = reason.split(/(「[^」]+」)/g);
  // Index keys are safe: split parts never reorder, and the same text can repeat.
  return parts.map((part, idx) => {
    if (part.startsWith("「") && part.endsWith("」")) {
      return (
        // biome-ignore lint/suspicious/noArrayIndexKey: parts never reorder.
        <span key={idx} className="font-bold text-[#2E5A44]">
          {part}
        </span>
      );
    }
    // biome-ignore lint/suspicious/noArrayIndexKey: parts never reorder.
    return <span key={idx}>{part}</span>;
  });
}

function CoverThumbnail({
  src,
  alt,
  sizeClass,
}: {
  src: string;
  alt: string;
  sizeClass: string;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`group/cover relative overflow-hidden rounded-xl bg-gradient-to-br from-[#F3F4F6] to-[#E5E7EB] border border-gray-100 shadow-sm shrink-0 ${sizeClass}`}
    >
      {!failed && src ? (
        // External cover URLs from the API; next/image would reject hosts outside remotePatterns.
        // biome-ignore lint/performance/noImgElement: see above.
        <img
          src={src}
          alt={alt}
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover/cover:scale-[1.03]"
          loading="lazy"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center p-3 text-center bg-gradient-to-br from-[#2E5A44]/10 via-[#ECFDF5] to-[#F9FAFB]">
          <BookOpen size={20} className="text-[#2E5A44]/60 mb-1.5" />
          <span className="text-[11px] font-bold text-[#2E5A44] line-clamp-3 leading-snug">
            {alt}
          </span>
        </div>
      )}
    </div>
  );
}

export default function BookRecommendationCard({
  book,
  feedbackSlot,
  onOpenLibraryMap,
  onOutboundClick,
}: BookRecommendationCardProps) {
  return (
    <article className="bg-white rounded-[28px] lg:rounded-[32px] border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] p-4 sm:p-5 lg:p-6 flex flex-col justify-between gap-4 hover:-translate-y-0.5 hover:shadow-md transition-all duration-300">
      <div className="space-y-4">
        {/* Top Book Meta: Mobile horizontal vs Desktop centered */}
        <div className="flex flex-row lg:flex-col items-start lg:items-center gap-3.5 lg:gap-3">
          <CoverThumbnail
            src={book.coverUrl}
            alt={book.title}
            sizeClass="w-[92px] h-[128px] lg:w-[144px] lg:h-[202px]"
          />

          <div className="min-w-0 flex-1 lg:w-full flex flex-col items-start lg:items-center lg:text-center gap-1.5">
            <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-[#111827] text-white text-[11px] font-bold">
              #{book.rank}
            </span>

            <h3 className="text-[16px] lg:text-[17px] font-bold text-[#1A1A1A] leading-snug line-clamp-2 tracking-[-0.02em]">
              {book.title}
            </h3>

            <p className="text-[12px] text-[#6B7280] truncate w-full">
              {book.author}
            </p>

            {typeof book.pageCount === "number" && (
              <p className="text-[12px] text-[#6B7280] font-medium">{book.pageCount}쪽</p>
            )}
          </div>
        </div>

        {/* AI Recommendation Reason Box */}
        <div
          className={`rounded-2xl p-3.5 space-y-1.5 border ${
            book.reasonType === "template"
              ? "bg-amber-50/50 border-amber-200/70"
              : "bg-emerald-50/50 border-emerald-100"
          }`}
        >
          <div className="flex items-center gap-1.5">
            <Sparkles
              size={12}
              className={
                book.reasonType === "template" ? "text-amber-600" : "text-[#2E5A44]"
              }
            />
            <span
              className={`text-[11px] font-bold ${
                book.reasonType === "template" ? "text-amber-800" : "text-[#2E5A44]"
              }`}
            >
              {book.reasonType === "template"
                ? "도서 소개 기반 요약 안내"
                : "AI가 생성한 추천 이유"}
            </span>
          </div>

          <p className="text-[13px] text-[#374151] leading-relaxed">
            {renderHighlightedReason(book.reason)}
          </p>
        </div>
      </div>

      {/* Bottom Feedback + Actions */}
      <div className="space-y-3 pt-1">
        {feedbackSlot}

        <div className="space-y-2 pt-1">
          <button
            type="button"
            onClick={() => onOpenLibraryMap(book)}
            className="w-full min-h-[46px] px-4 rounded-2xl border border-[#E5E7EB] bg-white hover:bg-[#F9FAFB] hover:border-gray-300 text-[#1A1A1A] font-bold text-[14px] flex items-center justify-center gap-1.5 transition-all active:scale-[0.99] cursor-pointer"
          >
            <MapPin size={16} className="text-[#2E5A44]" />
            <span>내 주변 도서관 확인</span>
          </button>

          <a
            href={book.buyUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => onOutboundClick?.("yes24_addon")}
            className="w-full min-h-[46px] px-4 rounded-2xl bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-[14px] flex items-center justify-center gap-1.5 shadow-sm shadow-[#16A34A]/20 transition-all active:scale-[0.99] no-underline"
          >
            <span>YES24에서 자세히 보기</span>
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </article>
  );
}
