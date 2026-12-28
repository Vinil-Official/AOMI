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

export default function AcademySection() {
  return (
    <section className="bg-[#eeecdf] px-6 py-26 md:px-12 lg:px-20">
      <div className="mx-auto grid max-w-[1620px] items-start gap-20 md:grid-cols-2">

        
        <div data-aos="fade-up"
              data-aos-duration="1000" className="relative aspect-square w-full overflow-hidden rounded-md bg-[#d6d4c8]">
          <Image
            src="/images/academy/matcha-class.webp"
            alt="A tea host preparing ceremonial matcha"
            fill
            sizes="(max-width: 767px) 100vw, 50vw"
            className="object-cover"
            data-aos="fade-up"
            data-aos-duration="1000"
          />
        </div>

       
        <div>
          <p data-aos="fade-up"
              data-aos-duration="1000" className={`${geist.className} text-xs font-medium uppercase tracking-[0.25em] text-[#7FA35A] md:text-sm`}>
            TAUGHT AT THE HOST’S TABLE
          </p>

          <h2 data-aos="fade-up"
              data-aos-duration="1000" className={`${instrumentSerif.className} mt-5 text-5xl leading-tight text-[#16231c] lg:text-[44px] xl:text-[60px]`}>
            Precision over theatre
          </h2>

          <p data-aos="fade-up"
              data-aos-duration="1000" className={`${geist.className} mt-5 max-w-[450px] text-lg font-normal leading-relaxed text-[#62675d] lg:text-2xl xl:text-[23px]`}>
            No costume, no ceremony for its own sake. Our classes are small,
            hands on and led by the people who pour every day. You leave able
            to do it again at home.
          </p>
        </div>

      </div>
    </section>
  );
}
