import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { Logo } from "../Logo";

/* ---------------------------------------------------------------- */
/* Public types                                                      */
/* ---------------------------------------------------------------- */

/**
 * Footer visual variant.
 *
 * | variant | description                                                  |
 * | ------- | ------------------------------------------------------------ |
 * | default | Full melon-style footer: brand row + policy links + company |
 * |         | info + copyright + family sites.                            |
 * | compact | Single row: policy links + copyright. For modal/sub pages.   |
 */
export type FooterVariant = "default" | "compact";

/** A single navigation/policy link rendered inline in a row. */
export interface FooterLink {
  /** Visible label. */
  label: string;
  /** Destination URL. Use `#` for non-functional placeholders. */
  href: string;
  /**
   * When true the link is rendered with bold weight. Used for
   * "이용약관"-style emphasised entries on the melon footer.
   */
  emphasised?: boolean;
  /**
   * When true the link opens in a new tab and gets `rel="noopener"`.
   */
  external?: boolean;
}

/** A "패밀리 사이트"-style entry rendered with a trailing arrow. */
export interface FamilySite {
  label: string;
  href: string;
}

/** A single line of company / business registration information. */
export interface CompanyInfoLine {
  /** Field label, e.g. "대표". */
  label: string;
  /** Field value, e.g. "(주)카카오". */
  value: string;
}

export interface FooterProps
  extends Omit<HTMLAttributes<HTMLElement>, "children"> {
  /**
   * Visual variant. Defaults to `"default"` (the full melon footer).
   */
  variant?: FooterVariant;

  /**
   * Top-row policy / utility links.
   * Defaults to a melon-style set ("이용약관", "개인정보처리방침" emphasised, etc.).
   */
  links?: FooterLink[];

  /**
   * Lines describing the operating company. Rendered as a wrapping list of
   * "label : value" pairs separated by visual dividers.
   */
  companyInfo?: CompanyInfoLine[];

  /**
   * Copyright string. Defaults to the standard melon copyright text.
   */
  copyright?: string;

  /**
   * Optional family-sites list rendered to the right of the copyright row.
   * Hidden when omitted.
   */
  familySites?: FamilySite[];

  /**
   * When true the brand wordmark is hidden.
   * Useful for embedding the footer inside a sub-page layout that already
   * carries the brand mark above.
   */
  hideLogo?: boolean;

  /**
   * Optional content rendered at the very bottom (e.g. legal disclosures,
   * trust seals). Rendered after copyright.
   */
  trailing?: ReactNode;
}

/* ---------------------------------------------------------------- */
/* Defaults                                                          */
/* ---------------------------------------------------------------- */

const DEFAULT_LINKS: FooterLink[] = [
  { label: "이용약관", href: "#" },
  { label: "개인정보처리방침", href: "#", emphasised: true },
  { label: "청소년보호정책", href: "#" },
  { label: "운영정책", href: "#" },
  { label: "고객센터", href: "#" },
  { label: "이용권 환불", href: "#" },
  { label: "공지사항", href: "#" },
];

const DEFAULT_COMPANY_INFO: CompanyInfoLine[] = [
  { label: "대표", value: "(주)카카오엔터테인먼트" },
  { label: "사업자등록번호", value: "120-81-47521" },
  { label: "통신판매업신고", value: "2021-성남분당C-0093" },
  { label: "주소", value: "경기도 성남시 분당구 판교역로 152" },
];

const DEFAULT_COPYRIGHT =
  "Copyright © Kakao Entertainment Corp. All rights reserved.";

const DEFAULT_FAMILY_SITES: FamilySite[] = [
  { label: "Kakao", href: "#" },
  { label: "Daum", href: "#" },
  { label: "Brunch", href: "#" },
];

/* ---------------------------------------------------------------- */
/* Sub-components                                                    */
/* ---------------------------------------------------------------- */

interface LinkRowProps {
  links: FooterLink[];
}

/**
 * Renders a single horizontal row of policy / utility links separated by
 * thin vertical dividers (1px wide, --border-default colour).
 */
function LinkRow({ links }: LinkRowProps) {
  const containerStyle: CSSProperties = {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    gap: "var(--spacing-md)",
    rowGap: "var(--spacing-xs)",
    padding: 0,
    margin: 0,
    listStyle: "none",
  };

  const itemStyle: CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    gap: "var(--spacing-md)",
  };

  const linkBaseStyle: CSSProperties = {
    fontFamily: "var(--text-pretendard-regular-font-family)",
    fontSize: "var(--text-pretendard-regular-font-size)",
    lineHeight: "var(--text-pretendard-regular-line-height)",
    color: "var(--text-secondary-dark-grey)",
    textDecoration: "none",
  };

  const dividerStyle: CSSProperties = {
    display: "inline-block",
    width: "1px",
    height: "var(--font-size-12)",
    background: "var(--border-default)",
  };

  return (
    <ul style={containerStyle} data-footer-row="links">
      {links.map((link, index) => {
        const isLast = index === links.length - 1;
        const linkStyle: CSSProperties = {
          ...linkBaseStyle,
          fontWeight: link.emphasised
            ? "var(--font-weight-bold)"
            : "var(--font-weight-regular)",
          color: link.emphasised
            ? "var(--text-primary-black)"
            : "var(--text-secondary-dark-grey)",
        };
        return (
          <li key={`${link.label}-${index}`} style={itemStyle}>
            <a
              href={link.href}
              style={linkStyle}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
            >
              {link.label}
            </a>
            {!isLast ? <span aria-hidden="true" style={dividerStyle} /> : null}
          </li>
        );
      })}
    </ul>
  );
}

interface CompanyInfoRowProps {
  lines: CompanyInfoLine[];
}

/**
 * Renders the small-print company info: "대표 : (주)카카오 | 사업자... | ...".
 * Each pair is dimmer than the policy row above.
 */
function CompanyInfoRow({ lines }: CompanyInfoRowProps) {
  const containerStyle: CSSProperties = {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    gap: "var(--spacing-sm)",
    rowGap: "var(--spacing-xxs)",
    padding: 0,
    margin: 0,
    listStyle: "none",
  };

  const itemStyle: CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    gap: "var(--spacing-sm)",
    fontFamily: "var(--text-pretendard-regular-font-family)",
    fontSize: "var(--text-pretendard-regular-font-size)",
    lineHeight: "var(--text-pretendard-regular-line-height)",
    color: "var(--text-grey)",
  };

  const labelStyle: CSSProperties = {
    color: "var(--text-light-grey)",
    marginRight: "var(--spacing-xxs)",
  };

  const dividerStyle: CSSProperties = {
    display: "inline-block",
    width: "1px",
    height: "var(--font-size-12)",
    background: "var(--border-divider)",
  };

  return (
    <ul style={containerStyle} data-footer-row="company-info">
      {lines.map((line, index) => {
        const isLast = index === lines.length - 1;
        return (
          <li key={`${line.label}-${index}`} style={itemStyle}>
            <span>
              <span style={labelStyle}>{line.label}</span>
              {line.value}
            </span>
            {!isLast ? <span aria-hidden="true" style={dividerStyle} /> : null}
          </li>
        );
      })}
    </ul>
  );
}

interface FamilySitesProps {
  sites: FamilySite[];
}

/** Small inline list of cross-promotional sister-site links. */
function FamilySites({ sites }: FamilySitesProps) {
  const containerStyle: CSSProperties = {
    display: "inline-flex",
    flexWrap: "wrap",
    alignItems: "center",
    gap: "var(--spacing-md)",
    padding: 0,
    margin: 0,
    listStyle: "none",
  };

  const linkStyle: CSSProperties = {
    fontFamily: "var(--text-pretendard-semibold-font-family)",
    fontSize: "var(--text-pretendard-semibold-font-size)",
    lineHeight: "var(--text-pretendard-semibold-line-height)",
    fontWeight: "var(--text-pretendard-semibold-font-weight)",
    color: "var(--text-secondary-dark-grey)",
    textDecoration: "none",
  };

  return (
    <ul style={containerStyle} data-footer-row="family-sites">
      {sites.map((site, index) => (
        <li key={`${site.label}-${index}`}>
          <a
            href={site.href}
            style={linkStyle}
            target="_blank"
            rel="noopener noreferrer"
          >
            {site.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

/* ---------------------------------------------------------------- */
/* Footer                                                            */
/* ---------------------------------------------------------------- */

/**
 * Site-wide footer matching the melon design source (Figma node 2083:5750).
 *
 * Two visual variants:
 *
 * - `default` — full footer: brand row, policy links, company info,
 *   copyright + family sites.
 * - `compact` — single condensed row of policy links and copyright.
 *   Use under modals or single-purpose flows where the full footer would
 *   crowd the page.
 *
 * All textual content is overridable via props; defaults match the
 * standard melon footer copy. All colours/spacing/typography come from
 * the design-token CSS custom properties — no raw hex values.
 */
export function Footer({
  variant = "default",
  links = DEFAULT_LINKS,
  companyInfo = DEFAULT_COMPANY_INFO,
  copyright = DEFAULT_COPYRIGHT,
  familySites,
  hideLogo = false,
  trailing,
  className,
  style,
  ...rest
}: FooterProps) {
  const isCompact = variant === "compact";

  // Family sites default to the standard list only on the default
  // variant — compact footer hides them entirely.
  const resolvedFamilySites = isCompact
    ? undefined
    : familySites ?? DEFAULT_FAMILY_SITES;

  const rootStyle: CSSProperties = {
    width: "100%",
    boxSizing: "border-box",
    background: "var(--surface-light-grey)",
    borderTop: "1px solid var(--border-default)",
    color: "var(--text-secondary-dark-grey)",
    paddingTop: isCompact ? "var(--spacing-lg)" : "var(--spacing-2xl)",
    paddingBottom: isCompact ? "var(--spacing-lg)" : "var(--spacing-2xl)",
    paddingLeft: "var(--spacing-2xl)",
    paddingRight: "var(--spacing-2xl)",
    fontFamily: "var(--font-family-sans)",
    ...style,
  };

  const innerStyle: CSSProperties = {
    display: "flex",
    flexDirection: "column",
    gap: isCompact ? "var(--spacing-sm)" : "var(--spacing-lg)",
    maxWidth: "calc(var(--spacing-3xl) * 30)" /* ≈ 1200px container */,
    marginLeft: "auto",
    marginRight: "auto",
  };

  const brandRowStyle: CSSProperties = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "var(--spacing-md)",
    flexWrap: "wrap",
    paddingBottom: "var(--spacing-md)",
    borderBottom: "1px solid var(--border-divider)",
  };

  const bottomRowStyle: CSSProperties = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "var(--spacing-md)",
    paddingTop: isCompact ? 0 : "var(--spacing-xs)",
  };

  const copyrightStyle: CSSProperties = {
    fontFamily: "var(--text-pretendard-regular-font-family)",
    fontSize: "var(--text-pretendard-regular-font-size)",
    lineHeight: "var(--text-pretendard-regular-line-height)",
    color: "var(--text-grey)",
    margin: 0,
  };

  return (
    <footer
      {...rest}
      className={className}
      style={rootStyle}
      data-component="footer"
      data-variant={variant}
      role="contentinfo"
    >
      <div style={innerStyle}>
        {!isCompact && !hideLogo ? (
          <div style={brandRowStyle} data-footer-row="brand">
            <Logo size="sm" title="Melon" />
            <LinkRow links={links} />
          </div>
        ) : null}

        {isCompact ? <LinkRow links={links} /> : null}

        {!isCompact ? <CompanyInfoRow lines={companyInfo} /> : null}

        <div style={bottomRowStyle} data-footer-row="copyright">
          <p style={copyrightStyle}>{copyright}</p>
          {resolvedFamilySites && resolvedFamilySites.length > 0 ? (
            <FamilySites sites={resolvedFamilySites} />
          ) : null}
        </div>

        {trailing}
      </div>
    </footer>
  );
}
