import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Hash, mailto, tel, or absolute URL — use a plain `<a>`. */
export function isExternalOrHashHref(href: string): boolean {
  return (
    href.startsWith("#") ||
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:") ||
    href.startsWith("//")
  );
}

/** Absolute web URL (http/https/protocol-relative) that leaves the site. */
export function isWebUrlHref(href: string): boolean {
  return (
    href.startsWith("http://") || href.startsWith("https://") || href.startsWith("//")
  );
}

/**
 * Anchor attributes for off-site web URLs: open in a new tab without leaking
 * `window.opener`. Returns `{}` for in-app paths, hashes, mailto and tel.
 */
export function externalLinkProps(href: string): { target?: "_blank"; rel?: string } {
  return isWebUrlHref(href) ? { target: "_blank", rel: "noopener noreferrer" } : {};
}

/** In-app path that should go through next-intl `Link` / `LocaleLink`. */
export function isAppPathHref(href: string): boolean {
  return href.startsWith("/") && !isExternalOrHashHref(href);
}
