import GalleryHeader from "./Component/GalleryHeader";
import GalleryBg from "../../Resourse_Base/AboutHeader.webp";
import GalleryGrid from "./Component/GalleryGrid";
export default function GalleryPage() {
  return (
    <main>

      <GalleryHeader backgroundImage={GalleryBg} />

      <section id="gallery-grid" className="scroll-mt-24">
        <GalleryGrid/>
      </section>

      <section id="gallery-chapters" className="scroll-mt-24">
        {/* Gallery Categories */}
      </section>

    </main>
  );
}