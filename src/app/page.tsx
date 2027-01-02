

import CinematicHotelPage from "./home/Component/CinematicHotelPage";
import HeroSection from "./home/Component/HomeHeader";
import TravelingImageSection from "./home/Component/TravelingImageSection";
import CinematicImageExpand from "./home/Component/CinematicImageExpand";
import DiningExperienceSection from "./home/Component/DiningExperienceSection";
// import PoolImg from "@/Resourse_Base/01_infinity_swimming_pool.webp";
// import SuiteImg from "@/Resourse_Base/11_housekeeping.webp";
// import DiningImg from "@/Resourse_Base/03_room_service.webp";
// import Luxury from "@/Resourse_Base/02_luxury_spa.webp"
import AmenitiesSection from "./home/Component/AmenitiesSection";
import HomeGallerySection from "./home/Component/HomeGallerySection";
import HomeEnd from "./home/Component/FacilityEnd"
export default function Home() {
  const PoolImg = "/Resourse_Base/01_infinity_swimming_pool.webp";
const SuiteImg = "/Resourse_Base/11_housekeeping.webp";
const DiningImg = "/Resourse_Base/03_room_service.webp";
const Luxury = "/Resourse_Base/02_luxury_spa.webp";

  const estateImage = SuiteImg;
  const interiorImage = DiningImg;

  const items = [
  {
    id: "01",
    title: "Infinity Pool",
    description:
      "Unwind by the infinity pool, where panoramic coastal views and tranquil surroundings create the perfect setting for a refreshing swim or a peaceful afternoon under the open sky.",
    image: PoolImg,
  },
  {
    id: "02",
    title: "Luxury Suites",
    description:
      "Discover thoughtfully designed spaces where elegant interiors, refined details, and exceptional comfort come together to create a relaxing retreat and a truly memorable stay.",
    image: SuiteImg,
  },
  {
    id: "03",
    title: "Coastal Dining",
    description:
      "Embark on a delightful culinary journey inspired by coastal flavours, carefully selected ingredients, and timeless traditions, served in an inviting atmosphere designed for memorable dining experiences.",
    image: DiningImg,
  },
  {
    id: "04",
    title: "Luxury Spa",
    description:
      "Escape the rhythm of everyday life and rediscover inner balance in a peaceful sanctuary dedicated to relaxation, rejuvenation, and the well-being of your body and mind.",
    image: SuiteImg,
  },
  {
    id: "05",
    title: "Private Events",
    description:
      "Celebrate life's most meaningful moments in an elegant setting, where thoughtful hospitality, refined surroundings, and personalised experiences create lasting memories with the people who matter most.",
    image: SuiteImg,
  },
];

  return (
    <div className="relative isolate">

      {/* SECTION 01 — HOME HERO */}

      <div className="sticky top-0 z-0">
        <HeroSection />
      </div>

      <div
        id="home-nav-start"
        className="relative z-10 bg-[#eeecdf]"
      >

        {/* SCROLL IMAGE EXPAND TRANSITION */}

       <CinematicImageExpand
       image={interiorImage}
       sourceSelector='[data-reveal-image="left"]'
       navbarHeight={80}
       holdDistance={1000}
       scrollDistance={1100}
       nextSection={
      <TravelingImageSection
      items={items}
      scrollSpeed={1.5}
    />


  }
>
  <CinematicHotelPage
    estateImage={estateImage}
    interiorImage={interiorImage}
  />
</CinematicImageExpand>
<DiningExperienceSection
  featuredImage={DiningImg}
  cellarImage={PoolImg}
  terraceImage={ SuiteImg}
  reserveHref="/reserve"
/>
<AmenitiesSection
  images={{
    pool: PoolImg,
    dining: DiningImg,
    rooftop: Luxury,
    gym: SuiteImg,
    roomService: DiningImg,
    housekeeping: SuiteImg,
  }}
  backgroundImage={PoolImg}
  facilitiesHref="/facilities"
/>
<HomeGallerySection
  images={{
    arrival: SuiteImg,
    atrium:PoolImg ,
    suite: SuiteImg,
    pool: PoolImg,
    dining: DiningImg,
    lounge: DiningImg,
  }}
  galleryHref="/gallery"
/>
<HomeEnd backgroundImage={PoolImg}/>



      </div>
    </div>
  );
}