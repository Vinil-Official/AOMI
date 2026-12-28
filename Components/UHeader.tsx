
import { Geist, Instrument_Serif } from "next/font/google";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
});

const geist = Geist({
  weight: ["400", "500"],
  subsets: ["latin"],
});

type HeaderProps = {
  video: string;
  subtitle: string;
  title: string;
  description: string;
};

export default function Header({
  video,
  subtitle,
  title,
  description,
}: HeaderProps) {
  return (
    // <section className="relative h-[500px] bg-[#102018]/80 w-full overflow-hidden md:h-[550px] lg:h-[450px]">

     <section  className="relative h-[500px] w-full overflow-hidden md:h-[550px] lg:h-[450px] before:absolute before:inset-0 before:z-10 before:bg-[#102018]/30 before:content-[''] before:pointer-events-none">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
        src={video}
      />

      
      <div className="absolute inset-0 bg-black/30" />

      
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 pt-16 text-center">

        <h2 data-aos="fade-up"
              data-aos-duration="1500" className="mb-5 text-sm font-medium tracking-[0.25em] text-[#d3af70] md:text-sm">
          {subtitle}
        </h2>

        <h1 data-aos="fade-up"
              data-aos-duration="2000" className={`${instrumentSerif.className} text-[75px] leading-none text-[#f5f2e8] md:text-[110px] lg:text-[90px]`}>
          {title}
        </h1>

        <p data-aos="fade-up"
              data-aos-duration="2500" className="mt-8 max-w-[380px] text-lg leading-relaxed text-[#cbd4c8] md:text-2xl lg:text-[18px]">
          {description}
        </p>

      </div>
    </section>
  );
}