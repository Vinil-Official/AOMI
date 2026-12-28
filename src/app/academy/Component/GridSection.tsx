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

const classes = [
  {
    name: "The Matcha Ritual",
    duration: "2 HOURS",
    price: "€65",
    description:
      "Whisk a clean bowl, from water just off the boil to the final jade foam. Tools included, yours to keep.",
    image: "/images/academy/matcha-ritual.webp",
  },
  {
    name: "The Tea Flight",
    duration: "90 MIN",
    price: "€48",
    description:
      "A guided tasting across sencha, hojicha and gyokuro, led by our tea host.",
    image: "/images/academy/tea-flight.webp",
  },
  {
    name: "The Host’s Table",
    duration: "3 HOURS",
    price: "€72",
    description:
      "Plating, pacing and the quiet craft of hosting a slow table at home.",
    image: "/images/academy/hosts-table.webp",
  },
  {
    name: "Botanical Drinks Lab",
    duration: "2 HOURS",
    price: "€58",
    description:
      "Build three drinks that travel from green morning to golden night.",
    image: "/images/academy/botanical-drinks.webp",
  },
];

export default function GridSection() {
  return (
    <section className="bg-[#eeecdf] px-6 py-12 md:px-12 lg:px-[72px]">
      {/* <section className="bg-[#eeecdf] px-6 py-12 md:px-12 lg:px-[72px]"> */}

  
  <h2 data-aos="fade-up"
   data-aos-duration="1000" className={`${geist.className} mb-12 text-center text-sm font-medium tracking-[0.25em] text-[#62675d]`}>
    CURRENT CLASSES
  </h2>
 

      <div className="mx-auto grid max-w-[1750px] grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
        {classes.map((item) => (
          <article key={item.name} className="group">
            
            <div data-aos="fade-up"
                 data-aos-duration="500" className="relative aspect-[5/6] w-full overflow-hidden rounded-md bg-[#d6d4c8]">
              <Image
                src={item.image}
                alt={item.name}
                fill
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            
            <p  className={`${geist.className} mt-4 text-xs font-medium tracking-[0.2em] text-[#ac9059] md:text-xs`}>
              {item.duration} · {item.price}
            </p>

            
            <h3  className={`${instrumentSerif.className} mt-4 text-2xl leading-tight text-[#16231c] xl:text-2xl`}>
              {item.name}
            </h3>

            
            <p  className={`${geist.className} mt-2 text-sm font-normal leading-relaxed text-[#62675d] md:text-xs`}>
              {item.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
