"use client";

import { getImageProps } from "next/image";
import { useEffect, useRef, useState, type ComponentProps } from "react";

type LazyPosterVideoProps = ComponentProps<"video"> & { poster: string };

/**
 * Native <video> that fetches its cover image only when it is about to scroll into view.
 * Browsers download `poster` immediately, even far below the fold, which competes with
 * the LCP image on mobile. The cover also goes through the Next.js image optimiser.
 */
export function LazyPosterVideo({ poster, children, ...props }: LazyPosterVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [nearViewport, setNearViewport] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: "400px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // 375 CSS px → the optimiser serves the 750px (2x) version.
  const optimisedPoster = getImageProps({ src: poster, alt: "", width: 375, height: 211 }).props.src;

  return (
    <video ref={ref} preload="none" poster={nearViewport ? optimisedPoster : undefined} {...props}>
      {children}
    </video>
  );
}
