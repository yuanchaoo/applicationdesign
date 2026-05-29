"use client";

import Image from "next/image";
import { useState } from "react";

const categories = [
  {
    id: "retail",
    name: "Retail Replenishment",
    description:
      "Powering smarter retail replenishment with autonomous vehicles built for frequent, flexible, and reliable store deliveries.",
    cards: [
      {
        title: "Refrigerated Warehouse",
        subtitle:
          "Smarter refrigerated operations powered by autonomous, temperature-controlled logistics.",
        image: "/images/scenario-card-1.png",
      },
      {
        title: "Refrigerated Warehouse",
        subtitle:
          "Smarter refrigerated operations powered by autonomous, temperature-controlled logistics.",
        image: "/images/scenario-card-2.png",
      },
      {
        title: "Refrigerated Warehouse",
        subtitle:
          "Smarter refrigerated operations powered by autonomous, temperature-controlled logistics.",
        image: "/images/scenario-card-3.png",
      },
    ],
  },
  {
    id: "industrial",
    name: "Industrial Park",
    description:
      "Streamlining intra-park logistics with autonomous delivery across factories, warehouses, and distribution hubs.",
    cards: [
      {
        title: "Factory Logistics",
        subtitle:
          "Efficient autonomous transport between production lines and storage facilities.",
        image: "/images/scenario-card-1.png",
      },
      {
        title: "Warehouse Distribution",
        subtitle:
          "Automated goods movement within large-scale industrial complexes.",
        image: "/images/scenario-card-2.png",
      },
      {
        title: "Inter-building Transport",
        subtitle:
          "Seamless delivery between buildings in sprawling industrial parks.",
        image: "/images/scenario-card-3.png",
      },
    ],
  },
  {
    id: "urban",
    name: "Urban Logistic",
    description:
      "Enabling last-mile urban delivery with compact autonomous vehicles designed for city streets and neighborhoods.",
    cards: [
      {
        title: "Last-mile Delivery",
        subtitle:
          "Autonomous delivery to doorsteps in dense urban environments.",
        image: "/images/scenario-card-1.png",
      },
      {
        title: "Express Logistics",
        subtitle:
          "Fast and reliable parcel delivery across metropolitan areas.",
        image: "/images/scenario-card-2.png",
      },
      {
        title: "E-commerce Fulfillment",
        subtitle:
          "Scalable autonomous delivery for online retail orders.",
        image: "/images/scenario-card-3.png",
      },
    ],
  },
  {
    id: "pharmaceutical",
    name: "Pharmaceutical",
    description:
      "Ensuring safe, timely pharmaceutical delivery with temperature-controlled autonomous logistics.",
    cards: [
      {
        title: "Cold Chain Delivery",
        subtitle:
          "Temperature-sensitive medication transport with real-time monitoring.",
        image: "/images/scenario-card-1.png",
      },
      {
        title: "Hospital Supply",
        subtitle:
          "Automated replenishment of medical supplies to healthcare facilities.",
        image: "/images/scenario-card-2.png",
      },
      {
        title: "Pharmacy Distribution",
        subtitle:
          "Reliable autonomous delivery to retail pharmacies.",
        image: "/images/scenario-card-3.png",
      },
    ],
  },
  {
    id: "hospitality",
    name: "Hospitality Logistics",
    description:
      "Supporting hospitality operations with autonomous delivery for hotels, restaurants, and event venues.",
    cards: [
      {
        title: "Hotel Supply Chain",
        subtitle:
          "Automated delivery of linens, amenities, and supplies to hotels.",
        image: "/images/scenario-card-1.png",
      },
      {
        title: "Restaurant Logistics",
        subtitle:
          "Fresh ingredient delivery to restaurants on schedule.",
        image: "/images/scenario-card-2.png",
      },
      {
        title: "Event Catering",
        subtitle:
          "Scalable food and beverage delivery for large-scale events.",
        image: "/images/scenario-card-3.png",
      },
    ],
  },
];

export default function ScenariosSection() {
  const [activeId, setActiveId] = useState("retail");
  const [cardIndex, setCardIndex] = useState(0);

  const activeCategory = categories.find((c) => c.id === activeId);
  const totalCards = activeCategory?.cards.length ?? 0;

  const handlePrev = () => {
    setCardIndex((prev) => (prev - 1 + totalCards) % totalCards);
  };

  const handleNext = () => {
    setCardIndex((prev) => (prev + 1) % totalCards);
  };

  const handleToggle = (id: string) => {
    if (activeId === id) {
      setActiveId("");
    } else {
      setActiveId(id);
      setCardIndex(0);
    }
  };

  return (
    <section className="w-full bg-white pt-[50px] min-h-screen">
      <div className="max-w-[1440px] mx-auto">
        {/* Search bar - sticky */}
        <div className="sticky top-0 z-[50] py-[20px] flex justify-center">
          <div
            className="relative flex items-center gap-[22px] px-[16px] py-[8px] rounded-[89px]"
            style={{
              boxShadow: "0px 6px 12px 0px rgba(0, 0, 0, 0.1)",
              border: "2px solid transparent",
              backgroundImage:
                "linear-gradient(white, white), linear-gradient(170deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.16) 100%)",
              backgroundOrigin: "border-box",
              backgroundClip: "padding-box, border-box",
            }}
          >
            <Image
              src="/images/icon-search.svg"
              alt="Search"
              width={32}
              height={32}
            />
            <span className="text-[16px] font-normal text-[#C0C2C9]">
              Search application scenarios
            </span>
          </div>
        </div>

        {/* Accordion list */}
        <div className="px-[100px]">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className={`${
                activeId === cat.id ? "bg-[rgba(34,41,67,0.05)] -mx-[100px] px-[100px]" : ""
              }`}
            >
              {/* Accordion header */}
              <div
                className={`flex items-center gap-[50px] pt-[40px] border-t border-[#E6E7EA] cursor-pointer group ${
                  activeId === cat.id ? "pb-[15px]" : "pb-[40px]"
                }`}
                onClick={() => handleToggle(cat.id)}
              >
                <div className={`w-[24px] h-[24px] flex-shrink-0 transition-all duration-300 ease-out text-black group-hover:text-[#25CACC] ${activeId !== cat.id ? "group-hover:rotate-[360deg]" : ""}`}>
                  {activeId === cat.id ? (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <path d="M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  ) : (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  )}
                </div>
                <span
                  className={`text-[26px] font-semibold transition-colors duration-300 group-hover:text-[#25CACC] ${
                    activeId === cat.id ? "text-[#040B29]" : "text-black"
                  }`}
                >
                  {cat.name}
                </span>
              </div>

              {/* Expanded content with smooth transition */}
              <div
                className="overflow-hidden transition-all duration-500 ease-in-out"
                style={{
                  maxHeight: activeId === cat.id ? "900px" : "0px",
                  opacity: activeId === cat.id ? 1 : 0,
                }}
              >
                <div className="w-[calc(100%+200px)] -ml-[100px] pb-[30px]">
                  {/* Description */}
                  <div className="px-[174px] pt-[0px] pb-[30px]">
                    <p className="text-[24px] font-normal text-[#222943] leading-[36px]">
                      {cat.description}
                    </p>
                  </div>

                  {/* Cards */}
                  <div className="px-[100px]">
                    <div className="flex gap-[30px]">
                      {cat.cards.map((card, i) => (
                        <div
                          key={i}
                          className="relative w-[393px] h-[385px] rounded-[12px] bg-[#F9FAFB] overflow-hidden flex-shrink-0"
                          style={
                            i === cardIndex
                              ? {
                                  border: "2px solid transparent",
                                  backgroundImage:
                                    "linear-gradient(#F9FAFB, #F9FAFB), linear-gradient(-28deg, rgba(255,72,0,0) 40%, rgba(37,43,204,1) 94%)",
                                  backgroundOrigin: "border-box",
                                  backgroundClip: "padding-box, border-box",
                                }
                              : { border: "1px solid #C0C2C9" }
                          }
                        >
                          {/* Card text */}
                          <div className="pt-[24px] px-[12px]">
                            <h3 className="text-[16px] font-medium text-black text-center mb-[8px]">
                              {card.title}
                            </h3>
                            <p className="text-[12px] font-normal text-[#8E919F] text-center leading-[18px]">
                              {card.subtitle}
                            </p>
                          </div>
                          {/* Card image */}
                          <div className="absolute bottom-[12px] left-[12px] right-[12px] h-[256px] rounded-[8px] overflow-hidden border border-[rgba(37,202,204,0.21)]">
                            <Image
                              src={card.image}
                              alt={card.title}
                              fill
                              className="object-cover"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Pagination */}
                  <div className="flex items-center gap-[30px] px-[100px] pt-[30px]">
                    <span className="text-[16px] font-normal text-[#8E919F]">
                      {cardIndex + 1} / {totalCards}
                    </span>
                    <div className="flex items-center gap-[20px]">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handlePrev();
                        }}
                        className="w-[24px] h-[24px] flex items-center justify-center"
                      >
                        <Image
                          src="/images/arrow-left.svg"
                          alt="Previous"
                          width={24}
                          height={24}
                        />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleNext();
                        }}
                        className="w-[24px] h-[24px] flex items-center justify-center"
                      >
                        <Image
                          src="/images/arrow-right.svg"
                          alt="Next"
                          width={24}
                          height={24}
                        />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
