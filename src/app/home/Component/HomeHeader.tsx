// "use client";

// import Image from "next/image";
// import { Instrument_Serif } from "next/font/google";
// import { motion } from "motion/react";
// import BookingCalendar from "./BookingCalendar";

// const instrumentSerif = Instrument_Serif({
//   weight: "400",
//   subsets: ["latin"],
// });

// export default function HeroSection() {
//   return (
//     <section className="relative h-[100svh] w-full overflow-hidden bg-[#16231c]">

//       {/* Background Video */}
//       <video
//         autoPlay
//         muted
//         loop
//         playsInline
//         className="absolute inset-0 h-full w-full object-cover"
//       >
//         <source
//           src="/video/Hotelheader.mp4"
//           type="video/mp4"
//         />
//       </video>

//       {/* Dark Overlay */}
//       <div className="absolute inset-0 bg-black/30" />

//       {/* Center Logo & Hotel Name */}
//       <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-white">

//         {/* Logo Animation */}
//         <motion.div
//           initial={{ opacity: 0, scale: 0.9, y: 15 }}
//           animate={{ opacity: 1, scale: 1, y: 0 }}
//           transition={{
//             duration: 1.5,
//             ease: [0.22, 1, 0.36, 1],
//           }}
//         >
//           <Image
//             src="/image/HotelLogo.png"
//             alt="The Beach Bay"
//             width={130}
//             height={130}
//             priority
//             className="h-auto w-[85px] md:w-[130px]"
//           />
//         </motion.div>

//         {/* Hotel Name Animation */}
//         <motion.h1
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{
//             duration: 1.3,
//             delay: 0.4,
//           }}
//           className={`${instrumentSerif.className} mt-5 text-3xl tracking-[0.12em] md:text-3xl`}
//         >
//          Hotel Sahana Castle
//         </motion.h1>

//         {/* Location */}
//         <motion.p
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ duration: 1.2, delay: 0.8 }}
//           className="mt-4 text-[10px] tracking-[0.5em] md:text-xs"
//         >
          
//         </motion.p>
    
     
//       </div>
 
//     </section>
//   );
// }

"use client";

import Image from "next/image";
import { Instrument_Serif } from "next/font/google";
import { motion } from "motion/react";
import BookingCalendar from "./BookingCalendar";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
});

export default function HeroSection() {
  return (
    <section className="relative h-[100svh] w-full overflow-hidden bg-[#16231c]">

      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source
          src="/video/Hotelheader.mp4"
          type="video/mp4"
        />
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Center Logo & Hotel Name */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 pb-[235px] text-center text-white lg:pb-0">

        {/* Logo Animation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{
            duration: 1.5,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <Image
            src="/image/HotelLogo.png"
            alt="Hotel Sahana Castle"
            width={130}
            height={130}
            priority
            className="h-auto w-[85px] md:w-[130px]"
          />
        </motion.div>

        {/* Hotel Name Animation */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1.3,
            delay: 0.4,
          }}
          className={`${instrumentSerif.className} mt-5 text-3xl tracking-[0.12em]`}
        >
          Hotel Sahana Castle
        </motion.h1>

      </div>

      {/* Bottom Booking Calendar */}
      <div className="absolute inset-x-0 bottom-8 z-20 w-full px-4 sm:px-6">
        <BookingCalendar />
      </div>

    </section>
  );
}