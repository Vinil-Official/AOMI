

import { notFound } from "next/navigation";
import JournalFeature from "./Component/JournalFeature_Slug";
import { journalData } from "./Component/JournalDB";
import MoreJournal from "./Component/MoreJournal";
import FAQSection from "./Component/FAQSection";
type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function JournalDetails({
  params,
}: PageProps) {

  const { slug } = await params;

  const index = journalData.findIndex(
    (item) => item.slug === slug
  );

  const article = journalData[index];

  if (!article) {
    notFound();
  }

  const total = journalData.length;

  return (

    <>
     <JournalFeature
      key={article.slug}
      article={article}
      index={index}
      total={total}
      previousHref={`/journal/${
        journalData[(index - 1 + total) % total].slug
      }`}
      nextHref={`/journal/${
        journalData[(index + 1) % total].slug
      }`}
    />
     <MoreJournal currentSlug={article.slug} />
     <FAQSection />
    </>
   
  );
}