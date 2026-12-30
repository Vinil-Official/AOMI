"use client";
// import {
//   fadeUp,
//   imageReveal,
// } from "../../../../Animation/Animations";
import Link from "next/link";
import { Instrument_Serif } from "next/font/google";
import { motion, type Variants } from "motion/react";
import SectionHandle from "../../../../Components/Section"


const containerVariants: Variants = {
  hidden: {},

  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 15,
  },

  visible: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};
const instrumentSerif = Instrument_Serif({
weight: "400",
subsets: ["latin"],
});
const rooms = [
  {
    id: "01",
    name: "AOMI Lounge",
    video: "https://framerusercontent.com/assets/wfHLnnXVcOeWQNO1bayhIkKkqI.mp4",
    description:
      "The social heart of the house. Long tables, green plates and ceremonial matcha by day. After dark it becomes AOMI Afterglow, a candlelit botanical bar.",
    day: "Matcha, green kitchen, slow lunches.",
    night: "Botanical bar, music, late tables.",
  },
  {
    id: "02",
    name: "AOMI Still",
    video: "https://framerusercontent.com/assets/wtLO0cXCYrMrtuvyYmK2cMcNSa8.mp4",
    description:
      "A water led room built for tea rituals. Soft sound, soft light and a slower clock, for guests who want the atmosphere to do less and mean more.",
    day: "Tea flights, quiet pours.",
    night: "Candle ceremonies, low light.",
  },
  {
    id: "03",
    name: "AOMI Grove",
    video: "https://framerusercontent.com/assets/Xca5Wz96RT2Xg9TH35dpK7f7QK4.mp4",
    description:
      "A green room for focused work. Long cedar tables, book walls and private corners for teams, founders and creative groups who want work to feel considered.",
    day: "Work club, meetings.",
    night: "Private dinners, salons.",
  },
];

export default function Header2() {

  return (
    <section className="bg-[#eeecdf] py-16 text-[#30362d] lg:py-24">
  <SectionHandle>
    <div className="w-full">

        
       <motion.div
       variants={containerVariants}
       initial="hidden"
       whileInView="visible"
       viewport={{ once: false, amount: 0.3 }}
       className="mx-auto mt-[20px]   mb-16 max-w-3xl text-center md:mb-24 lg:h-64">
  {/* Subtitle */}
  <p

    className="mb-10 text-xs tracking-[0.28em]"
  >
    THREE ROOMS, ONE RHYTHM
  </p>

  {/* Heading */}
  <motion.h2
    variants={fadeUp}
    className={`${instrumentSerif.className} text-4xl mt-6  leading-tight md:text-5xl lg:text-6xl`}
  >
    Nothing themed, nothing rebuilt
  </motion.h2>

  {/* Description */}
  <motion.p
    variants={fadeUp}
    className="mx-auto mt-6 max-w-xl text-xl leading-relaxed text-[#62675d] md:text-xl"
  >
    The same architecture simply lives three different lives across the
    day. Water, stone, cedar and light do the work that styling usually
    pretends to.
  </motion.p>

</motion.div>





  

        <div  className="space-y-16 md:space-y-24">

          {rooms.map((room, index) => (
            <article
              key={room.id}
              className="grid items-center gap-8 md:grid-cols-2 md:gap-16 lg:gap-24 "  >            
              <div className={`aspect-[19/20] overflow-hidden rounded-sm ${ index % 2 === 1 ? "md:order-2" : "md:order-1" }`}>
              <motion.video
              src={room.video}
              autoPlay
              loop
              muted
              playsInline
              initial={{
              opacity: 0,
              y: 60,
              scale: 1.08,
              filter: "blur(8px)",}}
              whileInView={{
              opacity: 1,
              y: 0,
              scale: 1,
              filter: "blur(0px)", }}
              viewport={{
              once: false,
              amount: 0.2, }}
              transition={{
              duration: 1.4,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1], }}
              className="h-full w-full object-cover"/></div>

            <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
            className={`w-full max-w-[450px] ${
            index % 2 === 1
            ? "md:order-1"
            : "md:order-2 lg:-translate-x-13 lg:-translate-y-16"}`}>

  {/* Room Number */}
  <motion.p
    variants={fadeUp}
    className="mb-4 text-xs tracking-[0.22em] text-[#a48754]"
  >
    ROOM {room.id}
  </motion.p>


  {/* Room Heading */}
  <motion.h3
    variants={fadeUp}
    className={`${instrumentSerif.className} mb-5 font-serif text-4xl md:text-5xl`}
  >
    {room.name}
  </motion.h3>


  {/* Description */}
  <motion.p
    variants={fadeUp}
    className="text-2xl leading-relaxed text-[#62675d]"
  >
    {room.description}
  </motion.p>


  {/* Day and Night Section */}
  <motion.div
    variants={fadeUp}
    className="mt-7 grid grid-cols-2 gap-5"
  >

    <div>
      <h4 className="mb-2 text-xs tracking-widest text-[#78866a]">
        BY DAY
      </h4>

      <p className="text-sm leading-relaxed">
        {room.day}
      </p>
    </div>


    <div>
      <h4 className="mb-2 text-xs tracking-widest text-[#a48754]">
        AFTER DARK
      </h4>

      <p className="text-sm leading-relaxed">
        {room.night}
      </p>
    </div>

  </motion.div>



  {/* Reserve Link */}
  <motion.div variants={fadeUp}>
    <Link
      href="/reserve"
      className="mt-8 inline-block text-xs font-medium tracking-widest text-[#94764b] transition-colors hover:text-[#30362d]"
    >
      RESERVE THIS ROOM →
    </Link>
  </motion.div>

</motion.div>

            </article>
          ))}

        </div>

      </div>
  </SectionHandle>



    </section>
  );
}