import { contentfulClient } from "./contentful";

export type NavLink = {
  label: string;
  href: string;
};

export type HeaderContent = {
  siteTitle: string;
  navLinks: NavLink[];
};

export type FooterContent = {
  copyrightText: string;
  links: NavLink[];
};

// Used when Contentful isn't configured yet, the entry doesn't exist, or the
// fetch fails, so the header/footer always render something sensible.
const DEFAULT_HEADER: HeaderContent = {
  siteTitle: "Contentful Demo",
  navLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
};

const DEFAULT_FOOTER: FooterContent = {
  copyrightText: `© ${new Date().getFullYear()} Contentful Demo. All rights reserved.`,
  links: [
    { label: "Contentful", href: "https://www.contentful.com" },
    { label: "GitHub", href: "https://github.com" },
  ],
};

/**
 * Fetches the singleton "header" entry from Contentful. Expects a content
 * type with id `header` and fields `siteTitle` (Short text) and `navLinks`
 * (JSON object, an array of `{ label, href }`). See README for setup.
 */
export async function getHeaderContent(): Promise<HeaderContent> {
  if (!contentfulClient) return DEFAULT_HEADER;

  try {
    const entries = await contentfulClient.getEntries({
      content_type: "header",
      limit: 1,
    });

    const fields = entries.items[0]?.fields as
      | { siteTitle?: string; navLinks?: NavLink[] }
      | undefined;
    if (!fields) return DEFAULT_HEADER;

    return {
      siteTitle: fields.siteTitle ?? DEFAULT_HEADER.siteTitle,
      navLinks: fields.navLinks ?? DEFAULT_HEADER.navLinks,
    };
  } catch (error) {
    console.error("Failed to fetch header content from Contentful:", error);
    return DEFAULT_HEADER;
  }
}

/**
 * Fetches the singleton "footer" entry from Contentful. Expects a content
 * type with id `footer` and fields `copyrightText` (Short text) and `links`
 * (JSON object, an array of `{ label, href }`). See README for setup.
 */
export async function getFooterContent(): Promise<FooterContent> {
  if (!contentfulClient) return DEFAULT_FOOTER;

  try {
    const entries = await contentfulClient.getEntries({
      content_type: "footer",
      limit: 1,
    });

    const fields = entries.items[0]?.fields as
      | { copyrightText?: string; links?: NavLink[] }
      | undefined;
    if (!fields) return DEFAULT_FOOTER;

    return {
      copyrightText: fields.copyrightText ?? DEFAULT_FOOTER.copyrightText,
      links: fields.links ?? DEFAULT_FOOTER.links,
    };
  } catch (error) {
    console.error("Failed to fetch footer content from Contentful:", error);
    return DEFAULT_FOOTER;
  }
}
