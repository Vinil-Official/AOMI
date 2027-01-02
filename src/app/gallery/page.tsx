import GalleryHeader from "./Component/GalleryHeader";

import GalleryGrid from "./Component/GalleryGrid";
export default function GalleryPage() {
  const GalleryBg = "/Resourse_Base/AboutHeader.webp";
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