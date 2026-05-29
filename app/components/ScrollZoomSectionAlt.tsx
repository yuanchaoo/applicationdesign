"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";

// Tilt card component - 3D perspective tilt on hover
function TiltCard({
  children,
  className,
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState("");

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;
    setTransform(
      `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`
    );
  }, []);

  const handleMouseLeave = useCallback(() => {
    setTransform("");
  }, []);

  return (
    <div
      ref={cardRef}
      className={className}
      style={{
        ...style,
        transform: transform || undefined,
        transition: transform ? "transform 0.1s ease-out" : "transform 0.4s ease-out",
        willChange: "transform",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </div>
  );
}

export default function ScrollZoomSectionAlt() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [heroVisible, setHeroVisible] = useState(false);

  useEffect(() => {
    // Trigger hero text animation after a short delay
    const timer = setTimeout(() => setHeroVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const windowHeight = window.innerHeight;
      const sectionTop = containerRef.current.offsetTop;
      const scrolled = window.scrollY - sectionTop;
      const sectionHeight = containerRef.current.offsetHeight - windowHeight;
      if (sectionHeight <= 0) return;
      setProgress(Math.min(Math.max(scrolled / sectionHeight, 0), 1));
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Hero fades out: 0% - 5%
  const heroOpacity = 1 - Math.min(progress / 0.05, 1);

  // Screen 1: AI Driver (5% - 25%)
  // AI Driver image fades in: 3% - 8%
  const aiImageOpacity = Math.min(Math.max((progress - 0.03) / 0.05, 0), 1);
  // AI Driver text appears: 7% - 13%
  const aiTextProgress = Math.min(Math.max((progress - 0.07) / 0.06, 0), 1);
  // AI Driver fades out: 18% - 24% (overlaps with GFDN fade-in)
  const aiDriverFadeOut = Math.min(Math.max((progress - 0.18) / 0.06, 0), 1);
  const aiTextOpacity = aiTextProgress * (1 - aiDriverFadeOut);

  // Screen 2: Global Fleet Data Network (20% - 55%)
  // GFDN image fades in: 18% - 25% (starts before AI Driver fully gone)
  const imImageOpacity = Math.min(Math.max((progress - 0.18) / 0.07, 0), 1);
  // GFDN text + laptop appears: 25% - 32%
  const imTextProgress = Math.min(Math.max((progress - 0.25) / 0.07, 0), 1);
  // gf1/gf2/gf3 appear simultaneously after laptop
  const gfProgress = Math.min(Math.max((progress - 0.33) / 0.03, 0), 1);
  // GFDN fades out: 48% - 54% (overlaps with IM fade-in)
  const gfdnFadeOut = Math.min(Math.max((progress - 0.48) / 0.06, 0), 1);

  // Screen 3: Intelligent Mobility (48% - 100%, long hold)
  // IM background fades in: 47% - 54% (starts before GFDN fully gone)
  const imBgOpacity = Math.min(Math.max((progress - 0.47) / 0.07, 0), 1);
  // IM text appears: 55% - 63%
  const imScreenTextProgress = Math.min(Math.max((progress - 0.55) / 0.08, 0), 1);

  return (
    <div ref={containerRef} className="relative" style={{ height: "1100vh" }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#1a1d21]">
        {/* Layer 0: Hero video (base, fades out) */}
        <div className="absolute inset-0 z-0" style={{ opacity: heroOpacity }}>
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 min-w-full min-h-full object-cover"
          >
            <source src="/app.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/40" />
          {/* Hero text with parallax entrance */}
          <div className="relative z-[1] flex flex-col justify-end h-full max-w-[1440px] mx-auto px-[100px] pb-[100px]">
            <h1
              className="text-[60px] font-semibold leading-[72px] text-white transition-all duration-1000 ease-out"
              style={{
                opacity: heroVisible ? 1 : 0,
                transform: heroVisible ? "translateY(0)" : "translateY(50px)",
              }}
            >
              One Platform<br />For All Applications
            </h1>
            <p
              className="mt-[23px] text-[16px] font-medium text-white max-w-[526px] transition-all duration-1000 ease-out delay-300"
              style={{
                opacity: heroVisible ? 1 : 0,
                transform: heroVisible ? "translateY(0)" : "translateY(40px)",
              }}
            >
              A unified platform for multiple products and diverse scenarios, built to scale intelligent mobility across every use case.
            </p>
          </div>
        </div>

        {/* Layer 1: AI Driver (fades in over hero, fades out before GFDN) */}
        <div className="absolute inset-0 z-10" style={{ opacity: aiImageOpacity * (1 - aiDriverFadeOut) }}>
          <Image
            src="/images/AIdriver.png"
            alt="Autonomous Intelligence"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/25" />
        </div>

        {/* AI Driver text */}
        <div
          className="absolute left-[100px] top-[200px] z-15 pointer-events-none"
          style={{
            transform: `translateY(${(1 - aiTextProgress) * 40}px)`,
            opacity: aiTextOpacity,
          }}
        >
          {/* Progress bar - 3 segments, first segment active for screen 01 */}
          <div className="flex mb-[30px]">
            <div className="w-[140px] h-[2px] bg-white" />
            <div className="w-[140px] h-[2px] bg-white/30" />
            <div className="w-[140px] h-[2px] bg-white/30" />
          </div>
          {/* Title row: title first, then number */}
          <div className="flex items-center gap-[24px] mb-[28px]">
            <span className="text-[50px] font-medium text-white leading-tight">Autonomous Intelligence</span>
            <span className="text-[30px] font-normal text-white/70">01</span>
          </div>
          <p className="text-[14px] font-normal text-white max-w-[700px] leading-[28px]">
            No driver required. Guided by AI perception and real-time decision-making, the vehicle navigates complex environments with precision and confidence, bringing safer, more efficient, and more reliable delivery to every mile.
          </p>
        </div>

        {/* Layer 2: Global Fleet Data Network (fades in over AI Driver) */}
        <div className="absolute inset-0 z-20 pointer-events-none" style={{ opacity: imImageOpacity * (1 - gfdnFadeOut) }}>
          <Image
            src="/images/gfdn.png"
            alt="Global Fleet Data Network"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/25" />
        </div>

        {/* GFDN laptop - appears with text */}
        <div className="absolute inset-0 z-25 pointer-events-none" style={{ opacity: imTextProgress * (1 - gfdnFadeOut) }}>
          <TiltCard
            className="absolute pointer-events-auto"
            style={{ right: 70, bottom: 70, width: 700, height: 'auto', aspectRatio: '797/468' }}
          >
            <Image
              src="/images/gfdn-laptop-full.png"
              alt="Fleet data dashboard"
              fill
              className="object-contain"
            />
          </TiltCard>
        </div>

        {/* gf1: right edge aligned with laptop */}
        <TiltCard
          className="absolute z-[26] pointer-events-auto"
          style={{
            right: 70,
            bottom: 401,
            width: 206,
            height: 194,
            opacity: gfProgress * (1 - gfdnFadeOut),
          }}
        >
          <Image
            src="/images/gf1.png"
            alt="Fleet statistics"
            fill
            className="object-contain"
          />
        </TiltCard>

        {/* gf2: -20px from laptop left edge */}
        <TiltCard
          className="absolute z-[26] pointer-events-auto"
          style={{
            right: 750,
            bottom: 281,
            width: 232,
            height: 124,
            opacity: gfProgress * (1 - gfdnFadeOut),
          }}
        >
          <Image
            src="/images/gf2.png"
            alt="Vehicle and mileage data"
            fill
            className="object-contain"
          />
        </TiltCard>

        {/* gf3: 35px below gf2 */}
        <TiltCard
          className="absolute z-[26] pointer-events-auto"
          style={{
            right: 790,
            bottom: 113,
            width: 209,
            height: 133,
            opacity: gfProgress * (1 - gfdnFadeOut),
          }}
        >
          <Image
            src="/images/gf3.png"
            alt="Vehicle type distribution"
            fill
            className="object-contain"
          />
        </TiltCard>

        {/* Intelligent Mobility text (Screen 2 - GFDN) */}
        <div
          className="absolute left-[100px] top-[200px] z-30 pointer-events-none"
          style={{
            transform: `translateY(${(1 - imTextProgress) * 40}px)`,
            opacity: imTextProgress * (1 - gfdnFadeOut),
          }}
        >
          {/* Progress bar - second segment active */}
          <div className="flex mb-[30px]">
            <div className="w-[140px] h-[2px] bg-white/30" />
            <div className="w-[140px] h-[2px] bg-white" />
            <div className="w-[140px] h-[2px] bg-white/30" />
          </div>
          <div className="flex items-center gap-[24px] mb-[28px]">
            <span className="text-[50px] font-medium text-white leading-tight">Global Fleet Data Network</span>
            <span className="text-[30px] font-normal text-white/70">02</span>
          </div>
          <p className="text-[14px] font-normal text-white max-w-[700px] leading-[28px]">
            Built on large-scale real-world fleet data, the platform connects vehicles, routes, mileage, and task scenarios across regions. Acting as the fleet&apos;s operational brain, it turns every mission into actionable insight for smarter dispatch, stronger visibility, and continuous system improvement.
          </p>
        </div>

        {/* Layer 3: Intelligent Mobility (Screen 3) */}
        <div className="absolute inset-0 z-35 pointer-events-none" style={{ opacity: imBgOpacity }}>
          <Image
            src="/images/Intelligent Mobility.png"
            alt="Intelligent Mobility"
            fill
            className="object-cover"
          />
        </div>

        {/* Intelligent Mobility text (Screen 3) */}
        <div
          className="absolute left-[100px] top-[200px] z-40 pointer-events-none"
          style={{
            transform: `translateY(${(1 - imScreenTextProgress) * 40}px)`,
            opacity: imScreenTextProgress,
          }}
        >
          {/* Progress bar - third segment active */}
          <div className="flex mb-[30px]">
            <div className="w-[140px] h-[2px] bg-white/30" />
            <div className="w-[140px] h-[2px] bg-white/30" />
            <div className="w-[140px] h-[2px] bg-white" />
          </div>
          <div className="flex items-center gap-[24px] mb-[28px]">
            <span className="text-[50px] font-medium text-white leading-tight">Intelligent Mobility</span>
            <span className="text-[30px] font-normal text-white/70">03</span>
          </div>
          <p className="text-[14px] font-normal text-white max-w-[700px] leading-[28px]">
            A family of intelligent vehicles designed for every scenario — combining autonomous capability, unified hardware, and scalable mobility for the future of logistics. A unified family of autonomous vehicles built for diverse logistics scenarios, integrating modular hardware, intelligent systems, and scalable deployment across real-world operations.
          </p>
        </div>
      </div>
    </div>
  );
}
