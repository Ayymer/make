"use client";

import { useEffect, useRef, useState } from "react";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";

const IMAGE_HEIGHT = 742;
const IMAGE_GAP = 8;
const LG_BREAKPOINT = 1024;

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(`(min-width: ${LG_BREAKPOINT}px)`);
    setIsDesktop(mq.matches);
    const onChange = () => setIsDesktop(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return isDesktop;
}

interface ProductScrollSectionProps {
  images: string[];
  children: React.ReactNode;
}

export function ProductScrollSection({
  images,
  children,
}: ProductScrollSectionProps) {
  const imageCount = images.length;
  const isDesktop = useIsDesktop();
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
    if (!isDesktop) return;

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
  }, [imageCount, isDesktop]);

  useEffect(() => {
    if (!isDesktop) {
      setTranslateY(0);
      return;
    }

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
  }, [layout, isDesktop]);

  if (!isDesktop) {
    return (
      <div className="flex flex-col gap-6 w-full">
        <div className="flex flex-col gap-2 w-full">
          {images.map((src, i) => (
            <div
              key={`${src}-${i}`}
              className="relative w-full aspect-[4/5] max-h-[420px] overflow-hidden rounded-[2px]"
            >
              <PlaceholderImage
                src={src}
                className="absolute inset-0 h-full w-full"
                index={i}
                alt={`Product image ${i + 1}`}
              />
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-12 w-full">{children}</div>
      </div>
    );
  }

  return (
    <div
      ref={sectionRef}
      className="relative w-full"
      style={{ height: layout.sectionHeight || undefined }}
    >
      <div
        className="sticky flex gap-12 lg:gap-20 w-full items-start"
        style={{
          top: layout.headerHeight,
          height: layout.stickyHeight || undefined,
        }}
      >
        <div
          className="w-full max-w-[694px] lg:w-[694px] shrink-0 overflow-hidden"
          style={{ height: layout.visibleHeight || undefined }}
        >
          <div
            className="flex flex-col gap-2 will-change-transform"
            style={{ transform: `translateY(-${translateY}px)` }}
          >
            {images.map((src, i) => (
              <div
                key={`${src}-${i}`}
                className="h-[742px] w-full shrink-0 overflow-hidden rounded-[2px]"
              >
                <PlaceholderImage
                  src={src}
                  className="h-full w-full"
                  index={i}
                  alt={`Product image ${i + 1}`}
                />
              </div>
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
