"use client";

import Link from "next/link";
import { useEffect } from "react";
import { fr } from "@/lib/content/fr";
import { megaMenuCategories } from "@/lib/data/categories";
import { designs } from "@/lib/data";
import { PAGE_PADDING } from "@/lib/nav";
import { comingSoonHref } from "@/lib/routes";
import { cn } from "@/lib/utils";

interface MobileNavOverlayProps {
  open: boolean;
  onClose: () => void;
}

const linkClass =
  "text-large text-celeste-lighter no-underline hover:opacity-70 transition-opacity";
const linkMedium =
  "text-medium text-celeste-lighter opacity-80 no-underline hover:opacity-70 transition-opacity";

const featuredDesign =
  designs.find((d) => d.id === "beside-table") ?? designs[0];

export function MobileNavOverlay({ open, onClose }: MobileNavOverlayProps) {
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] bg-bistre text-celeste-lighter flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
    >
      <div
        className={cn(
          PAGE_PADDING,
          "flex items-center justify-between py-2 shrink-0"
        )}
      >
        <Link
          href="/"
          onClick={onClose}
          className="font-light-label text-[32px] leading-[1.2] tracking-[-0.32px] text-celeste-lighter no-underline"
        >
          {fr.brand}
        </Link>
        <button
          type="button"
          onClick={onClose}
          className="text-large bg-transparent border-0 cursor-pointer p-2 text-celeste-lighter"
          aria-label="Fermer le menu"
        >
          ✕
        </button>
      </div>

      <div
        className={cn(
          PAGE_PADDING,
          "flex-1 overflow-y-auto pb-12 flex flex-col gap-10"
        )}
      >
        <section className="flex flex-col gap-3">
          <p className="font-mono-label text-celeste-light">{fr.nav.shop}</p>
          <div className="border-t border-celeste-light pt-1.5 flex flex-col gap-1">
            <Link href="/catalogue" onClick={onClose} className={linkClass}>
              {fr.nav.allShort}
            </Link>
            <Link href="/catalogue" onClick={onClose} className={linkClass}>
              {fr.nav.newShort}
            </Link>
          </div>
          {megaMenuCategories.map((cat) => (
            <div
              key={cat.label}
              className="border-t border-celeste-light pt-1.5 flex flex-col gap-2"
            >
              <Link href={cat.href} onClick={onClose} className={linkClass}>
                {cat.label}
              </Link>
              <div className="flex flex-col gap-1 pl-2">
                {cat.subcategories.map((sub) => (
                  <Link
                    key={sub.href}
                    href={sub.href}
                    onClick={onClose}
                    className={linkMedium}
                  >
                    {sub.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </section>

        <section className="flex flex-col gap-3 border-t border-celeste-light pt-1.5">
          <Link
            href={comingSoonHref("Collections")}
            onClick={onClose}
            className={linkClass}
          >
            {fr.nav.collections}
          </Link>
          <Link href="/partenaires" onClick={onClose} className={linkClass}>
            {fr.nav.workshops}
          </Link>
        </section>

        <section className="flex flex-col gap-3 border-t border-celeste-light pt-1.5">
          <p className="font-mono-label text-celeste-light">{fr.nav.info}</p>
          {fr.infoMenu.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={linkClass}
            >
              {item.label}
            </Link>
          ))}
        </section>

        <section className="flex flex-col gap-3 border-t border-celeste-light pt-1.5">
          <Link href="/account" onClick={onClose} className={linkClass}>
            {fr.nav.signIn}
          </Link>
          <span className={linkClass}>{fr.nav.cart} (0)</span>
        </section>

        <section className="border-t border-celeste-light pt-1.5 flex flex-col gap-2">
          <p className="font-mono-label text-celeste-light">{fr.nav.featured}</p>
          <p className="text-medium">{featuredDesign.name}</p>
          <Link
            href={`/designs/${featuredDesign.id}`}
            onClick={onClose}
            className={linkMedium}
          >
            {fr.nav.viewDesign}
          </Link>
        </section>
      </div>
    </div>
  );
}
