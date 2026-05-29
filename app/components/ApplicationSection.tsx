"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { CometCard } from "@/components/ui/comet-card";

const categories = [
  {
    name: "Pharmaceutical",
    cards: [
      { src: "/images/app-card-main-37d113.png", alt: "Pharmaceutical main", title: "Zelostech", subtitle: "pharmaceutical delivery scenario" },
      { src: "/images/app-card-top-right-617645.png", alt: "Pharmaceutical warehouse", title: "Zelostech", subtitle: "cold chain logistics" },
      { src: "/images/app-card-bottom-mid-2d24e2.png", alt: "Pharmaceutical street", title: "Zelostech", subtitle: "hospital supply chain" },
      { src: "/images/app-card-mid-right-fc9689.png", alt: "Pharmaceutical industrial", title: "Zelostech", subtitle: "pharmacy replenishment" },
    ],
  },
  {
    name: "Urban Logistic",
    cards: [
      { src: "/images/app-card-main-37d113.png", alt: "Urban Logistic main", title: "Zelostech", subtitle: "urban express delivery scenario" },
      { src: "/images/app-card-top-right-617645.png", alt: "Warehouse", title: "Zelostech", subtitle: "warehouse logistics scenario" },
      { src: "/images/app-card-bottom-mid-2d24e2.png", alt: "Street delivery", title: "Zelostech", subtitle: "hospitality logistics scenario" },
      { src: "/images/app-card-mid-right-fc9689.png", alt: "Industrial", title: "Zelostech", subtitle: "retail replenishment scenario" },
    ],
  },
  {
    name: "Hospitality Logistics",
    cards: [
      { src: "/images/app-card-bottom-mid-2d24e2.png", alt: "Hospitality main", title: "Zelostech", subtitle: "hotel supply delivery" },
      { src: "/images/app-card-main-37d113.png", alt: "Hospitality street", title: "Zelostech", subtitle: "restaurant logistics" },
      { src: "/images/app-card-mid-right-fc9689.png", alt: "Hospitality industrial", title: "Zelostech", subtitle: "catering distribution" },
      { src: "/images/app-card-top-right-617645.png", alt: "Hospitality warehouse", title: "Zelostech", subtitle: "food service delivery" },
    ],
  },
  {
    name: "Industrial Park",
    cards: [
      { src: "/images/app-card-mid-right-fc9689.png", alt: "Industrial main", title: "Zelostech", subtitle: "factory logistics automation" },
      { src: "/images/app-card-bottom-mid-2d24e2.png", alt: "Industrial street", title: "Zelostech", subtitle: "inter-building transport" },
      { src: "/images/app-card-main-37d113.png", alt: "Industrial park", title: "Zelostech", subtitle: "campus delivery system" },
      { src: "/images/app-card-top-right-617645.png", alt: "Industrial warehouse", title: "Zelostech", subtitle: "warehouse automation" },
    ],
  },
  {
    name: "Retail Replenishment",
    cards: [
      { src: "/images/app-card-top-right-617645.png", alt: "Retail main", title: "Zelostech", subtitle: "store replenishment" },
      { src: "/images/app-card-mid-right-fc9689.png", alt: "Retail industrial", title: "Zelostech", subtitle: "supermarket restocking" },
      { src: "/images/app-card-main-37d113.png", alt: "Retail street", title: "Zelostech", subtitle: "convenience store supply" },
      { src: "/images/app-card-bottom-mid-2d24e2.png", alt: "Retail delivery", title: "Zelostech", subtitle: "fresh goods delivery" },
    ],
  },
];

const cardPositions = [
  { left: 470, top: 175, width: 393, height: 542, borderWidth: 6, zIndex: 4 },
  { left: 883, top: 115, width: 260, height: 314, borderWidth: 2, zIndex: 3 },
  { left: 883, top: 459, width: 205, height: 248, borderWidth: 2, zIndex: 2 },
  { left: 1108, top: 459, width: 262, height: 317, borderWidth: 2, zIndex: 1 },
];

export default function ApplicationSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const isClickScrolling = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current || isClickScrolling.current) return;

      const windowHeight = window.innerHeight;
      const sectionTop = containerRef.current.offsetTop;
      const scrolled = window.scrollY - sectionTop;
      const sectionHeight = containerRef.current.offsetHeight - windowHeight;

      if (scrolled < 0 || scrolled > sectionHeight) return;

      const progress = scrolled / sectionHeight;
      const tabCount = categories.length;
      const newIndex = Math.min(
        Math.floor(progress * tabCount),
        tabCount - 1
      );
      setActiveIndex(newIndex);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleTabClick = (index: number) => {
    setActiveIndex(index);
    if (containerRef.current) {
      isClickScrolling.current = true;
      const sectionTop = containerRef.current.offsetTop;
      const sectionHeight = containerRef.current.offsetHeight - window.innerHeight;
      const targetScroll = sectionTop + ((index + 0.5) / categories.length) * sectionHeight;
      window.scrollTo({ top: targetScroll, behavior: "smooth" });

      // Re-enable scroll-driven updates after smooth scroll completes
      setTimeout(() => {
        isClickScrolling.current = false;
      }, 800);
    }
  };

  const activeCategory = categories[activeIndex];

  return (
    <div ref={containerRef} className="relative" style={{ height: `${categories.length * 100}vh` }}>
      <div className="sticky top-0 h-screen w-full bg-[#F6FBFF]">
        {/* Left side: Category list */}
        <div
          className="absolute flex flex-col gap-[24px]"
          style={{ left: 69, top: "50%", transform: "translateY(-50%)" }}
        >
          {categories.map((cat, index) => (
            <div
              key={cat.name}
              className="flex items-center cursor-pointer group"
              onClick={() => handleTabClick(index)}
            >
              {/* Dot area - fixed width for alignment */}
              <div className="w-[24px] flex-shrink-0 flex items-center justify-start">
                <div
                  className="w-[10px] h-[10px] rounded-full transition-all duration-400 ease-out"
                  style={{
                    backgroundColor: index === activeIndex ? "#25CACC" : "transparent",
                    transform: index === activeIndex ? "scale(1)" : "scale(0)",
                  }}
                />
              </div>
              {/* Text */}
              <span className="relative">
                <span
                  className={`text-[24px] leading-[32px] font-medium transition-colors duration-400 ease-out ${
                    index === activeIndex
                      ? "text-black"
                      : "text-[#C0C2C9] group-hover:text-black"
                  }`}
                >
                  {cat.name}
                </span>
                {/* Animated underline */}
                {index !== activeIndex && (
                  <span className="absolute bottom-0 left-0 w-full h-[1px] bg-black scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-400 ease-out" />
                )}
              </span>
            </div>
          ))}
        </div>

        {/* Right side: Image cards with CometCard effect */}
        {activeCategory.cards.map((card, i) => {
          const pos = cardPositions[i];
          return (
            <div
              key={`${activeIndex}-${i}`}
              className="absolute"
              style={{
                left: pos.left,
                top: pos.top,
                zIndex: hoveredId === i ? 50 : pos.zIndex,
              }}
              onMouseEnter={() => setHoveredId(i)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <CometCard rotateDepth={10} translateDepth={15}>
                <div
                  className="relative rounded-[11px] overflow-hidden bg-white"
                  style={{
                    width: pos.width,
                    height: pos.height,
                    border: `${pos.borderWidth}px solid #FFFFFF`,
                    boxShadow: "none",
                  }}
                >
                  <div
                    className="relative w-full rounded-[11px] overflow-hidden transition-all duration-300"
                    style={{
                      height: hoveredId === i ? "75%" : "100%",
                    }}
                  >
                    <Image
                      src={card.src}
                      alt={card.alt}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div
                    className="absolute bottom-0 left-0 right-0 flex flex-col items-center justify-center bg-white transition-all duration-300"
                    style={{
                      height: hoveredId === i ? "25%" : "0%",
                      opacity: hoveredId === i ? 1 : 0,
                      overflow: "hidden",
                    }}
                  >
                    <span className="text-[14px] font-semibold text-black">
                      {card.title}
                    </span>
                    <span className="text-[12px] font-normal text-gray-500 italic mt-1">
                      {card.subtitle}
                    </span>
                  </div>
                </div>
              </CometCard>
            </div>
          );
        })}
      </div>
    </div>
  );
}
