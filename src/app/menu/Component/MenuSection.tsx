"use client";

import Image from "next/image";
import { useState } from "react";
import { Instrument_Serif, Geist } from "next/font/google";
import { motion, AnimatePresence } from "motion/react";

const instrumentSerif = Instrument_Serif({
weight: "400",
subsets: ["latin"],
});

const geist = Geist({
weight: "500",
subsets: ["latin"],
});

const menuReveal = {
  initial: {
    opacity: 0,
    y: 12,
  },

  whileInView: {
    opacity: 1,
    y: 0,
  },

  viewport: {
    once: false,
    amount: 0.50,
  },

  transition: {
    duration: 0.3,
    ease: "easeOut" as const,
  },
};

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
  const [selectedItem, setSelectedItem] = useState(
    menu[0].items[0]
  );

  return (
    <section className="bg-[#eeecdf] px-6 py-12 text-[#26352b] lg:px-16">

      <div className="mx-auto grid max-w-7xl items-start gap-15 md:grid-cols-[450px_1fr]">

        {/* Left Side - Sticky Image */}

        <div className="mt-15 self-start md:sticky md:top-24">

          <motion.div
            initial={{ opacity: 0, scale: 1.02 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.4 }}
            transition={{
              duration: 0.4,
              ease: "easeOut",
            }}
            className="relative mb-15 h-[200px] w-full overflow-hidden rounded-lg bg-[#d6d4c8] md:h-[550px] md:w-[450px]"
          >

            {/* Image Change Animation */}

            <AnimatePresence initial={false}>

              <motion.div
                key={selectedItem.image}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0"
              >

                <Image
                  src={selectedItem.image}
                  alt={selectedItem.name}
                  fill
                  sizes="(max-width: 767px) 100vw, 450px"
                  className="object-cover"
                />

              </motion.div>

            </AnimatePresence>

          </motion.div>

        </div>


        {/* Right Side - Menu Content */}

        <div className="mt-15 min-w-0 pr-4">

          {menu.map((group) => (

            <div key={group.category} className="mb-10">

              {/* Category Heading */}

              <motion.h2
  {...menuReveal}
  viewport={{
    once: false,
    amount: 1,
    margin: "0px 0px -150px 0px",
  }}
  className={`${instrumentSerif.className} mb-5 text-[32px] md:text-[44px] font-normal`}
>
  {group.category}
</motion.h2>


              {group.items.map((item, index) => (

  <motion.button
    key={`${group.category}-${item.name}-${index}`}
    {...menuReveal}
    type="button"
    aria-pressed={selectedItem === item}
    onClick={() => setSelectedItem(item)}
    className="w-full border-b border-[#d6d4c8] px-3 py-1 text-left transition-colors md:py-4"
  >

                  <div className="flex items-start justify-between gap-4">

                    {/* Item Name */}

                    <h3
                      className={`${geist.className} text-[20px] transition-colors duration-500 ease-in-out hover:text-[#7FA35A]`}
                    >
                      {item.name}
                    </h3>


                    {/* Price */}

                    <span
                      className={`${instrumentSerif.className} shrink-0 font-serif text-xl text-[#94764b]`}
                    >
                      {item.price}
                    </span>

                  </div>


                  {/* Description */}

                  <p className="text-xs leading-relaxed text-[#62675d]">
                    {item.description}
                  </p>

                </motion.button>

              ))}

            </div>

          ))}

        </div>

      </div>

    </section>
  );

}