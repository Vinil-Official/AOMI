import type { StaticImageData } from "next/image";

import PoolImg from "@/Resourse_Base/01_infinity_swimming_pool.webp";
import SuiteImg from "@/Resourse_Base/11_housekeeping.webp";

// Journal Base Type

type JournalArticleBase = {
  id: string;
  title: string;
  image: string | StaticImageData;

  category: string;
  issue: string;
  author: string;
  intro: string;
  excerpt: string;

  description: string[];

  contributors: string;
  reading: string;
  duration: string;
  edition: string;

  review?: {
    name: string;
    initials: string;
    quote: string;
  };
};

// Export JournalArticle Type

export type JournalArticle = JournalArticleBase & {
  slug: string;

  journalHeading: string;
  journalCategory: string;
  journalDuration: string;
  journalContent: string;
};

// Automatic Slug Generation

function createSlug(title: string) {
  return title
    .toLowerCase()
    .trim()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Journal Data

const data: JournalArticleBase[] = [
  {
    id: "01",

    title: "Where Three Seas Meet: Dawn at Land’s End",

    image: PoolImg,

    category: "Coastal Architecture",

    issue: "04",

    author: "Ananya Sundaram",

    intro:
      "An architectural reflection on morning light, hand-dressed travertine, Indian teakwood, and the quiet rhythm of Kanyakumari’s confluence.",

    excerpt:
      "Discover the beauty of coastal architecture and the quiet rhythm of oceanfront living.",

    description: [
      "At the southernmost tip of the Indian peninsula, where the Bay of Bengal, the Indian Ocean, and the Arabian Sea converge in a single unbroken horizon, architecture must learn to listen before it speaks. The Beach Bay was conceived not as a monument against the coast, but as a quiet threshold between stone, timber, and tide.",

      "Every morning at 5:45 AM, before the first coastal breeze lifts off Beach Road, the infinity pool mirrors the shifting indigo of the sky. Hand-dressed travertine plinths hold the warmth of yesterday’s sun, while seasoned Indian teakwood colonnades frame unobstructed views toward the Vivekananda Rock Memorial.",

      "Inside the suites and shared salons, natural linen, brass lanterns, and botanical welcomes replace ornate spectacle with tactile calm—inviting guests to slow down to the unhurried cadence of Land’s End.",
    ],

    contributors:
      "Ananya Sundaram (author), Vikram Nair, Kavya Menon, The Beach Bay Editorial Desk",

    reading:
      "Standard English (IN & UK) · Short read",

    duration: "SHORT READ",

    edition:
      "Cotton-rag textured paper, full colour, 48 pages\nIssue 04",

    review: {
      name: "Meera Krishnan",

      initials: "MK",

      quote:
        "What a restorative piece of coastal writing! Reading it on the oceanfront veranda at sunrise captures the exact stillness of The Beach Bay.",
    },
  },

  {
    id: "02",

    title: "The Art of Slowing Down",

    image: SuiteImg,

    category: "Hospitality",

    issue: "05",

    author: "Editorial Desk",

    intro:
      "A reflection on the quiet comfort of thoughtfully designed spaces.",

    excerpt:
      "Discover the quiet comfort of luxury hospitality.",

    description: [
      "Soft light, natural textures and uncluttered spaces create room for the simple pleasures of travel. A well-considered interior offers a quiet pause from the rhythms of everyday life.",

      "The most memorable moments of a stay are often the smallest: an unhurried morning, a comfortable seat, or the freedom to enjoy an afternoon without a schedule.",
    ],

    contributors: "Editorial Desk",

    reading: "English · Short read",

    duration: "SHORT READ",

    edition: "Digital edition · Issue 05",
  },
];

// Final Export

export const journalData: JournalArticle[] = data.map(
  (item) => ({
    ...item,

    slug: createSlug(item.title),

    journalHeading: item.title,

    journalCategory: item.category,

    journalDuration: item.duration,

    journalContent: item.excerpt,
  })
);