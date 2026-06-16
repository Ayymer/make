"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { fr } from "@/lib/content/fr";
import { cn } from "@/lib/utils";
import { PAGE_PADDING } from "@/lib/nav";
import { comingSoonHref } from "@/lib/routes";
import { MegaMenu } from "./MegaMenu";
import { InfoMenu } from "./InfoMenu";

interface HeaderProps {
  overlay?: boolean;
}

export function Header({ overlay = false }: HeaderProps) {
  const [shopOpen, setShopOpen] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  const menuOpen = shopOpen || infoOpen;

  useEffect(() => {
    if (!menuOpen) return;

    function handleClickOutside(e: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setShopOpen(false);
        setInfoOpen(false);
      }
    }

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [menuOpen]);

  const linkClass =
    "nav-item no-underline transition-opacity hover:opacity-70 transition-colors duration-200";

  const linkLarge = cn(linkClass, "text-large");
  const linkMedium = cn(linkClass, "text-medium");

  return (
    <header
      ref={headerRef}
      className={cn(
        "w-full z-50 transition-colors duration-200",
        overlay ? "fixed top-0 left-0 right-0" : "relative"
      )}
    >
      <div
        className={cn(
          "transition-colors duration-200",
          menuOpen
            ? "bg-bistre text-celeste-lighter"
            : "bg-transparent text-neutral-darkest"
        )}
      >
        <div
          className={cn(
            PAGE_PADDING,
            "flex items-center justify-between py-2"
          )}
        >
          <Link
            href="/"
            className={cn(
              linkClass,
              "font-light-label text-[52px] leading-[1.2] tracking-[-0.52px]"
            )}
          >
            {fr.brand}
          </Link>

          <nav className="flex items-center gap-8">
            <button
              type="button"
              onClick={() => {
                setInfoOpen(false);
                setShopOpen((open) => !open);
              }}
              className={cn(linkLarge, "bg-transparent border-0 cursor-pointer p-0")}
              aria-expanded={shopOpen}
            >
              {fr.nav.shop}
            </button>
            <Link href={comingSoonHref("Collections")} className={linkLarge}>
              {fr.nav.collections}
            </Link>
            <Link href="/partenaires" className={linkLarge}>
              {fr.nav.workshops}
            </Link>
          </nav>

          <div className="flex items-center gap-8">
            <button
              type="button"
              onClick={() => {
                setShopOpen(false);
                setInfoOpen((open) => !open);
              }}
              className={cn(linkMedium, "bg-transparent border-0 cursor-pointer p-0")}
              aria-expanded={infoOpen}
            >
              {fr.nav.info}
            </button>
            <Link href="/account" className={linkMedium}>
              {fr.nav.signIn}
            </Link>
            <span className={linkMedium}>{fr.nav.cart} (0)</span>
          </div>
        </div>

        {shopOpen && <MegaMenu />}
        {infoOpen && <InfoMenu />}
      </div>
    </header>
  );
}
