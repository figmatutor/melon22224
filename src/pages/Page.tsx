import type { CSSProperties } from "react";
import { Banner } from "../components/ui/Banner";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { ChartList, type ChartListItem } from "../components/ui/ChartList";
import { Footer } from "../components/ui/Footer";
import { LoginPanel } from "../components/ui/LoginPanel";
import { Navbar } from "../components/ui/Navbar";
import { Slider } from "../components/ui/Slider";
import { Stepper } from "../components/ui/Stepper";
import { Tab, TabList } from "../components/ui/Tab";
import type { GnbmenuItem } from "../components/ui/Gnbmenu";
import type { NavbarUtilItem } from "../components/ui/Navbar";

/* ------------------------------------------------------------------ */
/* Static page data — mirrors Figma node 50:7707                       */
/* ------------------------------------------------------------------ */

const IMG_BANNER_VERTICAL = "/images/showcase/banner-vertical.png";
const IMG_BANNER_HORIZONTAL = "/images/showcase/banner-horizontal.png";
const IMG_CARD_COMPACT = "/images/showcase/card-compact.png";
const IMG_CARD_DETAILED = "/images/showcase/card-detailed.png";

const NAVBAR_LEADING_UTIL: NavbarUtilItem = { id: "label", label: "Label" };

const NAVBAR_TRAILING_UTILS: NavbarUtilItem[] = [
  { id: "ticket", label: "Label", icon: "ticket" },
  { id: "label-2", label: "Label" },
  { id: "label-3", label: "Label" },
  { id: "label-4", label: "Label" },
];

const GNB_ITEMS: GnbmenuItem[] = [
  { id: "today", label: "투데이" },
  { id: "chart", label: "차트" },
  { id: "latest", label: "최신음악" },
  { id: "genre", label: "장르음악" },
  { id: "themed", label: "테마음악" },
  { id: "djing", label: "DJ" },
  { id: "video", label: "뮤직비디오" },
  { id: "artist", label: "아티스트" },
  { id: "magazine", label: "매거진" },
];

const GNB_TRAILING: GnbmenuItem = { id: "more", label: "더보기" };

// Same compact-card data repeats six times in the Figma frame.
const COMPACT_CARDS = Array.from({ length: 6 }).map((_, i) => ({
  id: `compact-${i + 1}`,
  imageSrc: IMG_CARD_COMPACT,
  imageAlt: "최신 앨범 커버",
  title: "Title",
  subtitle: "Various Artists",
}));

// Same detailed-card data repeats six times in the Figma frame.
const DETAILED_CARDS = Array.from({ length: 6 }).map((_, i) => ({
  id: `detailed-${i + 1}`,
  imageSrc: IMG_CARD_DETAILED,
  imageAlt: "인기 컨텐츠 썸네일",
  title: "안녕",
  subtitle: "한로로",
  meta: "멜론TV",
}));

const CHART_ITEMS: ChartListItem[] = Array.from({ length: 10 }, (_, i) => ({
  rank: i + 1,
  song: "기쁨, 슬픔, 아름다운 마음",
  artist: "AKMU (악뮤)",
  change: i === 0 ? 0 : i % 3 === 0 ? -1 : i % 2 === 0 ? 2 : 0,
}));

/* ------------------------------------------------------------------ */
/* Layout constants                                                    */
/* ------------------------------------------------------------------ */

// Mirrors the Figma container width (1048px) and gutters (20px).
const CONTAINER_WIDTH = "1048px";

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

/**
 * Showcase page — composes the Figma frame at node 50:7707 from the
 * existing design-system primitives. Uses tokens for every visual
 * affordance; no raw hex / px is allowed.
 */
export function Page() {
  const pageStyle: CSSProperties = {
    backgroundColor: "var(--surface-white)",
    color: "var(--text-primary-black)",
    fontFamily: "var(--font-family-sans)",
    minHeight: "100vh",
    width: "100%",
    boxSizing: "border-box",
  };

  const headerWrapStyle: CSSProperties = {
    display: "flex",
    justifyContent: "center",
    width: "100%",
    backgroundColor: "var(--surface-white)",
  };

  const bodyOuterStyle: CSSProperties = {
    display: "flex",
    justifyContent: "center",
    width: "100%",
    backgroundColor: "var(--surface-white)",
  };

  const bodyContainerStyle: CSSProperties = {
    width: CONTAINER_WIDTH,
    paddingLeft: "var(--spacing-lg)",
    paddingRight: "var(--spacing-lg)",
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
  };

  const sectionTitleStyle: CSSProperties = {
    margin: 0,
    color: "var(--text-secondary-dark-grey)",
    fontFamily: "var(--font-family-sans)",
    fontSize: "var(--font-size-15)",
    lineHeight: "var(--spacing-lg)",
    fontWeight: "var(--font-weight-semibold)",
  };

  const sectionMetaStyle: CSSProperties = {
    margin: 0,
    color: "var(--text-grey)",
    fontFamily: "var(--font-family-sans)",
    fontSize: "var(--font-size-12)",
    lineHeight: "var(--spacing-md)",
    fontWeight: "var(--font-weight-regular)",
  };

  const counterTextStyle: CSSProperties = {
    fontFamily: "var(--font-family-sans)",
    fontSize: "var(--font-size-12)",
    lineHeight: "var(--spacing-md)",
    fontWeight: "var(--font-weight-regular)",
    color: "var(--text-primary-black)",
    display: "inline-flex",
    alignItems: "center",
  };

  const counterDimStyle: CSSProperties = {
    color: "var(--text-grey)",
  };

  const dividerStyle: CSSProperties = {
    width: "100%",
    height: "1px",
    backgroundColor: "var(--border-divider)",
    border: "none",
    margin: 0,
  };

  /* ----------------------------- list-top ----------------------------- */
  // 720px (476 + 8 gap + 236) compact-cards + vertical banner column,
  // followed by a 280px login + horizontal banner column.
  const listTopStyle: CSSProperties = {
    display: "flex",
    alignItems: "flex-end",
    columnGap: "var(--spacing-xs)",
    paddingTop: "var(--spacing-xs)",
    paddingBottom: "var(--spacing-xs)",
    width: "100%",
  };

  const cardListLeftStyle: CSSProperties = {
    display: "flex",
    columnGap: "var(--spacing-xs)",
    alignItems: "flex-end",
  };

  const compactColumnStyle: CSSProperties = {
    display: "flex",
    flexDirection: "column",
    rowGap: "var(--spacing-xs)",
    width: "476px",
  };

  const compactGridStyle: CSSProperties = {
    display: "grid",
    gridTemplateColumns: "repeat(3, 156px)",
    gap: "var(--spacing-xxs)",
    width: "476px",
  };

  const sectionTopRowStyle: CSSProperties = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: "var(--spacing-xxs)",
    paddingBottom: "var(--spacing-xxs)",
    width: "100%",
  };

  const tabRowStyle: CSSProperties = {
    display: "flex",
    alignItems: "center",
    columnGap: "var(--spacing-xs)",
  };

  const verticalBannerColStyle: CSSProperties = {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    rowGap: "var(--spacing-xs)",
    width: "236px",
  };

  const verticalBannerTopStyle: CSSProperties = {
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
    paddingTop: "var(--spacing-xs)",
    paddingBottom: "var(--spacing-xs)",
    width: "100%",
  };

  const loginColumnStyle: CSSProperties = {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    rowGap: "var(--spacing-xs)",
    width: "280px",
  };

  /* ---------------------------- list-bottom -------------------------- */
  const listBottomStyle: CSSProperties = {
    display: "flex",
    alignItems: "flex-start",
    columnGap: "var(--spacing-xs)",
    width: "100%",
    paddingTop: "var(--spacing-lg)",
  };

  const detailedColumnStyle: CSSProperties = {
    display: "flex",
    flexDirection: "column",
    rowGap: "var(--spacing-md)",
    alignItems: "flex-start",
    width: "720px",
  };

  const detailedHeaderRowStyle: CSSProperties = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
  };

  const detailedTitleClusterStyle: CSSProperties = {
    display: "flex",
    alignItems: "center",
    columnGap: "var(--spacing-xs)",
  };

  const detailedGridStyle: CSSProperties = {
    display: "grid",
    gridTemplateColumns: "repeat(3, 223px)",
    rowGap: "var(--spacing-md)",
    columnGap: "var(--spacing-md)",
    width: "100%",
  };

  const chartColumnStyle: CSSProperties = {
    display: "flex",
    flexDirection: "column",
    width: "280px",
    paddingTop: "var(--spacing-xs)",
  };

  const chartHeaderRowStyle: CSSProperties = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: "var(--spacing-xxs)",
    paddingBottom: "var(--spacing-xxs)",
    width: "100%",
  };

  const chartTimestampStyle: CSSProperties = {
    margin: 0,
    color: "var(--text-grey)",
    fontFamily: "var(--font-family-sans)",
    fontSize: "var(--font-size-12)",
    lineHeight: "var(--spacing-md)",
    fontWeight: "var(--font-weight-regular)",
  };

  const chartFooterStyle: CSSProperties = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
    paddingTop: "var(--spacing-xs)",
    paddingBottom: "var(--spacing-xs)",
    paddingLeft: "var(--spacing-xs)",
    paddingRight: "var(--spacing-xs)",
    boxSizing: "border-box",
  };

  /* --------------------------- bottom strip -------------------------- */
  const bottomStripStyle: CSSProperties = {
    display: "flex",
    flexDirection: "column",
    rowGap: "var(--spacing-md)",
    paddingTop: "var(--spacing-lg)",
    paddingBottom: "var(--spacing-md)",
    width: "100%",
  };

  const noticeRowStyle: CSSProperties = {
    display: "flex",
    alignItems: "center",
    columnGap: "var(--spacing-xl)",
    width: "100%",
  };

  const noticeTitleStyle: CSSProperties = {
    margin: 0,
    color: "var(--text-secondary-dark-grey)",
    fontFamily: "var(--font-family-sans)",
    fontSize: "var(--font-size-15)",
    lineHeight: "var(--spacing-lg)",
    fontWeight: "var(--font-weight-semibold)",
  };

  const noticeBodyStyle: CSSProperties = {
    margin: 0,
    color: "var(--text-secondary-dark-grey)",
    fontFamily: "var(--font-family-sans)",
    fontSize: "var(--font-size-15)",
    lineHeight: "var(--spacing-lg)",
    fontWeight: "var(--font-weight-regular)",
  };

  return (
    <main style={pageStyle} data-page="showcase" data-figma-node="50:7707">
      {/* -------------------------------------------------------------- */}
      {/* Header                                                          */}
      {/* -------------------------------------------------------------- */}
      <div style={headerWrapStyle}>
        <Navbar
          width={CONTAINER_WIDTH}
          leadingUtilItem={NAVBAR_LEADING_UTIL}
          trailingUtilItems={NAVBAR_TRAILING_UTILS}
          selectedUtilId="ticket"
          searchBarProps={{
            placeholder: "지금 듣고 싶은 음악이 검색해주세요",
          }}
          trendingKeyword={{
            label: "인기 검색어",
            rank: 4,
            keyword: "LE SSERAFIM (르세라핌)",
            trend: { direction: "up", delta: 8 },
          }}
          gnbItems={GNB_ITEMS}
          gnbTrailingItem={GNB_TRAILING}
        />
      </div>

      {/* -------------------------------------------------------------- */}
      {/* Body                                                            */}
      {/* -------------------------------------------------------------- */}
      <div style={bodyOuterStyle}>
        <div style={bodyContainerStyle}>
          {/* ------------------------- list-top ------------------------ */}
          <section style={listTopStyle} aria-label="최신 앨범 및 이벤트">
            <div style={cardListLeftStyle}>
              {/* ------ Compact card grid + tabs ------ */}
              <div style={compactColumnStyle}>
                <div style={sectionTopRowStyle}>
                  <h2 style={sectionTitleStyle}>최신 앨범</h2>
                  <div style={tabRowStyle}>
                    <TabList>
                      <Tab size="sm" selected>
                        Melon
                      </Tab>
                      <Tab size="sm">Hot100</Tab>
                      <Tab size="sm">Pop</Tab>
                    </TabList>
                    <span style={counterTextStyle}>
                      <span>1</span>
                      <span style={counterDimStyle}>/</span>
                      <span style={counterDimStyle}>9</span>
                    </span>
                    <Stepper />
                  </div>
                </div>

                <div style={compactGridStyle} data-part="compact-grid">
                  {COMPACT_CARDS.map((card) => (
                    <Card
                      key={card.id}
                      variant="compact"
                      imageSrc={card.imageSrc}
                      imageAlt={card.imageAlt}
                      title={card.title}
                      subtitle={card.subtitle}
                    />
                  ))}
                </div>
              </div>

              {/* ------ Vertical banner ------ */}
              <div style={verticalBannerColStyle}>
                <div style={verticalBannerTopStyle}>
                  <Slider activeIndex={0} count={5} />
                </div>
                <Banner
                  orientation="vertical"
                  imageSrc={IMG_BANNER_VERTICAL}
                  imageAlt="홍이삭 단독 콘서트 'Sway' 초대 이벤트"
                  eyebrow="Melon Event"
                  title="수정해보면"
                  description="단독 콘서트 ‘Sway’ 초대 이벤트"
                />
              </div>
            </div>

            {/* ------ Login + horizontal banner ------ */}
            <div style={loginColumnStyle}>
              <LoginPanel />
              <Banner
                orientation="horizontal"
                imageSrc={IMG_BANNER_HORIZONTAL}
                imageAlt="베토벤 2026.9.8 - 9.11"
              />
            </div>
          </section>

          {/* ------------------------ list-bottom ---------------------- */}
          <section style={listBottomStyle} aria-label="인기 컨텐츠 및 멜론차트">
            <div style={detailedColumnStyle}>
              <div style={detailedHeaderRowStyle}>
                <div style={detailedTitleClusterStyle}>
                  <h2 style={sectionTitleStyle}>인기 있어요</h2>
                  <p style={sectionMetaStyle}>
                    지금 이슈가 되는 아티스트의 인기 컨텐츠입니다.
                  </p>
                </div>
                <div style={tabRowStyle}>
                  <span style={counterTextStyle}>
                    <span>1</span>
                    <span style={counterDimStyle}>/</span>
                    <span style={counterDimStyle}>2</span>
                  </span>
                  <Stepper />
                </div>
              </div>

              <hr style={dividerStyle} />

              <div style={detailedGridStyle} data-part="detailed-grid">
                {DETAILED_CARDS.map((card) => (
                  <Card
                    key={card.id}
                    variant="detailed"
                    layout="vertical"
                    imageSrc={card.imageSrc}
                    imageAlt={card.imageAlt}
                    title={card.title}
                    subtitle={card.subtitle}
                    meta={card.meta}
                  />
                ))}
              </div>
            </div>

            {/* ------ Chart column ------ */}
            <div style={chartColumnStyle}>
              <div style={chartHeaderRowStyle}>
                <h2 style={sectionTitleStyle}>멜론차트</h2>
                <span style={chartTimestampStyle}>2026.05.02 16:00 기준</span>
              </div>
              <ChartList items={CHART_ITEMS} />
              <div style={chartFooterStyle}>
                <Button size="lg" variant="outline">
                  TOP 100
                </Button>
                <Button size="lg" variant="outline">
                  Pop
                </Button>
              </div>
            </div>
          </section>

          {/* --------------------- bottom notice strip ----------------- */}
          <div style={bottomStripStyle}>
            <hr style={dividerStyle} />
            <div style={noticeRowStyle}>
              <h2 style={noticeTitleStyle}>공지사항</h2>
              <p style={noticeBodyStyle}>
                뮤직웨이브 서비스 대상 확대 안내 (횟수 듣기 이용권)
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* -------------------------------------------------------------- */}
      {/* Footer                                                          */}
      {/* -------------------------------------------------------------- */}
      <div style={headerWrapStyle}>
        <Footer variant="default" style={{ width: CONTAINER_WIDTH }} />
      </div>
    </main>
  );
}
