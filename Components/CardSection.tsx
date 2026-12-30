
// "use client";

// import Image from "next/image";
// import { Geist, Instrument_Serif } from "next/font/google";


// const instrumentSerif = Instrument_Serif({
//   weight: "400",
//   subsets: ["latin"],
// });

// type CardSectionProps = {
//   pathname: string;
// };

// const geist = Geist({
//   weight: ["400", "500"],
//   subsets: ["latin"],
// });

// const products = [
//   {
//     category: "Ritual Sets",
//     name: "AOMI Matcha Ritual Set",
//     price: "€128",
//     image: "/images/shop/matcha-set.webp",
//   },
//   {
//     category: "Ceramic",
//     name: "AOMI Ceramic Tea Service",
//     price: "€96",
//     image: "/images/shop/ceramic-set.webp",
//   },
//   {
//     category: "Candles",
//     name: "Day to Night Candle",
//     price: "€42",
//     image: "/images/shop/candle.webp",
//   },
//    {
//     category: "Candles",
//     name: "Day to Night Candle",
//     price: "€42",
//     image: "/images/shop/candle.webp",
//   },
//   {
//     category: "Candles",
//     name: "Day to Night Candle",
//     price: "€42",
//     image: "/images/shop/candle.webp",
//   },
//    {
//     category: "Candles",
//     name: "Day to Night Candle",
//     price: "€42",
//     image: "/images/shop/candle.webp",
//   },
// ];



// export default function CardSection({ pathname }: CardSectionProps) {
    

//   return (
//     <section className="bg-[#eeecdf] px-6 py-12 md:px-12 lg:px-[72px]">
//       <div className="mx-auto max-w-[1750px]">


//    {pathname !== "/journal" && (
//        <>
//         {/* Section Heading common */}
//         <h2 className={`${geist.className} ${ pathname === "/events" ? "mb-4" : "mb-12" } text-center text-xs font-medium tracking-[0.25em] text-[#62675d]`}>
//          THE AOMI SHOP
//         </h2>


//          {/*Modified onlyevent*/}
//          {pathname === "/events" && (
//          <h2 className={`${instrumentSerif.className} mb-8 text-center text-[40px] md:text-[65px] lg:text-[60px] font-normal leading-none tracking-[-0.02em] text-[#19251D]`}>
//           An evening worth remembering
//         </h2>
//         )}
//       </>
//        )}



//         {/* Product Cards */}
//         <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
//           {products.map((product) => (
//             <article key={product.name} className="group">
//               {/* Product Image */}
//               <div className={`relative ${ pathname === "/events" ? "h-[400px]" : "aspect-square" } overflow-hidden rounded-md bg-[#d6d4c8]`}>
//                 <Image
//                   src={product.image}
//                   alt={product.name}
//                   fill
//                   sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
//                   className="object-cover transition-transform duration-500 group-hover:scale-105"
//                 />
//               </div>


//             {pathname === "/shop" && (
//              <>
//               {/* Product Category */}
//               <p className={`${geist.className} mt-4 text-xs font-medium uppercase tracking-[0.2em] text-[#C4A46A]`}>
//                 {product.category}
//               </p>
//               {/* Product Name */}
//               <h3 className={`${instrumentSerif.className} mt-1 text-3xl leading-tight text-[#16231c] md:text-2xl`}>
//                 {product.name}
//               </h3>
//               {/* Product Price */}
//               <p className={`${geist.className} mt-2 text-sm font-medium text-[#62675d]`}>
//                 {product.price}
//               </p>
//             </>
//             )}



//               {/*modified only Event*/}
//             {pathname === "/journal" && (
//             <div className={`${geist.className} mt-4 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em]`}>
//             <span className="text-[#C4A46A]">DESIGN</span>
//             <span className="text-[#62675d]">·</span>
//             <span className="text-[#62675d]">6 MIN READ</span></div>
//             )}


//             {(pathname === "/events" || pathname === "/journal") && (
//               <>
//               <h3 className={`${instrumentSerif.className} mt-4 text-3xl leading-tight text-[#16231c] md:text-2xl`}>
//                 {product.name}
//               </h3>
//               <p className="mt-3 text-xs leading-relaxed text-[#62675d]">
//                A long table under the canopy. Seasonal green plates, paired drinks and candlelight for up to twenty.
//               </p>
//              </>
//             )}
//               {pathname === "/events" && (
//               <a href="/enquiry" className="mt-3 group inline-flex items-center gap-3 text-[14px] font-medium tracking-[0.15em] text-[#B49A65] transition-colors duration-300 hover:text-[#7FA35A]">
//               ENQUIRE
//              <span className="transition-transform duration-300 group-hover:translate-x-1"> → </span></a>
//               )}




//             </article>
//           ))}
//         </div>

//       </div>
//     </section>
//   );
// }

"use client";

import Image from "next/image";
import { Geist, Instrument_Serif } from "next/font/google";
import { motion, type Variants } from "motion/react";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
});

const geist = Geist({
  weight: ["400", "500"],
  subsets: ["latin"],
});

type CardItem = {
  image: string;

  
  productName?: string;
  productCategory?: string;
  productPrice?: string;


  eventName?: string;
  eventContent?: string;


  journalCategory?: string;
  journalDuration?: string;
  journalHeading?: string;
  journalContent?: string;
};

type CardSectionProps = {
  pathname: string;
  products: CardItem[];
};

const cardContainer: Variants = {
  hidden: {},

  visible: (index: number) => ({
    transition: {
      delayChildren: (index % 3) * 0.15,
      staggerChildren: 0.05,
    },
  }),
};


// Text Animation

const textReveal: Variants = {
  hidden: {
    opacity: 0,
    y: 12,
  },

  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut",
    },
  },
};

const eventCardReveal: Variants = {
  hidden: {
    opacity: 0,
    y: 22,
  },

  visible: (index: number) => ({
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.5,
      delay: (index % 3) * 0.15,
      ease: "easeOut",
    },
  }),
};
// Image Animation

const imageReveal: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
    scale: 1.02,
  },

  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

export default function CardSection({
  pathname,
  products = [],
}: CardSectionProps) {

  return (
    <section className="bg-[#eeecdf] px-6 py-12 md:px-12 lg:px-[72px]">

      <div className="mx-auto max-w-[1750px] mt-16">

        {/* Section Heading */}

        {pathname !== "/journal" && (

          <motion.div
            variants={cardContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
          >

            <motion.h2
              variants={textReveal}
              className={`${geist.className} ${
                pathname === "/events" ? "mb-4" : "mb-13"
              } text-center text-xs font-medium tracking-[0.25em] text-[#62675d]`}
            >
              THE AOMI SHOP
            </motion.h2>


            {pathname === "/events" && (

              <motion.h2
  initial={{ opacity: 0, y: 12 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{
    once: false,
    amount: 0.5,
    margin: "0px 0px -100px 0px",
  }}
  transition={{
    duration: 0.5,
    delay: 0.1,
    ease: "easeOut",
  }}
  className={`${instrumentSerif.className} mb-8 text-center text-[40px] md:text-[65px] lg:text-[60px] text-[#19251D]`}
>
  An evening worth remembering
</motion.h2>

            )}

          </motion.div>

        )}


        {/* Cards Grid */}

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">

          {products.map((product, index) => (

          <motion.article
  key={index}
  custom={index}
  variants={
    pathname === "/events"
      ? eventCardReveal
      : cardContainer
  }
  initial="hidden"
  whileInView="visible"
  viewport={{ once: false, amount: 0.15 }}
  className="group"
>

              {/* Card Image */}

              <motion.div
  variants={
    pathname === "/events"
      ? undefined
      : imageReveal
  }
  className={`relative ${
    pathname === "/events"
      ? "h-[400px]"
      : "aspect-square"
  } overflow-hidden rounded-md bg-[#d6d4c8]`}
>

                <Image
                  src={product.image}
                  alt={
                    product.productName ||
                    product.eventName ||
                    product.journalHeading ||
                    "Card image"
                  }
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

              </motion.div>


              {/* Shop Page */}

              {pathname === "/shop" && (

                <>

                  <motion.p
                    variants={textReveal}
                    className={`${geist.className} mt-4 text-xs font-medium uppercase tracking-[0.2em] text-[#C4A46A]`}
                  >
                    {product.productCategory}
                  </motion.p>


                  <motion.h3
                    variants={textReveal}
                    className={`${instrumentSerif.className} mt-1 text-3xl leading-tight text-[#16231c] md:text-2xl`}
                  >
                    {product.productName}
                  </motion.h3>


                  <motion.p
                    variants={textReveal}
                    className={`${geist.className} mt-2 text-sm font-medium text-[#62675d]`}
                  >
                    {product.productPrice}
                  </motion.p>

                </>

              )}


              {/* Events Page */}

              {pathname === "/events" && (
               <>
    <h3
      className={`${instrumentSerif.className} mt-4 text-3xl leading-tight text-[#16231c] md:text-2xl`}
    >
      {product.eventName}
    </h3>

    <p className="mt-3 text-xs leading-relaxed text-[#62675d]">
      {product.eventContent}
    </p>

    <a
      href="/enquiry"
      className="group mt-3 inline-flex items-center gap-3 text-[14px] font-medium tracking-[0.15em] text-[#B49A65] transition-colors duration-300 hover:text-[#7FA35A]"
    >
      ENQUIRE

      <span className="transition-transform duration-300 group-hover:translate-x-1">
        →
      </span>
    </a>
  </>
)}

              {/* Journal Page */}

              {pathname === "/journal" && (

                <>

                  <motion.div
                    variants={textReveal}
                    className={`${geist.className} mt-4 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em]`}
                  >

                    <span className="text-[#C4A46A]">
                      {product.journalCategory}
                    </span>

                    <span className="text-[#62675d]">
                      ·
                    </span>

                    <span className="text-[#62675d]">
                      {product.journalDuration}
                    </span>

                  </motion.div>


                  <motion.h3
                    variants={textReveal}
                    className={`${instrumentSerif.className} mt-4 text-3xl leading-tight text-[#16231c] md:text-2xl`}
                  >
                    {product.journalHeading}
                  </motion.h3>


                  <motion.p
                    variants={textReveal}
                    className="mt-3 text-xs leading-relaxed text-[#62675d]"
                  >
                    {product.journalContent}
                  </motion.p>

                </>

              )}

            </motion.article>

          ))}

        </div>

      </div>

    </section>
  );
}