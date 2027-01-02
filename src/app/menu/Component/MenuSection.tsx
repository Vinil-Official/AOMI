// "use client";

// import Image from "next/image";
// import { useState } from "react";
// import { Instrument_Serif, Geist } from "next/font/google";
// import { motion, AnimatePresence } from "motion/react";

// const instrumentSerif = Instrument_Serif({
// weight: "400",
// subsets: ["latin"],
// });

// const geist = Geist({
// weight: "500",
// subsets: ["latin"],
// });

// const menuReveal = {
//   initial: {
//     opacity: 0,
//     y: 12,
//   },

//   whileInView: {
//     opacity: 1,
//     y: 0,
//   },

//   viewport: {
//     once: false,
//     amount: 0.50,
//   },

//   transition: {
//     duration: 0.3,
//     ease: "easeOut" as const,
//   },
// };

// const menu = [
//   {
//     category: "Matcha & Tea",
//     items: [
//       {
//         name: "Ceremonial Matcha",
//         description: "Stone milled, whisked to a clean green foam.",
//         price: "€7",
//         image: "/images/menu/matcha.webp",
//       },
//       {
//         name: "Hojicha Latte",
//         description: "Roasted green tea, oat milk, a little cedar warmth.",
//         price: "€6",
//         image: "/images/menu/hojicha.webp",
//       },
//       {
//         name: "Cold Brew Sencha",
//         description: "Slow steeped overnight, bright and grassy.",
//         price: "€5",
//         image: "/images/menu/sencha.webp",
//       },
//       {
//         name: "Genmaicha Pot",
//         description: "Green tea and toasted rice, served for two.",
//         price: "€8",
//         image: "/images/menu/genmaicha.webp",
//       },
//     ],
//   },
//   {   
//     category: "Botanical Drinks",
//     items: [
//       {
//         name: "Yuzu Garden",
//         description: "Yuzu, mint and sparkling water.",
//         price: "€7",
//         image: "/images/menu/yuzu.webp",
//       },
//       {
//         name: "Rosemary Tonic",
//         description: "Rosemary, lemon and botanical tonic.",
//         price: "€8",
//         image: "/images/menu/rosemary.webp",
//       },
//       {
//         name: "Hibiscus Cooler",
//         description: "Hibiscus tea, citrus and ice.",
//         price: "€7",
//         image: "/images/menu/hibiscus.webp",
//       },
//       {
//         name: "Yuzu Garden",
//         description: "Yuzu, mint and sparkling water.",
//         price: "€7",
//         image: "/images/menu/yuzu.webp",
//       },
//       {
//         name: "Rosemary Tonic",
//         description: "Rosemary, lemon and botanical tonic.",
//         price: "€8",
//         image: "/images/menu/rosemary.webp",
//       },
//       {
//         name: "Hibiscus Cooler",
//         description: "Hibiscus tea, citrus and ice.",
//         price: "€7",
//         image: "/images/menu/hibiscus.webp",
//       },
//     ],
    
//   },
// ];


// export default function MenuSection() {
//   const [selectedItem, setSelectedItem] = useState(
//     menu[0].items[0]
//   );

//   return (
//     <section className="bg-[#eeecdf] px-6 py-12 text-[#26352b] lg:px-16">

//       <div className="mx-auto grid max-w-7xl items-start gap-15 md:grid-cols-[450px_1fr]">

//         {/* Left Side - Sticky Image */}

//         <div className="mt-15 self-start md:sticky md:top-24">

//           <motion.div
//             initial={{ opacity: 0, scale: 1.02 }}
//             whileInView={{ opacity: 1, scale: 1 }}
//             viewport={{ once: false, amount: 0.4 }}
//             transition={{
//               duration: 0.4,
//               ease: "easeOut",
//             }}
//             className="relative mb-15 h-[200px] w-full overflow-hidden rounded-lg bg-[#d6d4c8] md:h-[550px] md:w-[450px]"
//           >

//             {/* Image Change Animation */}

//             <AnimatePresence initial={false}>

//               <motion.div
//                 key={selectedItem.image}
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 exit={{ opacity: 0 }}
//                 transition={{ duration: 0.5 }}
//                 className="absolute inset-0"
//               >

//                 <Image
//                   src={selectedItem.image}
//                   alt={selectedItem.name}
//                   fill
//                   sizes="(max-width: 767px) 100vw, 450px"
//                   className="object-cover"
//                 />

//               </motion.div>

//             </AnimatePresence>

//           </motion.div>

//         </div>


//         {/* Right Side - Menu Content */}

//         <div className="mt-15 min-w-0 pr-4">

//           {menu.map((group) => (

//             <div key={group.category} className="mb-10">

//               {/* Category Heading */}

//               <motion.h2
//   {...menuReveal}
//   viewport={{
//     once: false,
//     amount: 1,
//     margin: "0px 0px -150px 0px",
//   }}
//   className={`${instrumentSerif.className} mb-5 text-[32px] md:text-[44px] font-normal`}
// >
//   {group.category}
// </motion.h2>


//               {group.items.map((item, index) => (

//   <motion.button
//     key={`${group.category}-${item.name}-${index}`}
//     {...menuReveal}
//     type="button"
//     aria-pressed={selectedItem === item}
//     onClick={() => setSelectedItem(item)}
//     className="w-full border-b border-[#d6d4c8] px-3 py-1 text-left transition-colors md:py-4"
//   >

//                   <div className="flex items-start justify-between gap-4">

//                     {/* Item Name */}

//                     <h3
//                       className={`${geist.className} text-[20px] transition-colors duration-500 ease-in-out hover:text-[#7FA35A]`}
//                     >
//                       {item.name}
//                     </h3>


//                     {/* Price */}

//                     <span
//                       className={`${instrumentSerif.className} shrink-0 font-serif text-xl text-[#94764b]`}
//                     >
//                       {item.price}
//                     </span>

//                   </div>


//                   {/* Description */}

//                   <p className="text-xs leading-relaxed text-[#62675d]">
//                     {item.description}
//                   </p>

//                 </motion.button>

//               ))}

//             </div>

//           ))}

//         </div>

//       </div>

//     </section>
//   );

// }

"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { Geist, Instrument_Serif } from "next/font/google";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const serif = Instrument_Serif({ weight: "400", subsets: ["latin"] });
const geist = Geist({ weight: ["400", "500", "600"], subsets: ["latin"] });

type MenuItem = {
  id: string;
  name: string;
  price: number;
  badge: string;
  description: string;
  pairing: string;
  image?: string | StaticImageData;
  photoIndex: number;
};

type MenuCategory = {
  id: string;
  label: string;
  items: MenuItem[];
};

// Sample menu. Replace prices, descriptions, dietary labels and photos
// with the hotel's approved menu before publication.
const menu: MenuCategory[] = [
  {
    id: "coastal",
    label: "Coastal Catch",
    items: [
      { id: "sea-bass", name: "Seared Kanyakumari Sea Bass", price: 1850, badge: "Line-caught · Gluten free", description: "Crisp-skinned local sea bass over smoked coconut velouté, charred shallots, and fresh curry leaf oil.", pairing: "Chilled Chenin Blanc", photoIndex: 0 },
      { id: "prawns", name: "Charred Malabar Tiger Prawns", price: 1650, badge: "Coastal", description: "Tellicherry peppercorn glaze, pickled green mango, and toasted sesame butter.", pairing: "Citrus cooler", photoIndex: 1 },
      { id: "bisque", name: "Triveni Crab & Saffron Bisque", price: 1150, badge: "Signature", description: "Hand-picked crab, aged coconut cream, and warm brioche soldiers.", pairing: "Warm sourdough", photoIndex: 2 },
      { id: "snapper", name: "Banana-Leaf Baked Red Snapper", price: 1750, badge: "Gluten free", description: "Crushed coriander seed, tamarind jus, and steamed red matta rice.", pairing: "Fresh lime soda", photoIndex: 3 },
      { id: "squid", name: "Crisp Squid & Curry Leaf", price: 980, badge: "Small plate", description: "Light rice-flour crust, roasted garlic aioli, and charred lime.", pairing: "Ginger cooler", photoIndex: 4 },
    ],
  },
  {
    id: "heritage",
    label: "Heritage Plates",
    items: [
      { id: "chicken-curry", name: "Chettinad Chicken Curry", price: 850, badge: "Heritage", description: "Slow-cooked chicken, roasted regional spices, and fragrant rice.", pairing: "Steamed rice", photoIndex: 5 },
      { id: "tamarind-curry", name: "Tamarind Vegetable Curry", price: 620, badge: "Vegetarian", description: "Seasonal vegetables simmered with tamarind, coconut, and curry leaves.", pairing: "Soft appam", photoIndex: 6 },
      { id: "biryani", name: "Seeraga Samba Lamb Biryani", price: 1150, badge: "Signature", description: "Aromatic rice, tender lamb, whole spices, and cooling raita.", pairing: "Cucumber raita", photoIndex: 7 },
      { id: "paneer-fry", name: "Black Pepper Paneer Fry", price: 690, badge: "Vegetarian", description: "Golden paneer tossed with crushed pepper, shallots, and herbs.", pairing: "Mint chutney", photoIndex: 8 },
      { id: "stew", name: "Coastal Coconut Vegetable Stew", price: 650, badge: "Vegetarian", description: "A gentle coconut broth with garden vegetables and fragrant spices.", pairing: "Fresh appam", photoIndex: 9 },
    ],
  },
  {
    id: "grill",
    label: "Wood-fired & Grill",
    items: [
      { id: "grilled-fish", name: "Charcoal Grilled Fish", price: 1550, badge: "Wood-fired", description: "Fresh fish finished over charcoal with lemon and herb butter.", pairing: "Grilled vegetables", photoIndex: 10 },
      { id: "grilled-chicken", name: "Herb Grilled Chicken", price: 950, badge: "Signature", description: "Juicy grilled chicken with fresh herbs, garlic, and roasted potatoes.", pairing: "Green salad", photoIndex: 11 },
      { id: "lamb", name: "Rosemary Lamb Chops", price: 1650, badge: "Grill", description: "Flame-grilled lamb, rosemary, roasted garlic, and pan jus.", pairing: "Roasted potatoes", photoIndex: 12 },
      { id: "paneer-grill", name: "Tandoori Paneer Skewers", price: 750, badge: "Vegetarian", description: "Charred paneer and peppers with a spiced yoghurt marinade.", pairing: "Mint chutney", photoIndex: 13 },
      { id: "vegetables", name: "Wood-fired Garden Vegetables", price: 690, badge: "Vegetarian", description: "Seasonal vegetables roasted with herbs and a lightly smoked dressing.", pairing: "Fresh flatbread", photoIndex: 14 },
    ],
  },
  {
    id: "desserts",
    label: "Cellar & Desserts",
    items: [
      { id: "fondant", name: "Warm Chocolate Fondant", price: 590, badge: "Signature", description: "A rich molten chocolate centre with cold vanilla ice cream.", pairing: "Espresso", photoIndex: 15 },
      { id: "panna-cotta", name: "Tender Coconut Panna Cotta", price: 480, badge: "Coastal", description: "Silky coconut panna cotta with a delicate tropical fruit finish.", pairing: "Vanilla tea", photoIndex: 16 },
      { id: "kulfi", name: "Alphonso Mango Kulfi", price: 450, badge: "Heritage", description: "Creamy mango kulfi with pistachios and a hint of cardamom.", pairing: "Saffron milk", photoIndex: 17 },
      { id: "tart", name: "Citrus & Berry Tart", price: 520, badge: "Seasonal", description: "Buttery pastry, bright citrus cream, and fresh berries.", pairing: "Jasmine tea", photoIndex: 18 },
      { id: "tea", name: "Castle Tea & Petite Sweets", price: 420, badge: "Tea service", description: "A fragrant tea selection with a small assortment of handmade sweets.", pairing: "House tea", photoIndex: 19 },
    ],
  },
];

const money = (price: number) => "₹" + price.toLocaleString("en-IN");
const menuPhotoSheet = "/image/menu/menu-dishes.png";

function DishPhoto({ dish }: { dish: MenuItem }) {
  if (dish.image) {
    return (
      <Image
        src={dish.image}
        alt={dish.name}
        fill
        sizes="(max-width: 1023px) 100vw, 42vw"
        className="object-cover"
      />
    );
  }

  // Demo sprite. Set image on each menu entry to use individual hotel photos.
  const col = dish.photoIndex % 5;
  const row = Math.floor(dish.photoIndex / 5);

  return (
    <div
      role="img"
      aria-label={dish.name}
      className="absolute top-1/2 left-0 aspect-square w-full -translate-y-1/2 bg-no-repeat"
      style={{
        backgroundImage: `url("${menuPhotoSheet}")`,
        backgroundSize: "500% 400%",
        backgroundPosition: `${col * 25}% ${row * (100 / 3)}%`,
      }}
    />
  );
}

type CastleMenuSectionProps = {
  /** Offset below your fixed navbar (pixels). */
  stickyTop?: number;
  /** Native page scroll distance between successive dishes (pixels). */
  scrollDistancePerDish?: number;
};

type ScrollRoot = Window | HTMLElement;

function findScrollRoot(element: HTMLElement): ScrollRoot {
  let parent = element.parentElement;
  while (parent && parent !== document.body && parent !== document.documentElement) {
    const overflow = window.getComputedStyle(parent).overflowY;
    if (["auto", "scroll", "overlay"].includes(overflow) &&
        parent.scrollHeight > parent.clientHeight + 1) {
      return parent;
    }
    parent = parent.parentElement;
  }
  return window;
}

function rootViewportTop(root: ScrollRoot) {
  return root instanceof HTMLElement
    ? root.getBoundingClientRect().top + root.clientTop
    : 0;
}

function rootScrollTop(root: ScrollRoot) {
  return root instanceof HTMLElement ? root.scrollTop : window.scrollY;
}

function scrollRootTo(root: ScrollRoot, top: number) {
  root.scrollTo({ top: Math.max(0, top), behavior: "instant" });
}

export default function CastleMenuSection({
  stickyTop = 80,
  scrollDistancePerDish = 240,
}: CastleMenuSectionProps) {
  const [categoryId, setCategoryId] = useState(menu[0].id);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeRef = useRef(0);
  const listRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<ScrollRoot | null>(null);
  const [pinnedMode, setPinnedMode] = useState(false);
  const topOffset = Math.max(0, stickyTop);
  const reducedMotion = useReducedMotion();

  const category = menu.find((entry) => entry.id === categoryId) ?? menu[0];
  const items = category.items;
  const dish = items[activeIndex] ?? items[0];
  const travel = Math.max(0, items.length - 1) * Math.max(120, scrollDistancePerDish);

  // Use a sticky desktop panel only when there is room to display both columns.
  // Small screens retain the existing native, touch-scrollable menu.
  useLayoutEffect(() => {
    const media = window.matchMedia("(min-width: 1024px) and (min-height: 600px)");
    const update = () => setPinnedMode(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const rows = useCallback(() => {
    return Array.from(
      listRef.current?.querySelectorAll<HTMLButtonElement>("[data-menu-row]") ?? []
    );
  }, []);

  const setActive = useCallback((index: number) => {
    activeRef.current = index;
    setActiveIndex((old) => (old === index ? old : index));
  }, []);

  // Map each actual menu row into the native list's usable scroll range.
  // The first row is at scrollTop 0 and the last is at the natural bottom.
  // No spacer elements or scroll snapping.
  const scrollTarget = useCallback(
    (list: HTMLDivElement, buttons: HTMLButtonElement[], index: number) => {
      const first = buttons[0];
      const last = buttons[buttons.length - 1];
      const button = buttons[index];
      if (!first || !last || !button) return 0;

      const range = Math.max(0, list.scrollHeight - list.clientHeight);
      const span = last.offsetTop - first.offsetTop;
      if (span <= 0) return 0;

      return ((button.offsetTop - first.offsetTop) / span) * range;
    },
    []
  );

  const handleScroll = useCallback(() => {
    const list = listRef.current;
    const buttons = rows();
    if (!list || !buttons.length) return;

    const maxScroll = list.scrollHeight - list.clientHeight;
    if (maxScroll <= 1) return;

    // Guarantee correct selection at the two natural scroll boundaries.
    if (list.scrollTop <= 1) {
      setActive(0);
      return;
    }
    if (list.scrollTop >= maxScroll - 1) {
      setActive(buttons.length - 1);
      return;
    }

    let nearest = 0;
    let distance = Infinity;

    for (let i = 0; i < buttons.length; i++) {
      const nextDistance = Math.abs(
        scrollTarget(list, buttons, i) - list.scrollTop
      );
      if (nextDistance < distance) {
        distance = nextDistance;
        nearest = i;
      }
    }

    setActive(nearest);
  }, [rows, scrollTarget, setActive]);

  // The actual page scroll position drives the menu while the panel is pinned.
  // No desktop wheel handlers, event blocking, fake wheel deltas or scroll trap.
  const syncFromPage = useCallback(() => {
    if (!pinnedMode) return;
    const track = trackRef.current;
    const list = listRef.current;
    if (!track || !list) return;

    const root = rootRef.current ?? findScrollRoot(track);
    const passed = rootViewportTop(root) + topOffset - track.getBoundingClientRect().top;
    const progress = travel > 0
      ? Math.max(0, Math.min(1, passed / travel))
      : 0;

    const maxScroll = Math.max(0, list.scrollHeight - list.clientHeight);
    list.scrollTop = progress * maxScroll;

    // Selection never gets ahead of the actual pinned scroll progress.
    if (maxScroll <= 1) {
      setActive(Math.round(progress * Math.max(0, items.length - 1)));
    } else {
      handleScroll();
    }
  }, [pinnedMode, topOffset, travel, items.length, handleScroll, setActive]);

  useLayoutEffect(() => {
    if (!pinnedMode || !trackRef.current) return;

    const root = findScrollRoot(trackRef.current);
    rootRef.current = root;
    let frame = 0;
    const update = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        syncFromPage();
      });
    };

    syncFromPage();
    root.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      root.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      if (frame) cancelAnimationFrame(frame);
      rootRef.current = null;
    };
  }, [pinnedMode, categoryId, syncFromPage]);

  useLayoutEffect(() => {
    const list = listRef.current;
    const buttons = rows();
    if (!list || !buttons.length) return;

    const measure = () => {
      // Keep a useful scroll range even when a category has only a few dishes.
      // Spread that space across the real rows, not empty spacers.
      const minStep = 72;
      const rowHeight = Math.max(
        110,
        Math.ceil(
          (list.clientHeight + Math.max(0, buttons.length - 1) * minStep)
            / buttons.length
        )
      );

      list.style.setProperty("--menu-row-height", `${rowHeight}px`);
      if (pinnedMode) {
        syncFromPage();
      } else {
        const index = Math.min(activeRef.current, buttons.length - 1);
        list.scrollTop = scrollTarget(list, buttons, index);
      }
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, [categoryId, rows, scrollTarget, pinnedMode, syncFromPage]);

  // Keep native wheel scrolling while the menu has room to move.
  // At its boundary explicitly forward remaining gestures to the outer page.
  // This also covers browsers that latch a wheel gesture to the inner list.
  useLayoutEffect(() => {
    if (pinnedMode) return;
    const list = listRef.current;
    if (!list) return;

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      const delta = event.deltaY *
        (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? list.clientHeight : 1);
      if (!delta) return;

      const atTop = list.scrollTop <= 1;
      const atBottom =
        list.scrollTop + list.clientHeight >= list.scrollHeight - 1;

      if (!((delta < 0 && atTop) || (delta > 0 && atBottom))) return;
      if (!event.cancelable) return;

      event.preventDefault();
      event.stopPropagation();

      // Support layouts with a nested main scroll container as well as window.
      let parent = list.parentElement;
      while (parent && parent !== document.body && parent !== document.documentElement) {
        const overflow = window.getComputedStyle(parent).overflowY;
        const maxScroll = parent.scrollHeight - parent.clientHeight;
        const canMove = delta > 0
          ? parent.scrollTop < maxScroll - 1
          : parent.scrollTop > 1;

        if (["auto", "scroll"].includes(overflow) && maxScroll > 1 && canMove) {
          parent.scrollBy({ top: delta, behavior: "instant" });
          return;
        }
        parent = parent.parentElement;
      }

      window.scrollBy({ top: delta, behavior: "instant" });
    };

    list.addEventListener("wheel", onWheel, { passive: false });
    return () => list.removeEventListener("wheel", onWheel);
  }, [pinnedMode]);

  function goToProgress(progress: number, onlyIfInTrack = false) {
    const track = trackRef.current;
    if (!pinnedMode || !track) return;
    const root = rootRef.current ?? findScrollRoot(track);
    const passed = rootViewportTop(root) + topOffset - track.getBoundingClientRect().top;
    if (onlyIfInTrack && passed < 0) return;

    const start = rootScrollTop(root) - passed;
    scrollRootTo(root, start + Math.max(0, Math.min(1, progress)) * travel);
  }

  function chooseCategory(id: string) {
    if (id === categoryId) return;
    setActive(0);
    if (listRef.current) listRef.current.scrollTop = 0;
    goToProgress(0, true);
    setCategoryId(id);
  }

  function chooseDish(index: number, focus = false) {
    const list = listRef.current;
    const buttons = rows();
    const button = buttons[index];
    if (!list || !button) return;
    setActive(index);
    const target = scrollTarget(list, buttons, index);

    if (pinnedMode) {
      const range = list.scrollHeight - list.clientHeight;
      const progress = range > 0
        ? target / range
        : index / Math.max(1, buttons.length - 1);
      goToProgress(progress);
      list.scrollTop = target;
    } else {
      list.scrollTo({ top: target, behavior: "auto" });
    }

    if (focus) button.focus({ preventScroll: true });
  }

  return (
    <section className={`${geist.className} bg-[#f2efe3] py-12 text-[#16231c] md:py-16 lg:py-20`}>
      <div className="mx-auto w-full max-w-[1560px] px-5 sm:px-8 lg:px-10 xl:px-[56px]">
        {/* Editorial heading */}
        <div className="flex flex-col gap-4 border-b border-[#d9d5c8] pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.23em] text-[#756b58]">
              The Castle Kitchen · Kanyakumari
            </p>
            <h2 className={`${serif.className} text-[38px] leading-[0.98] sm:text-[48px] xl:text-[61px]`}>
              From coastal catch to heritage spice
            </h2>
          </div>
          <div className="shrink-0 lg:max-w-[390px] lg:text-right">
            <p className="text-[10px] font-semibold uppercase tracking-[0.15em]">
              Dinner · 07:00 PM – 11:00 PM
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#68675f]">
              Line-caught seafood, heirloom Tamil spices, and wood-fired coastal plates.
            </p>
          </div>
        </div>

        {/* The page track provides scroll distance; only the panel is sticky. */}
        <div ref={trackRef} data-menu-track className="relative mt-6">
          <div
            ref={stickyRef}
            data-menu-sticky
            className={`bg-[#f2efe3] ${pinnedMode ? "sticky z-10" : "relative"}`}
            style={pinnedMode ? { top: topOffset } : undefined}
          >
        {/* Category controls */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div aria-label="Menu categories" role="group" className="flex flex-wrap gap-2">
            {menu.map((entry) => (
              <button
                key={entry.id}
                type="button"
                aria-pressed={entry.id === categoryId}
                onClick={() => chooseCategory(entry.id)}
                className={`border px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.15em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B49A65] ${
                  entry.id === categoryId
                    ? "border-[#102018] bg-[#102018] text-white"
                    : "border-[#dedbd0] bg-[#fffefa] text-[#16231c] hover:border-[#baa16f]"
                }`}
              >
                {entry.label}
              </button>
            ))}
          </div>
          <p className="text-xs text-[#716e65]">All prices in INR · Taxes extra</p>
        </div>

        {/* Feature card and linked menu list */}
        <div className="grid min-w-0 gap-5 lg:grid-cols-[minmax(0,0.41fr)_minmax(0,0.59fr)] lg:items-stretch lg:gap-6">
          <article className="min-w-0 overflow-hidden border border-[#d6d2c5] bg-[#10241c] text-[#f8f5e8]">
            <div className="relative aspect-[10/7] w-full overflow-hidden bg-[#b6b0a1]"
              style={pinnedMode ? {
                maxHeight: `max(140px, calc(100svh - ${topOffset + 365}px))`,
              } : undefined}
            >
              <AnimatePresence initial={false}>
                <motion.div
                  key={dish.id}
                  initial={{ opacity: reducedMotion ? 1 : 0, scale: reducedMotion ? 1 : 1.035 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reducedMotion ? 0 : 0.55, ease: "easeOut" }}
                  className="absolute inset-0 h-full w-full"
                >
                  <DishPhoto dish={dish} />
                </motion.div>
              </AnimatePresence>
              <span className="absolute top-3 left-3 z-10 bg-[#c3a570] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#102018]">
                {dish.id === "sea-bass" ? "Chef's signature" : dish.badge}
              </span>
            </div>

            <div className="flex min-h-[270px] flex-col justify-between p-5 sm:p-6">
              <motion.div
                key={dish.id}
                initial={reducedMotion ? false : { opacity: 0, y: 7 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reducedMotion ? 0 : 0.35 }}
                data-featured-dish={dish.id}
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="pt-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#c4a976]">
                    {dish.badge}
                  </p>
                  <p className={`${serif.className} shrink-0 text-2xl text-[#d3b77e]`}>
                    {money(dish.price)}
                  </p>
                </div>
                <h3 className={`${serif.className} mt-1 text-[29px] leading-[1.05] xl:text-[36px]`}>
                  {dish.name}
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-[#d0d7ca] sm:text-[13px]">
                  {dish.description}
                </p>
              </motion.div>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#ffffff20] pt-4">
                <p className="text-xs text-[#e0e3d9]">Pairing: {dish.pairing}</p>
                <Link
                  href="/reserve"
                  className="inline-flex min-h-8 items-center justify-center bg-[#c3a570] px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#102018] transition-colors hover:bg-[#dec28c]"
                >
                  Reserve table
                </Link>
              </div>
            </div>
          </article>

          {/* The list follows page scroll while the feature panel stays pinned. */}
          <div className="relative min-w-0">
            <div className="flex h-[380px] min-h-0 flex-col border border-[#d9d5cb] bg-[#fffefa] sm:h-[420px] lg:absolute lg:inset-0 lg:h-auto">
              <div
                ref={listRef}
                onScroll={pinnedMode ? undefined : handleScroll}
                tabIndex={0}
                role="region"
                aria-label="Scrollable dishes"
                onKeyDown={(event) => {
                  if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
                  const current = activeRef.current;
                  // At either edge, let keyboard scrolling pass through too.
                  if ((event.key === "ArrowDown" && current === items.length - 1)
                    || (event.key === "ArrowUp" && current === 0)) return;
                  event.preventDefault();
                  const next = event.key === "Home" ? 0
                    : event.key === "End" ? items.length - 1
                    : Math.max(0, Math.min(items.length - 1, current + (event.key === "ArrowDown" ? 1 : -1)));
                  chooseDish(next, true);
                }}
                className={`relative min-h-0 flex-1 cursor-auto overflow-x-hidden overscroll-y-auto
                  [scrollbar-width:thin] [scrollbar-color:#b49a65_#f0eee7]
                  focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#B49A65]
                  ${pinnedMode ? "overflow-y-hidden" : "overflow-y-auto"}`}
              >
                {items.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    data-menu-row
                    tabIndex={pinnedMode && index !== activeIndex ? -1 : 0}
                    data-dish-id={item.id}
                    aria-pressed={index === activeIndex}
                    onClick={() => chooseDish(index)}
                    className={`flex min-h-[var(--menu-row-height,110px)] w-full flex-col justify-center border-b border-l-[3px] border-b-[#e4e1d8] px-4 py-5 text-left transition-colors sm:px-6 ${
                      index === activeIndex
                        ? "border-l-[#b49a65] bg-[#f0eee4]"
                        : "border-l-transparent bg-transparent hover:bg-[#f7f5ee]"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                          <span className={`${serif.className} text-[22px] leading-tight xl:text-[27px]`}>
                            {item.name}
                          </span>
                          <span className="bg-[#e7e4d8] px-1.5 py-1 text-[9px] font-semibold uppercase leading-none tracking-[0.1em]">
                            {item.badge}
                          </span>
                        </div>
                        <span className="mt-1.5 block text-[12px] leading-relaxed text-[#716f66]">
                          {item.description}
                        </span>
                      </div>
                      <span className="shrink-0 pt-1 text-sm font-medium">{money(item.price)}</span>
                    </div>
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#d9d5cb] bg-[#eae7dc] px-4 py-3.5 sm:px-6">
                <p className="text-[11px] leading-snug text-[#66675e]">Vegan & Jain tasting menus prepared on request</p>
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em]">7-course tasting · ₹4,200</p>
              </div>
            </div>
          </div>
        </div>
          </div>

          {/* Native page-scroll distance; hidden on small screens. */}
          {pinnedMode && travel > 0 && (
            <div aria-hidden="true" style={{ height: travel }} />
          )}
        </div>
      </div>
    </section>
  );
}
