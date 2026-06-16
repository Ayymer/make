import { cn } from "@/lib/utils";

export const PAGE_PADDING = "px-6";

export const navLinkClass = (light?: boolean) =>
  cn(
    "no-underline transition-opacity hover:opacity-70",
    light ? "text-celeste-light" : "text-neutral-darkest"
  );

export const navLinkLarge = (light?: boolean) =>
  cn(navLinkClass(light), "text-large");

export const navLinkMedium = (light?: boolean) =>
  cn(navLinkClass(light), "text-medium");
