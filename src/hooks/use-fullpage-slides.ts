"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { TouchEvent as ReactTouchEvent } from "react";
import type { SlideId } from "@/types/home";

export function useFullpageSlides(slideIds: SlideId[]) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isFullpage, setIsFullpage] = useState(false);
  const activeSlideRef = useRef(0);
  const lockedRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const touchStartRef = useRef<number | null>(null);

  const isDesktop = useCallback(() => window.matchMedia("(min-width: 1024px)").matches, []);

  const slideTo = useCallback(
    (nextIndex: number) => {
      const nextSlide = Math.max(0, Math.min(slideIds.length - 1, nextIndex));

      if (nextSlide === activeSlideRef.current) {
        return;
      }

      activeSlideRef.current = nextSlide;
      setActiveSlide(nextSlide);
      window.history.replaceState(null, "", `#${slideIds[nextSlide]}`);
      lockedRef.current = true;

      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }

      timerRef.current = setTimeout(() => {
        lockedRef.current = false;
      }, 650);
    },
    [slideIds],
  );

  const moveBy = useCallback(
    (direction: -1 | 1) => {
      if (lockedRef.current) {
        return;
      }

      if (isDesktop()) {
        setIsFullpage(true);
      }

      slideTo(activeSlideRef.current + direction);
    },
    [isDesktop, slideTo],
  );

  const handleTouchStart = useCallback((event: ReactTouchEvent<HTMLElement>) => {
    touchStartRef.current = event.touches[0]?.clientY ?? null;
  }, []);

  const handleTouchEnd = useCallback(
    (event: ReactTouchEvent<HTMLElement>) => {
      const start = touchStartRef.current;
      const end = event.changedTouches[0]?.clientY;
      touchStartRef.current = null;

      if (!isDesktop() || start === null || end === undefined) {
        return;
      }

      const distance = start - end;

      if (Math.abs(distance) > 70) {
        moveBy(distance > 0 ? 1 : -1);
      }
    },
    [isDesktop, moveBy],
  );

  useEffect(() => {
    activeSlideRef.current = activeSlide;
  }, [activeSlide]);

  useEffect(() => {
    const initialSlide = slideIds.findIndex((id) => window.location.hash === `#${id}`);

    if (initialSlide > 0) {
      activeSlideRef.current = initialSlide;
      const frame = window.requestAnimationFrame(() => setActiveSlide(initialSlide));

      return () => window.cancelAnimationFrame(frame);
    }
  }, [slideIds]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const htmlOverflow = document.documentElement.style.overflow;
    const bodyOverflow = document.body.style.overflow;

    const applyOverflow = () => {
      setIsFullpage(media.matches);

      if (media.matches) {
        document.documentElement.style.overflow = "hidden";
        document.body.style.overflow = "hidden";
      } else {
        document.documentElement.style.overflow = htmlOverflow;
        document.body.style.overflow = bodyOverflow;
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (!media.matches || lockedRef.current) {
        return;
      }

      if (["ArrowDown", "PageDown", " "].includes(event.key)) {
        event.preventDefault();
        moveBy(1);
      }

      if (["ArrowUp", "PageUp"].includes(event.key)) {
        event.preventDefault();
        moveBy(-1);
      }
    };

    const handleWindowWheel = (event: WheelEvent) => {
      const mostlyVertical = Math.abs(event.deltaY) >= Math.abs(event.deltaX);

      if (!media.matches || Math.abs(event.deltaY) < 24 || !mostlyVertical) {
        return;
      }

      event.preventDefault();
      moveBy(event.deltaY > 0 ? 1 : -1);
    };

    applyOverflow();
    media.addEventListener("change", applyOverflow);
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("wheel", handleWindowWheel, { passive: false });

    return () => {
      media.removeEventListener("change", applyOverflow);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("wheel", handleWindowWheel);
      document.documentElement.style.overflow = htmlOverflow;
      document.body.style.overflow = bodyOverflow;

      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [moveBy]);

  return {
    activeSlide,
    handlers: {
      onTouchEnd: handleTouchEnd,
      onTouchStart: handleTouchStart,
    },
    isFullpage,
    slideTo,
  };
}
