"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export default function HideOnScrollNav() {
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY > lastScrollY.current && currentY > 72) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 h-[72px] z-[100] transition-transform duration-300"
      style={{ transform: hidden ? "translateY(-100%)" : "translateY(0)" }}
    >
      <div className="absolute inset-0 backdrop-blur-[24px]" />
      <div className="relative h-full max-w-[1440px] mx-auto px-[100px] flex items-center justify-between">
        <div className="w-[160px] h-[40px]">
          <Image src="/images/logo.svg" alt="Logo" width={160} height={40} />
        </div>
        <div className="flex items-center gap-[50px]">
          <div className="flex items-center gap-[48px]">
            <a href="/" className="text-[16px] font-normal text-[#F5F6F7] hover:opacity-80 transition-opacity">Products</a>
            <a href="/" className="text-[16px] font-normal text-[#F5F6F7] hover:opacity-80 transition-opacity">Scenarios</a>
            <a href="/resources" className="text-[16px] font-normal text-[#F5F6F7] hover:opacity-80 transition-opacity">Resources</a>
            <a href="/" className="text-[16px] font-normal text-[#F5F6F7] hover:opacity-80 transition-opacity">About us</a>
          </div>
          <button className="flex items-center justify-center gap-[8px] px-[16px] h-[34px] bg-white rounded-[3px] hover:bg-gray-100 transition-colors">
            <span className="text-[16px] font-bold text-[#222943]">Get in touch</span>
            <Image src="/images/arrow-icon.svg" alt="Arrow" width={16} height={16} />
          </button>
        </div>
        <div className="flex items-center gap-[10px]">
          <Image src="/images/globe-icon.svg" alt="Language" width={20} height={20} />
          <span className="text-[12px] font-normal text-[#F5F6F7]">EN</span>
        </div>
      </div>
    </nav>
  );
}
