"use client";

import { useEffect, useRef, useState } from "react";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";

const IMAGE_HEIGHT = 742;
const IMAGE_GAP = 8;

interface ProductScrollSectionProps {
  imageCount: number;
  children: React.ReactNode;
}

export function ProductScrollSection({
  imageCount,
  children,
}: ProductScrollSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [translateY, setTranslateY] = useState(0);
  const [layout, setLayout] = useState({
    headerHeight: 0,
    visibleHeight: 0,
    scrollRange: 0,
    sectionHeight: 0,
    stickyHeight: 0,
  });

  useEffect(() => {
    function measure() {
      const header = document.querySelector("header");
      const headerHeight = header?.offsetHeight ?? 0;
      const viewportHeight = window.innerHeight;
      const visibleHeight = viewportHeight - headerHeight;
      const stackHeight =
        imageCount * IMAGE_HEIGHT + Math.max(0, imageCount - 1) * IMAGE_GAP;
      const scrollRange = Math.max(0, stackHeight - visibleHeight);
      const contentHeight = contentRef.current?.offsetHeight ?? 0;
      const stickyHeight = Math.max(visibleHeight, contentHeight);
      const sectionHeight = scrollRange + stickyHeight;

      setLayout({
        headerHeight,
        visibleHeight,
        scrollRange,
        sectionHeight,
        stickyHeight,
      });
    }

    measure();
    window.addEventListener("resize", measure);

    const observer = new ResizeObserver(measure);
    if (contentRef.current) observer.observe(contentRef.current);

    return () => {
      window.removeEventListener("resize", measure);
      observer.disconnect();
    };
  }, [imageCount]);

  useEffect(() => {
    function onScroll() {
      if (!sectionRef.current || layout.scrollRange === 0) {
        setTranslateY(0);
        return;
      }

      const rect = sectionRef.current.getBoundingClientRect();
      const scrolled = Math.max(0, layout.headerHeight - rect.top);
      const progress = Math.min(1, scrolled / layout.scrollRange);
      setTranslateY(progress * layout.scrollRange);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [layout]);

  return (
    <div
      ref={sectionRef}
      className="relative w-full"
      style={{ height: layout.sectionHeight || undefined }}
    >
      <div
        className="sticky flex gap-20 w-full items-start"
        style={{
          top: layout.headerHeight,
          height: layout.stickyHeight || undefined,
        }}
      >
        <div
          className="w-[694px] shrink-0 overflow-hidden"
          style={{ height: layout.visibleHeight || undefined }}
        >
          <div
            className="flex flex-col gap-2 will-change-transform"
            style={{ transform: `translateY(-${translateY}px)` }}
          >
            {Array.from({ length: imageCount }).map((_, i) => (
              <PlaceholderImage
                key={i}
                className="h-[742px] w-full"
                index={i}
                alt={`Product image ${i + 1}`}
              />
            ))}
          </div>
        </div>

        <div
          ref={contentRef}
          className="flex-1 min-w-0 flex flex-col gap-12"
        >
          {children}
        </div>
      </div>
    </div>
  );
}
