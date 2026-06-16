"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { PAGE_PADDING } from "@/lib/nav";

const HERO_IMAGES = [
  "/images/hero/hero-1.png",
  "/images/hero/hero-2.png",
  "/images/hero/hero-3.png",
  "/images/hero/hero-4.png",
];

const INTERVAL_MS = 4500;
const TICK_MS = 40;

export function HeroLoop() {
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const slideStartRef = useRef(Date.now());

  useEffect(() => {
    const timer = setInterval(() => {
      const elapsed = Date.now() - slideStartRef.current;
      if (elapsed >= INTERVAL_MS) {
        slideStartRef.current = Date.now();
        setIndex((i) => (i + 1) % HERO_IMAGES.length);
        setProgress(0);
      } else {
        setProgress(elapsed / INTERVAL_MS);
      }
    }, TICK_MS);

    return () => clearInterval(timer);
  }, []);

  function goToSlide(i: number) {
    setIndex(i);
    setProgress(0);
    slideStartRef.current = Date.now();
  }

  return (
    <>
      <div className="absolute inset-0">
        {HERO_IMAGES.map((src, i) => (
          <img
            key={src}
            src={src}
            alt=""
            className={cn(
              "absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out",
              i === index ? "opacity-100" : "opacity-0"
            )}
          />
        ))}
      </div>

      <div
        className={cn(
          "absolute bottom-10 z-20 flex items-end gap-6",
          PAGE_PADDING
        )}
      >
        {HERO_IMAGES.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => goToSlide(i)}
            className="block min-w-[48px] w-12 bg-transparent border-0 cursor-pointer p-0"
            aria-label={`Image ${i + 1}`}
          >
            <span className="block h-px w-full bg-white/25 overflow-hidden">
              <span
                className="block h-full bg-white transition-none"
                style={{
                  width:
                    i === index
                      ? `${progress * 100}%`
                      : i < index
                        ? "100%"
                        : "0%",
                }}
              />
            </span>
          </button>
        ))}
      </div>
    </>
  );
}
