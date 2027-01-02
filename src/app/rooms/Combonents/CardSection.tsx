// "use client";
// // import {
// //   fadeUp,
// //   imageReveal,
// // } from "../../../../Animation/Animations";
// import Link from "next/link";
// import { Instrument_Serif } from "next/font/google";
// import { motion, type Variants } from "motion/react";
// import SectionHandle from "../../../../Components/Section"


// const containerVariants: Variants = {
//   hidden: {},

//   visible: {
//     transition: {
//       staggerChildren: 0.15,
//     },
//   },
// };

// const fadeUp: Variants = {
//   hidden: {
//     opacity: 0,
//     y: 15,
//   },

//   visible: {
//     opacity: 1,
//     y: 0,

//     transition: {
//       duration: 0.8,
//       ease: "easeOut",
//     },
//   },
// };
// const instrumentSerif = Instrument_Serif({
// weight: "400",
// subsets: ["latin"],
// });
// const rooms = [
//   {
//     id: "01",
//     name: "AOMI Lounge",
//     video: "https://framerusercontent.com/assets/wfHLnnXVcOeWQNO1bayhIkKkqI.mp4",
//     description:
//       "The social heart of the house. Long tables, green plates and ceremonial matcha by day. After dark it becomes AOMI Afterglow, a candlelit botanical bar.",
//     day: "Matcha, green kitchen, slow lunches.",
//     night: "Botanical bar, music, late tables.",
//   },
//   {
//     id: "02",
//     name: "AOMI Still",
//     video: "https://framerusercontent.com/assets/wtLO0cXCYrMrtuvyYmK2cMcNSa8.mp4",
//     description:
//       "A water led room built for tea rituals. Soft sound, soft light and a slower clock, for guests who want the atmosphere to do less and mean more.",
//     day: "Tea flights, quiet pours.",
//     night: "Candle ceremonies, low light.",
//   },
//   {
//     id: "03",
//     name: "AOMI Grove",
//     video: "https://framerusercontent.com/assets/Xca5Wz96RT2Xg9TH35dpK7f7QK4.mp4",
//     description:
//       "A green room for focused work. Long cedar tables, book walls and private corners for teams, founders and creative groups who want work to feel considered.",
//     day: "Work club, meetings.",
//     night: "Private dinners, salons.",
//   },
// ];

// export default function Header2() {

//   return (
//     <section className="bg-[#eeecdf] py-16 text-[#30362d] lg:py-24">
//   <SectionHandle>
//     <div className="w-full">

        
//        <motion.div
//        variants={containerVariants}
//        initial="hidden"
//        whileInView="visible"
//        viewport={{ once: false, amount: 0.3 }}
//        className="mx-auto mt-[20px]   mb-16 max-w-3xl text-center md:mb-24 lg:h-64">
//   {/* Subtitle */}
//   <p

//     className="mb-10 text-xs tracking-[0.28em]"
//   >
//     THREE ROOMS, ONE RHYTHM
//   </p>

//   {/* Heading */}
//   <motion.h2
//     variants={fadeUp}
//     className={`${instrumentSerif.className} text-4xl mt-6  leading-tight md:text-5xl lg:text-6xl`}
//   >
//     Nothing themed, nothing rebuilt
//   </motion.h2>

//   {/* Description */}
//   <motion.p
//     variants={fadeUp}
//     className="mx-auto mt-6 max-w-xl text-xl leading-relaxed text-[#62675d] md:text-xl"
//   >
//     The same architecture simply lives three different lives across the
//     day. Water, stone, cedar and light do the work that styling usually
//     pretends to.
//   </motion.p>

// </motion.div>





  

//         <div  className="space-y-16 md:space-y-24">

//           {rooms.map((room, index) => (
//             <article
//               key={room.id}
//               className="grid items-center gap-8 md:grid-cols-2 md:gap-16 lg:gap-24 "  >            
//               <div className={`aspect-[19/20] overflow-hidden rounded-sm ${ index % 2 === 1 ? "md:order-2" : "md:order-1" }`}>
//               <motion.video
//               src={room.video}
//               autoPlay
//               loop
//               muted
//               playsInline
//               initial={{
//               opacity: 0,
//               y: 60,
//               scale: 1.08,
//               filter: "blur(8px)",}}
//               whileInView={{
//               opacity: 1,
//               y: 0,
//               scale: 1,
//               filter: "blur(0px)", }}
//               viewport={{
//               once: false,
//               amount: 0.2, }}
//               transition={{
//               duration: 1.4,
//               delay: 0.1,
//               ease: [0.22, 1, 0.36, 1], }}
//               className="h-full w-full object-cover"/></div>

//             <motion.div
//             variants={containerVariants}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: false, amount: 0.2 }}
//             className={`w-full max-w-[450px] ${
//             index % 2 === 1
//             ? "md:order-1"
//             : "md:order-2 lg:-translate-x-13 lg:-translate-y-16"}`}>

//   {/* Room Number */}
//   <motion.p
//     variants={fadeUp}
//     className="mb-4 text-xs tracking-[0.22em] text-[#a48754]"
//   >
//     ROOM {room.id}
//   </motion.p>


//   {/* Room Heading */}
//   <motion.h3
//     variants={fadeUp}
//     className={`${instrumentSerif.className} mb-5 font-serif text-4xl md:text-5xl`}
//   >
//     {room.name}
//   </motion.h3>


//   {/* Description */}
//   <motion.p
//     variants={fadeUp}
//     className="text-2xl leading-relaxed text-[#62675d]"
//   >
//     {room.description}
//   </motion.p>


//   {/* Day and Night Section */}
//   <motion.div
//     variants={fadeUp}
//     className="mt-7 grid grid-cols-2 gap-5"
//   >

//     <div>
//       <h4 className="mb-2 text-xs tracking-widest text-[#78866a]">
//         BY DAY
//       </h4>

//       <p className="text-sm leading-relaxed">
//         {room.day}
//       </p>
//     </div>


//     <div>
//       <h4 className="mb-2 text-xs tracking-widest text-[#a48754]">
//         AFTER DARK
//       </h4>

//       <p className="text-sm leading-relaxed">
//         {room.night}
//       </p>
//     </div>

//   </motion.div>



//   {/* Reserve Link */}
//   <motion.div variants={fadeUp}>
//     <Link
//       href="/reserve"
//       className="mt-8 inline-block text-xs font-medium tracking-widest text-[#94764b] transition-colors hover:text-[#30362d]"
//     >
//       RESERVE THIS ROOM →
//     </Link>
//   </motion.div>

// </motion.div>

//             </article>
//           ))}

//         </div>

//       </div>
//   </SectionHandle>



//     </section>
//   );
// }
"use client";

import Link from "next/link";
import { Geist, Instrument_Serif } from "next/font/google";
import { motion, type Variants, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Building2,
  Coffee,
  DoorOpen,
  Layers,
  Sun,
  Tag,
  UserRound,
  WashingMachine,
  Waves,
  Wifi,
  type LucideIcon,
} from "lucide-react";
import SectionHandle from "../../../../Components/Section";

const geist = Geist({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
});

type Amenity = {
  label: string;
  icon: LucideIcon;
};

type Room = {
  id: string;
  name: string;
  video: string;
  price: number;
  occupancy: string;
  roomCount: string;
  floor: string;
  view: string;
  description: string[];
  amenities: Amenity[];
};

const commonAmenities: Amenity[] = [
  { label: "F&B offer: 5%", icon: Tag },
  { label: "Breakfast included", icon: Coffee },
  { label: "Balcony", icon: DoorOpen },
  { label: "Free WiFi", icon: Wifi },
  { label: "Infinity pool", icon: Waves },
  { label: "Laundry service", icon: WashingMachine },
];

// Demonstration data. Confirm hotel tariffs, availability, room features,
// descriptions and media before publishing.
const rooms: Room[] = [
  {
    id: "01",
    name: "Economy",
    video: "https://framerusercontent.com/assets/wfHLnnXVcOeWQNO1bayhIkKkqI.mp4",
    price: 3000,
    occupancy: "Single occupancy",
    roomCount: "2 rooms",
    floor: "1st & 2nd floor",
    view: "Sunset view",
    description: [
      "The Economy Rooms offer a welcoming setting for guests visiting Kanyakumari for sightseeing, holidays or a short stay.",
      "Unwind after a day of exploration and enjoy a comfortable space designed for a relaxed stay.",
    ],
    amenities: commonAmenities,
  },
  {
    id: "02",
    name: "Deluxe",
    video: "https://framerusercontent.com/assets/wtLO0cXCYrMrtuvyYmK2cMcNSa8.mp4",
    price: 4500,
    occupancy: "Double occupancy",
    roomCount: "4 rooms",
    floor: "2nd floor",
    view: "City view",
    description: [
      "The Deluxe Room brings together contemporary comfort and a warm, understated interior.",
      "A welcoming retreat for travellers who appreciate thoughtful details and a little more space.",
    ],
    amenities: commonAmenities,
  },
  {
    id: "03",
    name: "Suite",
    video: "https://framerusercontent.com/assets/Xca5Wz96RT2Xg9TH35dpK7f7QK4.mp4",
    price: 6500,
    occupancy: "Double occupancy",
    roomCount: "2 rooms",
    floor: "3rd floor",
    view: "Sunset view",
    description: [
      "Enjoy a quieter pace in a refined suite arranged for relaxation and memorable stays.",
      "The spacious setting offers a comfortable place to return to after exploring Kanyakumari.",
    ],
    amenities: commonAmenities,
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

function RoomCard({ room, index }: { room: Room; index: number }) {
  const reduceMotion = useReducedMotion();
  const reverse = index % 2 === 1;

  const details = [
    { label: room.occupancy, icon: UserRound },
    { label: room.roomCount, icon: Building2 },
    { label: room.floor, icon: Layers },
    { label: room.view, icon: Sun },
  ];

  return (
    <article
      className={`grid min-w-0 items-center gap-8 lg:gap-12 xl:gap-20 ${
        reverse
          ? "lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.15fr)]"
          : "lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.9fr)]"
      }`}
    >
      {/* Media, price and amenities belong to the same column. */}
      
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: reduceMotion ? 0 : 0.8, ease: "easeOut" }}
        className={`min-w-0 ${reverse ? "lg:order-2" : "lg:order-1"}`}
      >
        <div className="group relative aspect-[4/3] w-full overflow-hidden bg-[#e3ddd2]">
          <video
            src={room.video}
            autoPlay={!reduceMotion}
            controls={!!reduceMotion}
            loop
            muted
            playsInline
            preload="metadata"
            aria-label={room.name + " presentation"}
            className="absolute inset-0 block h-full w-full object-cover transition-transform duration-[1200ms] ease-in-out group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none"
          />
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs font-medium uppercase tracking-[0.06em] text-[#66645f] sm:mt-8 sm:text-sm">
          <p className="flex flex-wrap items-baseline gap-x-2">
            <strong className="text-xl font-semibold tracking-normal text-[#16231c] sm:text-2xl">
              ₹ {room.price.toLocaleString("en-IN")}
            </strong>
            <span>/ night (incl. taxes)</span>
          </p>
          {details.slice(0, 2).map(({ label, icon: Icon }) => (
            <span key={label} className="inline-flex items-center gap-2">
              <Icon size={15} strokeWidth={1.4} aria-hidden="true" />
              {label}
            </span>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium uppercase tracking-[0.06em] text-[#66645f] sm:text-sm">
          {details.slice(2).map(({ label, icon: Icon }) => (
            <span key={label} className="inline-flex items-center gap-2">
              <Icon size={15} strokeWidth={1.4} aria-hidden="true" />
              {label}
            </span>
          ))}
        </div>

        <ul className="mt-5 flex flex-wrap gap-2.5">
          {room.amenities.map(({ label, icon: Icon }) => (
            <li
              key={label}
              className="inline-flex min-h-10 items-center gap-2 border border-[#d7d3cc] px-3 py-2 text-xs font-medium uppercase tracking-[0.05em] text-[#66645f] transition-colors hover:border-[#a48754] hover:bg-[#f1ede6]"
            >
              <Icon size={15} strokeWidth={1.4} aria-hidden="true" />
              {label}
            </li>
          ))}
        </ul>
      </motion.div>

      {/* Description column; alternating layout on desktop. */}
      <motion.div
        variants={containerVariants}
        initial={reduceMotion ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: false, amount: 0.2 }}
        className={`min-w-0 w-full ${reverse ? "lg:order-1" : "lg:order-2"}`}
      >
        <motion.h3
          variants={reduceMotion ? undefined : fadeUp}
          className="mb-5 text-xl font-semibold uppercase tracking-[0.04em] text-[#16231c] sm:mb-6 sm:text-2xl"
        >
          {room.name}
        </motion.h3>

        <div className="space-y-4">
          {room.description.map((paragraph, i) => (
            <motion.p
              key={i}
              variants={reduceMotion ? undefined : fadeUp}
              className="text-base leading-[1.75] text-[#343630] sm:text-lg xl:text-xl"
            >
              {paragraph}
            </motion.p>
          ))}
        </div>

        <motion.div variants={reduceMotion ? undefined : fadeUp}>
          <Link
            href="/reserve"
            className="mt-7 inline-flex items-center gap-3 border-b border-[#a48754] pb-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#94764b] transition-colors hover:text-[#16231c]"
          >
            Reserve this room
            <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </motion.div>
      </motion.div>
    </article>
  );
}

export default function Header2() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className={`${geist.className} bg-[#faf8f3] py-16 text-[#30362d] lg:py-24`}
    >
      <SectionHandle>
        {/* Introduction Section */}
        <motion.div
          variants={containerVariants}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
          className="mx-auto mt-5 mb-16 max-w-3xl text-center md:mb-24"
        >
          <motion.p
            variants={reduceMotion ? undefined : fadeUp}
            className="mb-10 text-xs tracking-[0.28em]"
          >
            THREE ROOMS, ONE RHYTHM
          </motion.p>

          <motion.h2
            variants={reduceMotion ? undefined : fadeUp}
            className={`${instrumentSerif.className} mt-6 text-4xl leading-tight md:text-5xl lg:text-6xl`}
          >
            Nothing themed, nothing rebuilt
          </motion.h2>

          <motion.p
            variants={reduceMotion ? undefined : fadeUp}
            className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-[#62675d] md:text-xl"
          >
            The same architecture simply lives three different
            lives across the day. Water, stone, cedar and light
            do the work that styling usually pretends to.
          </motion.p>
        </motion.div>

        {/* Room Cards */}
        <div className="w-full min-w-0 space-y-16 lg:space-y-28">
          {rooms.map((room, index) => (
            <RoomCard key={room.id} room={room} index={index} />
          ))}
        </div>
      </SectionHandle>
    </section>
  );
}
