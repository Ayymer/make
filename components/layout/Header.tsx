"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { fr } from "@/lib/content/fr";
import { cn } from "@/lib/utils";
import { PAGE_PADDING } from "@/lib/nav";
import { comingSoonHref } from "@/lib/routes";
import { MegaMenu } from "./MegaMenu";
import { InfoMenu } from "./InfoMenu";
import { MobileNavOverlay } from "./MobileNavOverlay";

interface HeaderProps {
  overlay?: boolean;
}

export function Header({ overlay = false }: HeaderProps) {
  const [shopOpen, setShopOpen] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [infoMenuLeft, setInfoMenuLeft] = useState(0);
  const headerRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const infoBtnRef = useRef<HTMLButtonElement>(null);

  const menuOpen = shopOpen || infoOpen;

  useEffect(() => {
    if (!infoOpen) return;

    function updateInfoMenuAlign() {
      if (!infoBtnRef.current || !panelRef.current) return;
      setInfoMenuLeft(
        infoBtnRef.current.getBoundingClientRect().left -
          panelRef.current.getBoundingClientRect().left
      );
    }

    updateInfoMenuAlign();
    requestAnimationFrame(updateInfoMenuAlign);
    window.addEventListener("resize", updateInfoMenuAlign);
    return () => window.removeEventListener("resize", updateInfoMenuAlign);
  }, [infoOpen]);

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
    "nav-item no-underline hover:opacity-70 transition-opacity duration-150";

  const linkLarge = cn(linkClass, "text-large");
  const linkMedium = cn(linkClass, "text-medium");

  return (
    <>
      <header
        ref={headerRef}
        className={cn(
          "w-full z-50",
          overlay ? "fixed top-0 left-0 right-0" : "relative"
        )}
      >
        {/* Mobile header */}
        <div
          className={cn(
            "lg:hidden transition-[background-color] duration-150",
            mobileOpen
              ? "bg-bistre text-celeste-lighter"
              : overlay
                ? "bg-transparent text-white"
                : "bg-celeste-lighter text-neutral-darkest"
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
                "font-light-label text-[32px] leading-[1.2] tracking-[-0.32px]",
                overlay && !mobileOpen && "text-white"
              )}
            >
              {fr.brand}
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className={cn(
                "bg-transparent border-0 cursor-pointer p-2 text-large",
                overlay && !mobileOpen && "text-white"
              )}
              aria-label="Ouvrir le menu"
              aria-expanded={mobileOpen}
            >
              Menu
            </button>
          </div>
        </div>

        {/* Desktop header */}
        <div
          ref={panelRef}
          className={cn(
            "hidden lg:block transition-[background-color] duration-150",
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
                className={cn(
                  linkLarge,
                  "bg-transparent border-0 cursor-pointer p-0"
                )}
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
                ref={infoBtnRef}
                type="button"
                onClick={() => {
                  setShopOpen(false);
                  setInfoOpen((open) => !open);
                }}
                className={cn(
                  linkMedium,
                  "bg-transparent border-0 cursor-pointer p-0"
                )}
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

          {shopOpen && (
            <div className="animate-menu-in">
              <MegaMenu />
            </div>
          )}
          {infoOpen && (
            <div className="animate-menu-in">
              <InfoMenu alignLeft={infoMenuLeft} />
            </div>
          )}
        </div>
      </header>

      <MobileNavOverlay
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />
    </>
  );
}
