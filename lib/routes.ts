export const DESIGNED_PATHS = [
  "/",
  "/catalogue",
  "/account",
  "/booking",
  "/coming-soon",
  "/a-propos",
  "/faq",
  "/partenaires",
  "/presse",
  "/carrieres",
  "/contact",
  "/galerie",
] as const;

export function isDesignedPath(path: string): boolean {
  if (DESIGNED_PATHS.includes(path as typeof DESIGNED_PATHS[number])) return true;
  if (path.startsWith("/designs/")) return true;
  if (path.startsWith("/workshops/")) return true;
  return false;
}

export function hrefOrComingSoon(path: string): string {
  return isDesignedPath(path) ? path : "/coming-soon";
}

export const comingSoonHref = (label?: string) =>
  label ? `/coming-soon?from=${encodeURIComponent(label)}` : "/coming-soon";
