"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export default function ScrollZoomSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;

      const windowHeight = window.innerHeight;
      const sectionTop = containerRef.current.offsetTop;
      const scrolled = window.scrollY - sectionTop;
      const sectionHeight = containerRef.current.offsetHeight - windowHeight;

      if (scrolled < 0) {
        setProgress(0);
        setIsActive(false);
        setIsComplete(false);
        return;
      }

      if (scrolled >= sectionHeight) {
        // Check if the container bottom is still in or above the viewport
        const containerBottom = sectionTop + containerRef.current.offsetHeight;
        const viewportBottom = window.scrollY + windowHeight;
        if (viewportBottom > containerBottom + windowHeight) {
          // Scrolled well past the section - hide fixed layer
          setProgress(1);
          setIsActive(false);
          setIsComplete(false);
        } else {
          setProgress(1);
          setIsActive(false);
          setIsComplete(true);
        }
        return;
      }

      setIsActive(true);
      setIsComplete(false);
      setProgress(Math.min(Math.max(scrolled / sectionHeight, 0), 1));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Phase 1: Text zoom (0% - 30%)
  const zoomEnd = 0.3;
  const zoomProgress = Math.min(progress / zoomEnd, 1);
  const scale = 1 + zoomProgress * 19;

  let textOpacity = 1;
  if (zoomProgress > 0.7) textOpacity = 0;
  else if (zoomProgress > 0.4) textOpacity = 1 - (zoomProgress - 0.4) / 0.3;

  // Phase 2: AI Driver appears (30% - 55%)
  const aiStart = 0.3;
  const aiEnd = 0.55;
  const aiProgress = Math.min(
    Math.max((progress - aiStart) / (aiEnd - aiStart), 0),
    1
  );
  const aiOpacity = aiProgress;

  // Phase 3: Intelligent Mobility slides up over AI Driver (60% - 100%)
  const imSlideStart = 0.6;
  const imSlideProgress = Math.min(
    Math.max((progress - imSlideStart) / (1 - imSlideStart), 0),
    1
  );
  const imSlideY = (1 - imSlideProgress) * 100;

  // Render the animation layers (shared between fixed and absolute states)
  const renderLayers = () => (
    <>
      {/* Layer 1: Text zoom (background) */}
      <div
        className="absolute inset-0 flex items-center justify-center bg-white"
        style={{ opacity: textOpacity }}
      >
        <div className="absolute inset-0 bg-[#050505] opacity-[0.02]" />
        <h2
          className="text-[85px] font-semibold text-center leading-tight whitespace-nowrap will-change-transform"
          style={{ transform: `scale(${scale})` }}
        >
          <span className="text-black"> The world&apos;s </span>
          <span className="text-[#25CACC]">largest</span>
          <br />
          <span className="text-[#25CACC]">RoboVan</span>
          <span className="text-black"> enterprise</span>
        </h2>
      </div>

      {/* Layer 2: AI Driver */}
      <div
        className="absolute inset-0 flex flex-col"
        style={{
          opacity: aiOpacity,
          pointerEvents: aiOpacity > 0 ? "auto" : "none",
        }}
      >
        {/* White header + image */}
        <div className="w-full h-[72px] bg-white border-b border-[#E6E7EA] flex-shrink-0 absolute top-0 left-0 right-0 z-10">
          <div className="flex items-center gap-[120px] h-full pl-[59px]">
            <span className="text-[24px] font-normal text-black">01</span>
            <span className="text-[32px] font-medium text-black">AI Driver</span>
          </div>
        </div>
        <div className="absolute inset-0 pt-[72px]">
          <div className="relative w-full h-full">
            <Image
              src="/images/next-section-bg-609095.png"
              alt="AI Driver vehicle"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* Layer 3: Intelligent Mobility slides up */}
      <div
        className="absolute inset-0 will-change-transform"
        style={{
          transform: `translateY(${imSlideY}%)`,
          pointerEvents: imSlideProgress > 0 ? "auto" : "none",
        }}
      >
        <div className="w-full h-[72px] bg-white border-b border-[#E6E7EA] flex-shrink-0 absolute top-0 left-0 right-0 z-10">
          <div className="flex items-center gap-[120px] h-full pl-[59px]">
            <span className="text-[24px] font-normal text-black">02</span>
            <span className="text-[32px] font-medium text-black">Intelligent Mobility</span>
          </div>
        </div>
        <div className="absolute inset-0 pt-[72px]">
          <div className="relative w-full h-full">
            <Image
              src="/images/intelligent-mobility-bg-1ebe78.png"
              alt="Intelligent Mobility"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </>
  );

  return (
    <div ref={containerRef} className="relative" style={{ height: "500vh" }}>
      {/* Static text layer - visible when not in scroll animation range */}
      {!isActive && !isComplete && (
        <div className="absolute inset-x-0 top-0 h-screen flex items-center justify-center bg-white">
          <div className="absolute inset-0 bg-[#050505] opacity-[0.02]" />
          <h2 className="text-[85px] font-semibold text-center leading-tight whitespace-nowrap">
            <span className="text-black"> The world&apos;s </span>
            <span className="text-[#25CACC]">largest</span>
            <br />
            <span className="text-[#25CACC]">RoboVan</span>
            <span className="text-black"> enterprise</span>
          </h2>
        </div>
      )}

      {/* Fixed viewport overlay - active during scroll animation */}
      {isActive && (
        <div className="fixed inset-0 z-50">{renderLayers()}</div>
      )}

      {/* Sticky final state - stays pinned at top while next section scrolls over */}
      {isComplete && (
        <div className="fixed inset-0 z-40">
          <div className="absolute inset-0">
            <div className="w-full h-[72px] bg-white border-b border-[#E6E7EA] flex-shrink-0 absolute top-0 left-0 right-0 z-10">
              <div className="flex items-center gap-[120px] h-full pl-[59px]">
                <span className="text-[24px] font-normal text-black">02</span>
                <span className="text-[32px] font-medium text-black">Intelligent Mobility</span>
              </div>
            </div>
            <div className="absolute inset-0 pt-[72px]">
              <div className="relative w-full h-full">
                <Image
                  src="/images/intelligent-mobility-bg-1ebe78.png"
                  alt="Intelligent Mobility"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
