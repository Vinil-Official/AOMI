import Link from "next/link";
import { Instrument_Serif } from "next/font/google";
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
    <section className="bg-[#eeecdf] px-6 py-16 text-[#30362d] md:px-12 lg:py-24">

      <div className="mx-auto max-w-6xl">

        
        <div className="mx-auto mb-16 max-w-3xl text-center md:mb-24 lg:h-64">

          <p data-aos="fade-up"
              data-aos-duration="3000" className="mb-5 text-xs tracking-[0.28em]">
            THREE ROOMS, ONE RHYTHM
          </p>

          <h2 data-aos="fade-up"
              data-aos-duration="3000"  className={`${instrumentSerif.className}  text-4xl leading-tight md:text-5xl lg:text-6xl`}>
            Nothing themed, nothing rebuilt
          </h2>

          <p data-aos="fade-up"
              data-aos-duration="3000" className="mx-auto mt-6 max-w-xl text-xl leading-relaxed text-[#62675d] md:text-xl">
            The same architecture simply lives three different lives across the
            day. Water, stone, cedar and light do the work that styling usually
            pretends to.
          </p>

        </div>

        <div  className="space-y-16 md:space-y-24">

          {rooms.map((room, index) => (
            <article
              key={room.id}
              className="grid items-center gap-8 md:grid-cols-2 md:gap-16 lg:gap-24 "  >            
              <div
                   data-aos="fade-up"
                  data-aos-duration="3000"
                className={`aspect-[19/20] overflow-hidden rounded-sm ${
                  index % 2 === 1 ? "md:order-2" : "md:order-1"
                }`}
              >
                <video
                  src={room.video}
                  autoPlay
                  loop
                  muted
                  playsInline
                  data-aos="fade-up"
                  data-aos-duration="3000"
                  className="h-full w-full object-cover"
                />
              </div>

              
              <div className={`w-full max-w-[450px]  ${   index % 2 === 1  ? "md:order-1" : "md:order-2 lg:-translate-x-13 lg:-translate-y-16"}`}>
                <p data-aos="fade-up"
                  data-aos-duration="2000" className="mb-4 text-xs tracking-[0.22em] text-[#a48754]">
                  ROOM {room.id}
                </p>

                <h3 data-aos="fade-up"
                  data-aos-duration="2000" className={`${instrumentSerif.className} mb-5 font-serif text-4xl md:text-5xl`}>
                  {room.name}
                </h3>

                <p data-aos="fade-up"
                  data-aos-duration="2000" className="text-2xl leading-relaxed text-[#62675d]">
                  {room.description}
                </p>

                
                <div className="mt-7 grid grid-cols-2 gap-5">

                  <div>
                    <h4 data-aos="fade-up"
                     data-aos-duration="2000" className="mb-2 text-xs tracking-widest text-[#78866a]">
                      BY DAY
                    </h4>

                    <p data-aos="fade-up"
                    data-aos-duration="2000" className="text-sm leading-relaxed">
                      {room.day}
                    </p>
                  </div>

                  <div>
                    <h4 data-aos="fade-up"
                     data-aos-duration="2000" className="mb-2 text-xs tracking-widest text-[#a48754]">
                      AFTER DARK
                    </h4>

                    <p 
                    data-aos="fade-up"
                    data-aos-duration="2000" className="text-sm leading-relaxed">
                      {room.night}
                    </p>
                  </div>

                </div>

                
                <Link
                  data-aos="fade-up"
                  data-aos-duration="1500"
                  href="/reserve"
                  className="mt-8 inline-block text-xs font-medium tracking-widest text-[#94764b] transition-colors hover:text-[#30362d]"
                >
                  RESERVE THIS ROOM →
                </Link>

              </div>

            </article>
          ))}

        </div>

      </div>

    </section>
  );
}