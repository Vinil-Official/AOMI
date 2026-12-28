"use client";

import Image from "next/image";
import { useState } from "react";
import { Instrument_Serif, Geist } from "next/font/google";

const instrumentSerif = Instrument_Serif({
weight: "400",
subsets: ["latin"],
});

const geist = Geist({
weight: "500",
subsets: ["latin"],
});

const menu = [
  {
    category: "Matcha & Tea",
    items: [
      {
        name: "Ceremonial Matcha",
        description: "Stone milled, whisked to a clean green foam.",
        price: "€7",
        image: "/images/menu/matcha.webp",
      },
      {
        name: "Hojicha Latte",
        description: "Roasted green tea, oat milk, a little cedar warmth.",
        price: "€6",
        image: "/images/menu/hojicha.webp",
      },
      {
        name: "Cold Brew Sencha",
        description: "Slow steeped overnight, bright and grassy.",
        price: "€5",
        image: "/images/menu/sencha.webp",
      },
      {
        name: "Genmaicha Pot",
        description: "Green tea and toasted rice, served for two.",
        price: "€8",
        image: "/images/menu/genmaicha.webp",
      },
    ],
  },
  {
    
    category: "Botanical Drinks",
    items: [
      {
        name: "Yuzu Garden",
        description: "Yuzu, mint and sparkling water.",
        price: "€7",
        image: "/images/menu/yuzu.webp",
      },
      {
        name: "Rosemary Tonic",
        description: "Rosemary, lemon and botanical tonic.",
        price: "€8",
        image: "/images/menu/rosemary.webp",
      },
      {
        name: "Hibiscus Cooler",
        description: "Hibiscus tea, citrus and ice.",
        price: "€7",
        image: "/images/menu/hibiscus.webp",
      },
    ],
  },
];

export default function MenuSection() {
  const [selectedItem, setSelectedItem] = useState(menu[0].items[0]);

  return (
<section className="bg-[#eeecdf] px-6 py-12 text-[#26352b] lg:px-16">
  <div className="mx-auto grid max-w-7xl gap-15 md:grid-cols-[450px_1fr] ">
  <div data-aos="fade-up"
     data-aos-duration="3000" className="relative w-full h-[200px] md:w-[450px] md:h-[600px] overflow-hidden rounded-lg bg-[#d6d4c8] mt-15">
  <Image
    src={selectedItem.image}
    alt={selectedItem.name}
    fill
    sizes="(max-width: 767px) 100vw, 50vw"
    className="object-cover"
  />
   </div>
        
        <div data-aos="fade-up"
              data-aos-duration="3000" className=" h-[400px] overflow-y-auto pr-4 mt-15 md:h-[600px] ">
          {menu.map((group) => (
            <div key={group.category} className=" mb-10">
              <h2 className={`${instrumentSerif.className} mb-5  text-3xl font-bold`}>
                {group.category}
              </h2>

              {group.items.map((item) => (
                <button
                  type="button"
                  key={item.name}
                  aria-pressed={selectedItem.name === item.name}
                  onClick={() => setSelectedItem(item)}
                  className={`w-full border-b border-[#d6d4c8] px-3 py-2 text-left transition-colors `}
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3 className={`${geist.className} text-[17px] hover:text-[#7FA35A] transition-colors duration-500 ease-in-out`}>{item.name}</h3>
                    <span className={`${instrumentSerif.className} shrink-0 font-serif text-xl  text-[#94764b]`}>
                      {item.price}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#62675d]">
                    {item.description}
                  </p>
                </button>
              ))}
            </div>
          ))}
        </div>

       
       

      </div>
    </section>
  );
}
