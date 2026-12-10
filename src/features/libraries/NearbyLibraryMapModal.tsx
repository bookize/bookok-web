"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ChevronDown,
  Clock,
  ExternalLink,
  MapPin,
  Navigation,
  Phone,
  X,
} from "lucide-react";
import { REGIONS, SUB_REGIONS } from "@shared/lib/regions";
import type { RecommendedBookItem, RegionSelection } from "@shared/api/types";
import {
  useNearbyLibraries,
  type EnrichedLibraryItem,
  type LibraryLoanBadgeState,
} from "./useNearbyLibraries";

interface NearbyLibraryMapModalProps {
  open: boolean;
  book: RecommendedBookItem | null;
  region: RegionSelection | null;
  onChangeRegion: (next: RegionSelection) => void;
  onClose: () => void;
  onOutboundClick?: (
    target: "library_homepage" | "library_directions",
    libName: string
  ) => void;
}

const BADGE_META: Record<
  LibraryLoanBadgeState,
  { label: string; badgeClass: string; dotClass: string }
> = {
  available: {
    label: "대출 가능",
    badgeClass: "bg-[#D1FAE5] text-[#059669] border border-[#059669]/20",
    dotClass: "bg-[#059669]",
  },
  unavailable: {
    label: "대출 중",
    badgeClass: "bg-[#FFEDD5] text-[#EA580C] border border-[#EA580C]/20",
    dotClass: "bg-[#EA580C]",
  },
  none: {
    label: "미소장",
    badgeClass: "bg-[#F3F4F6] text-[#6B7280] border border-gray-200",
    dotClass: "bg-[#9CA3AF]",
  },
  unknown: {
    label: "확인 불가 · 홈페이지 확인",
    badgeClass: "bg-amber-50 text-amber-700 border border-amber-200",
    dotClass: "bg-amber-500",
  },
};

export default function NearbyLibraryMapModal({
  open,
  book,
  region,
  onChangeRegion,
  onClose,
  onOutboundClick,
}: NearbyLibraryMapModalProps) {
  const [onlyOwned, setOnlyOwned] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [draftSido, setDraftSido] = useState("11");
  // 지역을 고르면 시·도도 같이 바뀌므로, 지역이 있으면 그 시·도를 따른다.
  const currentSido = region?.regionCode ?? draftSido;

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const { status, baseDate, libraries, loading, reload } = useNearbyLibraries(
    open && book ? book.isbn : null,
    region
  );

  const visibleLibraries = useMemo(() => {
    if (!onlyOwned) return libraries;
    return libraries.filter((l) => l.loanBadgeState !== "none");
  }, [libraries, onlyOwned]);

  const handleSelectSido = (code: string) => {
    setDraftSido(code);
    const firstSub = SUB_REGIONS[code]?.[0];
    const sido = REGIONS.find((r) => r.code === code);
    if (!firstSub || !sido) return;
    const shortSido = sido.name
      .replace("특별시", "")
      .replace("광역시", "")
      .replace("특별자치시", "")
      .replace("특별자치도", "")
      .replace("도", "");
    onChangeRegion({
      regionCode: code,
      subRegionCode: firstSub.code,
      label: `${shortSido} ${firstSub.name}`.trim(),
    });
  };

  const handleSelectSubRegion = (subCode: string) => {
    const sido = REGIONS.find((r) => r.code === currentSido);
    const sub = SUB_REGIONS[currentSido]?.find((s) => s.code === subCode);
    if (!sido || !sub) return;
    const shortSido = sido.name
      .replace("특별시", "")
      .replace("광역시", "")
      .replace("특별자치시", "")
      .replace("특별자치도", "")
      .replace("도", "");
    onChangeRegion({
      regionCode: currentSido,
      subRegionCode: sub.code,
      label: `${shortSido} ${sub.name}`.trim(),
    });
  };

  if (!open || !book) return null;

  const subList = SUB_REGIONS[currentSido] || [];

  const getDirectionsUrl = (lib: EnrichedLibraryItem) => {
    if (lib.coords) {
      return `https://map.kakao.com/link/to/${encodeURIComponent(lib.libName)},${lib.coords.lat},${lib.coords.lng}`;
    }
    return `https://map.kakao.com/link/search/${encodeURIComponent(lib.libName)}`;
  };

  return (
    <div className="fixed inset-0 z-100 flex items-end lg:items-center justify-center lg:p-6">
      <div
        className="absolute inset-0 bg-black/55 backdrop-blur-[2px] animate-in fade-in duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${book.title} 주변 도서관 확인`}
        className="relative w-full h-[92dvh] lg:h-[690px] lg:max-w-xl bg-white rounded-t-[32px] lg:rounded-[32px] border border-gray-100 shadow-2xl overflow-hidden flex flex-col animate-in slide-in-from-bottom lg:zoom-in-95 duration-200"
      >
        {/* Mobile Header & Drag Handle */}
        <div className="lg:hidden px-5 pt-2.5 pb-3 border-b border-gray-100 shrink-0 space-y-2.5">
          <div className="mx-auto h-1 w-10 rounded-full bg-gray-200" aria-hidden="true" />
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[11px] font-bold text-[#2E5A44]">내 주변 도서관</p>
              <h2 className="text-[15px] font-bold text-[#1A1A1A] truncate">
                {book.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="닫기"
              className="w-9 h-9 rounded-full bg-[#F9FAFB] text-[#6B7280] flex items-center justify-center shrink-0 cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Right / Bottom: Controls & Scrollable List */}
        <div className="flex-1 flex flex-col min-h-0 bg-white">
          {/* Desktop Book Header */}
          <div className="hidden lg:flex items-center justify-between gap-3 px-6 py-4 border-b border-gray-100 shrink-0">
            <div className="min-w-0">
              <span className="inline-block px-2 py-0.5 rounded bg-[#ECFDF5] text-[#2E5A44] text-[10px] font-bold mb-1">
                소장·대출 확인
              </span>
              <h2 className="text-[16px] font-bold text-[#1A1A1A] truncate">
                {book.title}
              </h2>
              <p className="text-[12px] text-[#6B7280] truncate">{book.author}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="닫기"
              className="w-9 h-9 rounded-full bg-[#F9FAFB] hover:bg-gray-100 text-[#6B7280] flex items-center justify-center shrink-0 cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>

          {/* Segment Tabs + Location Bar */}
          <div className="px-4 sm:px-6 pt-3 pb-3 border-b border-gray-100 space-y-3 shrink-0 bg-[#FDFDFD]">
            {/* Region Selector Bar */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative flex-1 min-w-[100px]">
                <select
                  aria-label="시·도"
                  value={currentSido}
                  onChange={(e) => handleSelectSido(e.target.value)}
                  className="w-full min-h-[36px] appearance-none rounded-xl border border-[#E5E7EB] bg-white px-2.5 pr-7 text-[12px] font-medium text-[#1A1A1A] cursor-pointer"
                >
                  {REGIONS.map((r) => (
                    <option key={r.code} value={r.code}>
                      {r.name}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={13}
                  className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[#6B7280]"
                />
              </div>

              <div className="relative flex-1 min-w-[100px]">
                <select
                  aria-label="시·군·구"
                  value={region?.subRegionCode ?? ""}
                  onChange={(e) => handleSelectSubRegion(e.target.value)}
                  className="w-full min-h-[36px] appearance-none rounded-xl border border-[#E5E7EB] bg-white px-2.5 pr-7 text-[12px] font-medium text-[#1A1A1A] cursor-pointer"
                >
                  <option value="">시·군·구 선택</option>
                  {subList.map((sr) => (
                    <option key={sr.code} value={sr.code}>
                      {sr.name}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={13}
                  className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[#6B7280]"
                />
              </div>
            </div>

            {/* Filter & Reference Timestamp Row */}
            {region && (
              <div className="flex items-center justify-between gap-2 text-[11px]">
                <span className="text-[#6B7280]">
                  {baseDate ? `${baseDate} (어제 기준) · 실제와 다를 수 있음` : "도서관 시스템 기준"}
                </span>
                <label className="inline-flex items-center gap-1.5 font-semibold text-[#2E5A44] cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={onlyOwned}
                    onChange={(e) => setOnlyOwned(e.target.checked)}
                    className="accent-[#16A34A] rounded cursor-pointer"
                  />
                  <span>소장 도서관만 보기</span>
                </label>
              </div>
            )}
          </div>

          {/* Scrollable List Body */}
          <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 pb-[calc(1rem+env(safe-area-inset-bottom,0px))] space-y-3">
            {!region ? (
                <div className="rounded-2xl border border-dashed border-gray-200 bg-[#F9FAFB] p-6 text-center space-y-3">
                  <MapPin size={24} className="mx-auto text-[#2E5A44]" />
                  <div className="space-y-1">
                    <p className="text-[14px] font-bold text-[#1A1A1A]">
                      내 주변 도서관 확인을 위해 동네를 선택해 주세요
                    </p>
                    <p className="text-[12px] text-[#6B7280] leading-relaxed">
                      입력한 동네 정보는 기기나 서버에 저장되지 않고 이번 추천 화면에서만 사용돼요.
                    </p>
                  </div>
                  <div className="flex justify-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setDraftSido("11");
                        onChangeRegion({
                          regionCode: "11",
                          subRegionCode: "11230",
                          label: "서울 강남구",
                        });
                      }}
                      className="min-h-[40px] px-4 rounded-xl border border-gray-200 bg-white text-[13px] font-bold text-[#1A1A1A] cursor-pointer"
                    >
                      서울 강남구로 보기
                    </button>
                  </div>
                </div>
              ) : loading ? (
                <div className="space-y-2.5">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="h-24 rounded-2xl bg-[#F9FAFB] border border-gray-100 animate-pulse"
                    />
                  ))}
                </div>
              ) : status === "unavailable" ? (
                <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 text-center space-y-2.5">
                  <p className="text-[14px] font-bold text-amber-900">
                    도서관 소장 정보를 일시적으로 확인할 수 없어요
                  </p>
                  <p className="text-[12px] text-amber-800/90 leading-relaxed">
                    도서관정보나루 응답이 지연되고 있습니다. 잠시 후 다시 시도하거나 각 도서관 홈페이지에서 직접 확인해 주세요.
                  </p>
                  <button
                    type="button"
                    onClick={() => void reload()}
                    className="min-h-[38px] px-4 rounded-xl bg-white border border-amber-300 text-[12px] font-bold text-amber-900 cursor-pointer"
                  >
                    다시 조회하기
                  </button>
                </div>
              ) : status === "none" || visibleLibraries.length === 0 ? (
                <div className="rounded-2xl border border-gray-100 bg-[#F9FAFB] p-6 text-center space-y-2">
                  <p className="text-[14px] font-bold text-[#1A1A1A]">
                    {onlyOwned
                      ? "이 지역 공공도서관 중 소장 중인 곳이 없어요"
                      : "조회된 공공도서관이 없어요"}
                  </p>
                  <p className="text-[12px] text-[#6B7280]">
                    {onlyOwned
                      ? "소장 도서관 필터를 해제해 보세요."
                      : "다른 시·군·구를 선택해 보세요."}
                  </p>
                </div>
              ) : (
                <ul className="space-y-2.5">
                  {visibleLibraries.map((lib) => {
                    const key = lib.libCode || lib.libName;
                    const isSelected = selectedId === key;
                    const meta = BADGE_META[lib.loanBadgeState];

                    return (
                      <li key={key}>
                        <div
                          onClick={() => setSelectedId(key)}
                          className={`rounded-2xl border p-3.5 transition-all cursor-pointer space-y-2.5 ${
                            isSelected
                              ? "border-[#16A34A] bg-[#ECFDF5]/40 shadow-sm"
                              : "border-gray-100 bg-white hover:border-gray-200"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5">
                                <h3 className="text-[14px] font-bold text-[#1A1A1A] truncate">
                                  {lib.libName}
                                </h3>
                              </div>
                              <p className="text-[12px] text-[#6B7280] mt-0.5 line-clamp-1">
                                {lib.address}
                              </p>
                            </div>

                            <span
                              className={`shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold ${meta.badgeClass}`}
                            >
                              <span className={`w-1.5 h-1.5 rounded-full ${meta.dotClass}`} />
                              {meta.label}
                            </span>
                          </div>

                          {(lib.operatingTime || lib.tel) && (
                            <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-[#6B7280]">
                              {lib.operatingTime && (
                                <span className="inline-flex items-center gap-1">
                                  <Clock size={11} />
                                  {lib.operatingTime}
                                </span>
                              )}
                              {lib.tel && (
                                <span className="inline-flex items-center gap-1">
                                  <Phone size={11} />
                                  {lib.tel}
                                </span>
                              )}
                            </div>
                          )}

                          <div className="flex gap-2 pt-0.5">
                            {lib.safeHomepageUrl && (
                              <a
                                href={lib.safeHomepageUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onOutboundClick?.("library_homepage", lib.libName);
                                }}
                                className="flex-1 min-h-[34px] px-3 rounded-xl border border-gray-200 bg-white hover:bg-[#F9FAFB] text-[12px] font-bold text-[#1A1A1A] inline-flex items-center justify-center gap-1 no-underline"
                              >
                                <span>홈페이지</span>
                                <ExternalLink size={11} />
                              </a>
                            )}
                            <a
                              href={getDirectionsUrl(lib)}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => {
                                e.stopPropagation();
                                onOutboundClick?.("library_directions", lib.libName);
                              }}
                              className="flex-1 min-h-[34px] px-3 rounded-xl bg-[#ECFDF5] hover:bg-[#DCFCE7] text-[12px] font-bold text-[#2E5A44] inline-flex items-center justify-center gap-1 no-underline"
                            >
                              <Navigation size={11} />
                              <span>길찾기</span>
                            </a>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )
            }
          </div>
        </div>
      </div>
    </div>
  );
}
