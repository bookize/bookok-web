// Mock datasets for Book,ok Adult Book Concierge (/recommend)
// Provides realistic Korean adult book recommendations and library holdings,
// limited to the fields bookok-api returns, so every result state works without the backend.

import { REGIONS, SUB_REGIONS } from "@shared/lib/regions";
import type {
  LibraryAvailabilityResponse,
  LibraryItem,
  RecommendationRequest,
  RecommendationResponse,
  RecommendedBookItem,
} from "./types";

const WORK_PRESET: RecommendedBookItem[] = [
  {
    rank: 1,
    isbn: "9791165341909",
    title: "일 잘하는 사람은 단순하게 합니다",
    author: "박소연",
    coverUrl: "https://image.yes24.com/goods/96674941/XL",
    pageCount: 280,
    reason:
      "목차의 「2장. 기획은 머리가 아니라 구조로 하는 것」과 「3장. 협업의 9할은 질문과 요약이다」에서 뻔한 마인드셋을 걷어내고 실무에서 바로 먹히는 의사소통 기준을 다뤄요.",
    reasonType: "llm",
    buyUrl:
      "https://www.yes24.com/Product/Search?domain=BOOK&query=%EC%9D%BC+%EC%9E%98%ED%95%98%EB%8A%94+%EC%82%AC%EB%9E%8C%EC%9D%80+%EB%8B%A8%EC%88%9C%ED%95%98%EA%B2%8C+%ED%95%A9%EB%8B%88%EB%8B%A4",
  },
  {
    rank: 2,
    isbn: "9791191043723",
    title: "거인의 노트",
    author: "김익한",
    coverUrl: "https://image.yes24.com/goods/117761522/XL",
    pageCount: 312,
    reason:
      "목차의 「3장. 생각을 내 것으로 만드는 요약의 힘」에서 단순 메모를 넘어 업무 맥락을 내 자산으로 재구성하는 구체적인 루틴을 제시해요.",
    reasonType: "llm",
    buyUrl:
      "https://www.yes24.com/Product/Search?domain=BOOK&query=%EA%B1%B0%EC%9D%B8%EC%9D%98+%EB%85%B8%ED%8A%B8",
  },
  {
    rank: 3,
    isbn: "9791190030847",
    title: "기브 앤 테이크",
    author: "애덤 그랜트",
    coverUrl: "https://image.yes24.com/goods/11064415/XL",
    pageCount: 344,
    reason:
      "목차의 「4장. 호구가 되지 않고도 성공하는 기버의 전략」은 뻔한 성공담 대신 데이터와 심리 실험으로 관계와 성과의 균형을 짚어줘요.",
    reasonType: "llm",
    buyUrl:
      "https://www.yes24.com/Product/Search?domain=BOOK&query=%EA%B8%B0%EB%B8%8C+%EC%95%A4+%ED%85%8C%EC%9D%B4%ED%81%AC",
  },
];

const BURNOUT_PRESET: RecommendedBookItem[] = [
  {
    rank: 1,
    isbn: "9791191891287",
    title: "메리골드 마음 세탁소",
    author: "윤정은",
    coverUrl: "https://image.yes24.com/goods/117716109/XL",
    pageCount: 272,
    reason:
      "목차의 「1장. 지친 마음이 잠시 쉬어가는 언덕」에서 애써 해결책을 쥐어주려 하지 않고, 지친 하루를 있는 그대로 어루만지는 따뜻한 서사를 만날 수 있어요.",
    reasonType: "llm",
    buyUrl:
      "https://www.yes24.com/Product/Search?domain=BOOK&query=%EB%A9%94%EB%A6%AC%EA%B3%A8%EB%93%9C+%EB%A7%88%EC%9D%8C+%EC%84%B8%ED%83%81%EC%86%8C",
  },
  {
    rank: 2,
    isbn: "9788936477196",
    title: "사물의 뒷모습",
    author: "안규철",
    coverUrl: "https://image.yes24.com/goods/97782908/XL",
    pageCount: 248,
    reason:
      "목차의 「2부. 멈춰 선 자리에서 보이는 것들」에서 성과와 속도에 매몰된 시선을 부드럽게 늦추며 마음이 숨 쉴 틈을 열어줘요.",
    reasonType: "llm",
    buyUrl:
      "https://www.yes24.com/Product/Search?domain=BOOK&query=%EC%82%AC%EB%AC%BC%EC%9D%98+%EB%92%B7%EB%AA%A8%EC%8A%B5",
  },
  {
    rank: 3,
    isbn: "9791168340770",
    title: "아주 희미한 빛으로도",
    author: "최은영",
    coverUrl: "https://image.yes24.com/goods/120987616/XL",
    pageCount: 304,
    reason:
      "목차의 「3편. 몫」과 「5편. 아주 희미한 빛으로도」는 무리하게 힘을 내라고 채근하지 않으면서도 조용히 곁을 지켜주는 위로를 건네줘요.",
    reasonType: "llm",
    buyUrl:
      "https://www.yes24.com/Product/Search?domain=BOOK&query=%EC%95%84%EC%A3%BC+%ED%9D%AC%EB%AF%B8%ED%95%9C+%EB%B9%9B%EC%9C%BC%EB%A1%9C%EB%8F%84",
  },
];

const LIGHT_FOCUS_PRESET: RecommendedBookItem[] = [
  {
    rank: 1,
    isbn: "9788954682152",
    title: "작별하지 않는다",
    author: "한강",
    coverUrl: "https://image.yes24.com/goods/103495056/XL",
    pageCount: 328,
    reason:
      "목차의 「1장. 눈이 내린다」부터 여백이 많은 문체로 구성되어, 집중력이 흩어진 날에도 한 장면씩 따라가며 자연스럽게 몰입할 수 있어요.",
    reasonType: "llm",
    buyUrl:
      "https://www.yes24.com/Product/Search?domain=BOOK&query=%EC%9E%91%EB%B3%84%ED%95%98%EC%A7%80+%EC%95%8A%EB%8A%94%EB%8B%A4",
  },
  {
    rank: 2,
    isbn: "9791191056556",
    title: "불편한 편의점",
    author: "김호연",
    coverUrl: "https://image.yes24.com/goods/99308021/XL",
    pageCount: 268,
    reason:
      "목차의 「2장. 제육볶음과 참참참」처럼 짧은 에피소드가 독립적으로 이어져 출퇴근길이나 잠들기 전 가볍게 완독하기 좋아요.",
    reasonType: "llm",
    buyUrl:
      "https://www.yes24.com/Product/Search?domain=BOOK&query=%EB%B6%88%ED%8E%B8%ED%95%9C+%ED%8E%B8%EC%9D%98%EC%A0%90",
  },
  {
    rank: 3,
    isbn: "9791198517425",
    title: "도둑맞은 집중력",
    author: "요한 하리",
    coverUrl: "https://image.yes24.com/goods/118579613/XL",
    pageCount: 464,
    reason:
      "목차의 「1장. 너무 빠른 속도, 너무 많은 전환」에서 숏폼과 멀티태스킹이 뇌의 집중력을 어떻게 빼앗는지 흥미진진한 르포로 풀어내요.",
    reasonType: "llm",
    buyUrl:
      "https://www.yes24.com/Product/Search?domain=BOOK&query=%EB%8F%84%EB%91%91%EB%A7%9E%EC%9D%80+%EC%A7%91%EC%A4%91%EB%A0%A5",
  },
];

const PARENTING_TOGETHER_PRESET: RecommendedBookItem[] = [
  {
    rank: 1,
    isbn: "9788936434120",
    title: "아몬드",
    author: "손원평",
    coverUrl: "https://image.yes24.com/goods/37300128/XL",
    pageCount: 264,
    reason:
      "목차의 「1부. 감정을 모르는 소년」부터 짧은 챕터로 전개되어 아이와 한 챕터씩 읽고 '너라면 어땠을까?' 대화를 나누기 좋아요.",
    reasonType: "llm",
    buyUrl:
      "https://www.yes24.com/Product/Search?domain=BOOK&query=%EC%95%84%EB%AA%AC%EB%93%9C",
  },
  {
    rank: 2,
    isbn: "9788949123172",
    title: "긴긴밤",
    author: "루리",
    coverUrl: "https://image.yes24.com/goods/97082756/XL",
    pageCount: 144,
    reason:
      "목차의 「마지막 남은 흰바위코뿔소」에서 서로 다른 존재가 연대하며 바다로 나아가는 여정을 144쪽의 부담 없는 분량으로 담아냈어요.",
    reasonType: "llm",
    buyUrl:
      "https://www.yes24.com/Product/Search?domain=BOOK&query=%EA%B8%B4%EA%B8%B4%EB%B0%A4",
  },
  {
    rank: 3,
    isbn: "9791188331796",
    title: "어린이라는 세계",
    author: "김소영",
    coverUrl: "https://image.yes24.com/goods/95410680/XL",
    pageCount: 256,
    reason:
      "목차의 「2장. 어린이는 왜 같은 책을 또 읽을까」에서 부모가 아이의 독서 취향을 이해하고 함께 책을 고르는 다정한 기준을 알려줘요.",
    reasonType: "llm",
    buyUrl:
      "https://www.yes24.com/Product/Search?domain=BOOK&query=%EC%96%B4%EB%A6%B0%EC%9D%B4%EB%9D%BC%EB%8A%94+%EC%84%B8%EA%B3%84",
  },
];

function cloneBooks(books: RecommendedBookItem[]): RecommendedBookItem[] {
  return books.map((b) => ({ ...b }));
}

export function getMockRecommendations(
  req: RecommendationRequest,
  requestId = `mock_${Date.now()}`
): RecommendationResponse {
  const c = req.concern;

  let selected = WORK_PRESET;

  if (/번아웃|위로|지쳐|지친|힘들|휴식|우울/.test(c)) {
    selected = BURNOUT_PRESET;
  } else if (/집중|가볍|짧은|출퇴근|몰입|소설/.test(c)) {
    selected = LIGHT_FOCUS_PRESET;
  } else if (/아이|아들|딸|자녀|육아|함께/.test(c)) {
    selected = PARENTING_TOGETHER_PRESET;
  }

  return {
    requestId,
    concernApplied: true,
    recommendations: cloneBooks(selected),
  };
}

export function getMockScenarioResponse(
  scenario: "ready" | "degraded" | "empty",
  concern = "일잘러가 되고 싶은데 뻔한 자기계발서는 싫어요"
): RecommendationResponse {
  if (scenario === "empty") {
    return {
      requestId: "mock_empty",
      concernApplied: true,
      recommendations: [],
      relaxSuggestions: [
        { label: "원하는 분량을 '상관없음'으로 넓혀보기", patch: { pageRange: "any" } },
        { label: "선호 카테고리를 '자기계발 · 인문'으로 넓혀보기", patch: { categories: ["self_dev", "humanities"] } },
      ],
    };
  }

  if (scenario === "degraded") {
    const templateBooks = cloneBooks(WORK_PRESET).map((book) => ({
      ...book,
      reasonType: "template" as const,
      reason: `도서 소개 요약: 선택하신 연령대와 분야의 최근 인기 대출 도서를 안내해 드려요.`,
    }));

    return {
      requestId: "mock_degraded",
      concernApplied: false,
      recommendations: templateBooks,
      relaxSuggestions: [
        { label: "고민 반영 다시 시도하기", patch: {} },
      ],
    };
  }

  return getMockRecommendations(
    {
      ageGroup: "30s",
      pageRange: "201-350",
      categories: ["humanities", "self_dev"],
      concern,
    },
    "mock_ready"
  );
}

const GANGNAM_MOCK_LIBRARIES: Omit<LibraryItem, "hasBook" | "loanAvailable">[] = [
  {
    libCode: "111030",
    libName: "강남구립논현도서관",
    address: "서울특별시 강남구 학동로43길 17",
    homepage: "https://library.gangnam.go.kr/nhlib",
    tel: "02-3443-7650",
    operatingTime: "09:00 ~ 22:00 (주말 09:00 ~ 17:00)",
    closed: "매주 화요일, 법정공휴일",
    fallbackCoords: { lat: 37.5159, lng: 127.0372 },
  },
  {
    libCode: "111026",
    libName: "강남구립역삼도서관",
    address: "서울특별시 강남구 역삼로7길 16",
    homepage: "https://library.gangnam.go.kr/yslib",
    tel: "02-508-1139",
    operatingTime: "09:00 ~ 18:00",
    closed: "매주 화요일, 법정공휴일",
    fallbackCoords: { lat: 37.4954, lng: 127.0334 },
  },
  {
    libCode: "111033",
    libName: "강남구립도곡정보문화도서관",
    address: "서울특별시 강남구 도곡로18길 57",
    homepage: "https://library.gangnam.go.kr/dglib",
    tel: "02-2176-0780",
    operatingTime: "09:00 ~ 22:00",
    closed: "매월 둘째·넷째 월요일",
    fallbackCoords: { lat: 37.4906, lng: 127.0398 },
  },
  {
    libCode: "111029",
    libName: "강남구립대치도서관",
    address: "서울특별시 강남구 삼성로 212",
    homepage: "https://library.gangnam.go.kr/dclib",
    tel: "02-565-6666",
    operatingTime: "09:00 ~ 18:00",
    closed: "매주 화요일",
    fallbackCoords: { lat: 37.4987, lng: 127.0626 },
  },
  {
    libCode: "111003",
    libName: "서울특별시교육청 개포도서관",
    address: "서울특별시 강남구 선릉로4길 30",
    homepage: "https://gplib.sen.go.kr",
    tel: "02-3460-8200",
    operatingTime: "09:00 ~ 20:00",
    closed: "매월 둘째·넷째 수요일",
    fallbackCoords: { lat: 37.4841, lng: 127.0619 },
  },
];

function getYesterdayDateString(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

function findRegionLabel(regionCode: string): string {
  for (const sido of REGIONS) {
    const subs = SUB_REGIONS[sido.code] || [];
    const hit = subs.find((s) => s.code === regionCode);
    if (hit) {
      const shortSido = sido.name
        .replace("특별시", "")
        .replace("광역시", "")
        .replace("특별자치시", "")
        .replace("특별자치도", "")
        .replace("도", "");
      return `${shortSido} ${hit.name}`;
    }
  }
  return "서울 강남구";
}

export function getMockLibraries(
  isbn: string,
  regionCode = "11230"
): LibraryAvailabilityResponse {
  const baseDate = getYesterdayDateString();
  const isGangnam = !regionCode || regionCode === "11230";

  if (isGangnam) {
    const seed = isbn.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    const libraries: LibraryItem[] = GANGNAM_MOCK_LIBRARIES.map((lib, idx) => {
      const mod = (seed + idx) % 4;
      if (mod === 0 || mod === 1) {
        return { ...lib, hasBook: true, loanAvailable: true };
      }
      if (mod === 2) {
        return { ...lib, hasBook: true, loanAvailable: false };
      }
      // BE lists holding libraries only; null loan status maps to `unavailable`.
      return { ...lib, hasBook: true, loanAvailable: false, unavailable: true };
    });

    return {
      status: "ok",
      baseDate,
      libraries,
    };
  }

  const label = findRegionLabel(regionCode);
  const subName = label.split(" ").pop() || label;
  const regionLibraries: LibraryItem[] = [
    {
      libCode: `${regionCode}01`,
      libName: `${subName} 중앙도서관`,
      address: `${label} 중앙로 100`,
      homepage: `https://search.naver.com/search.naver?query=${encodeURIComponent(
        `${subName} 중앙도서관`
      )}`,
      operatingTime: "09:00 ~ 21:00",
      closed: "매주 월요일",
      hasBook: true,
      loanAvailable: true,
      fallbackCoords: { lat: 37.5665, lng: 126.978 },
    },
    {
      libCode: `${regionCode}02`,
      libName: `${subName} 구립정보도서관`,
      address: `${label} 문화길 24`,
      homepage: `https://search.naver.com/search.naver?query=${encodeURIComponent(
        `${subName} 정보도서관`
      )}`,
      operatingTime: "09:00 ~ 18:00",
      closed: "매주 화요일",
      hasBook: true,
      loanAvailable: false,
      fallbackCoords: { lat: 37.561, lng: 126.985 },
    },
    {
      libCode: `${regionCode}03`,
      libName: `${subName} 어린이·청소년도서관`,
      address: `${label} 도서관길 12`,
      homepage: `https://search.naver.com/search.naver?query=${encodeURIComponent(
        `${subName} 도서관`
      )}`,
      operatingTime: "09:00 ~ 18:00",
      closed: "법정공휴일",
      hasBook: true,
      loanAvailable: false,
      fallbackCoords: { lat: 37.571, lng: 126.972 },
    },
  ];

  return {
    status: "ok",
    baseDate,
    libraries: regionLibraries,
  };
}
