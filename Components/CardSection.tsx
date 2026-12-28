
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

export default function CardSection({
  pathname,
  products = [],
}: CardSectionProps) {
  return (
    <section className="bg-[#eeecdf] px-6 py-12 md:px-12 lg:px-[72px]">

      <div className="mx-auto max-w-[1750px]">

       
        {pathname !== "/journal" && (
          <>
            <h2
            data-aos="fade-up"
              data-aos-duration="3000"
              className={`${geist.className} ${
                pathname === "/events" ? "mb-4" : "mb-12"
              } text-center text-xs font-medium tracking-[0.25em] text-[#62675d]`}
            >
              THE AOMI SHOP
            </h2>

            {pathname === "/events" && (
              <h2 
              data-aos="fade-up"
              data-aos-duration="3000"
              className={`${instrumentSerif.className} mb-8 text-center text-[40px] md:text-[65px] lg:text-[60px] text-[#19251D]`}>
                An evening worth remembering
              </h2>
            )}
          </>
        )}

        
        <div data-aos="fade-up"
              data-aos-duration="1000" className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">

          {products.map((product, index) => (
            <article key={index} className="group">

            
              <div
               data-aos="fade-up"
              data-aos-duration="1000"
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
              </div>

              
              {pathname === "/shop" && (
                <>
                  <p  className={`${geist.className} mt-4 text-xs font-medium uppercase tracking-[0.2em] text-[#C4A46A]`}>
                    {product.productCategory}
                  </p>

                  <h3  className={`${instrumentSerif.className} mt-1 text-3xl leading-tight text-[#16231c] md:text-2xl`}>
                    {product.productName}
                  </h3>

                  <p  className={`${geist.className} mt-2 text-sm font-medium text-[#62675d]`}>
                    {product.productPrice}
                  </p>
                </>
              )}

             
              {pathname === "/events" && (
                <>
                  <h3  className={`${instrumentSerif.className} mt-4 text-3xl leading-tight text-[#16231c] md:text-2xl`}>
                    {product.eventName}
                  </h3>

                  <p  className="mt-3 text-xs leading-relaxed text-[#62675d]">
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

             
              {pathname === "/journal" && (
                <>
                  <div className={`${geist.className} mt-4 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em]`}>

                    <span className="text-[#C4A46A]">
                      {product.journalCategory}
                    </span>

                    <span className="text-[#62675d]">·</span>

                    <span className="text-[#62675d]">
                      {product.journalDuration}
                    </span>

                  </div>

                  <h3 className={`${instrumentSerif.className} mt-4 text-3xl leading-tight text-[#16231c] md:text-2xl`}>
                    {product.journalHeading}
                  </h3>

                  <p className="mt-3 text-xs leading-relaxed text-[#62675d]">
                    {product.journalContent}
                  </p>
                </>
              )}

            </article>
          ))}

        </div>
      </div>
    </section>
  );
}
