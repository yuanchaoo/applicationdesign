"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Grid images configuration
const gridImages = [
  // Row 1: 2 images
  [
    { src: "/images/grid-img-5.png", alt: "Farm delivery" },
    { src: "/images/grid-img-6.png", alt: "Warehouse logistics" },
  ],
  // Row 2: 3 images (center is the hero)
  [
    { src: "/images/grid-img-3.png", alt: "Medical delivery" },
    { src: "/changjign.png", alt: "Platform hero", isCenter: true },
    { src: "/images/grid-img-2.png", alt: "Factory logistics" },
  ],
  // Row 3: 4 images
  [
    { src: "/images/grid-img-2.png", alt: "Industrial" },
    { src: "/images/grid-img-7.png", alt: "Fresh market" },
    { src: "/images/grid-img-8.png", alt: "Truck delivery" },
    { src: "/images/grid-img-9.png", alt: "Supermarket" },
  ],
];

export default function PlatformSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const blurRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const grid = gridRef.current;
    const text = textRef.current;
    const overlay = overlayRef.current;

    if (!section || !grid || !text || !overlay || !blurRef.current) return;

    const blur = blurRef.current;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
          pin: grid.parentElement!,
          pinSpacing: false,
        },
      });

      // Phase 1: Darken + blur + typing text (30% - 55%)
      tl.to(
        overlay,
        {
          opacity: 0.4,
          duration: 0.15,
          ease: "power2.out",
        },
        0.30
      );
      tl.to(
        blur,
        {
          opacity: 1,
          duration: 0.15,
          ease: "power2.out",
        },
        0.30
      );
      // Show text container
      tl.to(
        text,
        {
          opacity: 1,
          duration: 0.01,
        },
        0.34
      );
      // Typing effect - animate each character sequentially
      const chars = text.querySelectorAll(".typing-char");
      chars.forEach((char, i) => {
        tl.to(
          char,
          {
            opacity: 1,
            duration: 0.005,
            ease: "none",
          },
          0.35 + (i * 0.15) / chars.length
        );
      });

      // Phase 2: Fade out text + overlay (55% - 65%)
      tl.to(
        text,
        {
          opacity: 0,
          duration: 0.1,
          ease: "power2.in",
        },
        0.55
      );
      tl.to(
        overlay,
        {
          opacity: 0,
          duration: 0.1,
          ease: "power2.in",
        },
        0.55
      );
      tl.to(
        blur,
        {
          opacity: 0,
          duration: 0.1,
          ease: "power2.in",
        },
        0.55
      );

      // Phase 3: Zoom out the grid (65% - 85%)
      tl.to(
        grid,
        {
          scale: 1,
          duration: 0.20,
          ease: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        },
        0.65
      );
      // Hold at scale(1) until 100% - keeps pin active
      tl.to(
        grid,
        {
          scale: 1,
          duration: 0.15,
        },
        0.85
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} className="relative h-[800vh]">
      <div className="sticky top-0 h-screen w-full overflow-hidden z-[41] bg-white">
        {/* Blur overlay - appears with text */}
        <div
          ref={blurRef}
          className="absolute inset-0 z-[45] backdrop-blur-[12px] bg-black/20 opacity-0 pointer-events-none"
        />
        {/* Text overlay - on top of blur, typing effect */}
        <div
          ref={textRef}
          className="absolute inset-0 z-[50] flex items-center justify-center opacity-0 pointer-events-none"
        >
          <h2 className="text-[48px] font-semibold text-white text-center leading-[1.3]">
            {"The World's Largest".split("").map((char, i) => (
              <span key={`l1-${i}`} className="typing-char inline-block opacity-0" style={{ minWidth: char === " " ? "0.3em" : undefined }}>
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
            <br />
            {"RoboVan Enterprise".split("").map((char, i) => (
              <span key={`l2-${i}`} className="typing-char inline-block opacity-0" style={{ minWidth: char === " " ? "0.3em" : undefined }}>
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
          </h2>
        </div>
        {/* The entire grid - starts scaled up so only center is visible */}
        <div
          ref={gridRef}
          className="absolute inset-0 p-3 flex flex-col gap-3"
          style={{
            transform: "scale(3.2)",
            transformOrigin: "center center",
          }}
        >
          {/* Row 1 */}
          <div className="flex gap-3" style={{ flex: "0 0 28%" }}>
            {gridImages[0].map((img, i) => (
              <div
                key={i}
                className="relative flex-1 rounded-lg overflow-hidden"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>

          {/* Row 2 */}
          <div className="flex gap-3" style={{ flex: "0 0 40%" }}>
            {gridImages[1].map((img, i) => (
              <div
                key={i}
                className="relative flex-1 rounded-lg overflow-hidden"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover"
                />
                {/* Dark overlay on center image */}
                {img.isCenter && (
                  <div
                    ref={overlayRef}
                    className="absolute inset-0 bg-black opacity-0 z-10"
                  />
                )}
              </div>
            ))}
          </div>

          {/* Row 3 */}
          <div className="flex gap-3" style={{ flex: "0 0 28%" }}>
            {gridImages[2].map((img, i) => (
              <div
                key={i}
                className="relative flex-1 rounded-lg overflow-hidden"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
