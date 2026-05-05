import { SITE_DESCRIPTION, SITE_NAME } from "@independent-store/shared";
import type { CategoryContent, ProductContent, StoryContent } from "@/types/content";

const categories: CategoryContent[] = [
  {
    handle: "buddha-statues",
    title: "Buddha Statues",
    eyebrow: "Anchor objects for home altars and reflective corners",
    description:
      "Buddha statues for home sanctuaries, altar shelves, and thoughtful gifting with clear symbolic context.",
    guidance:
      "Choose by posture, room scale, and the emotional tone you want the object to hold in the home.",
    faq: [
      {
        question: "Is a Buddha statue appropriate for someone new to Buddhism?",
        answer:
          "Yes, when the object is chosen and placed with respect, it can function as a calm focal point rather than a decorative novelty.",
      },
    ],
    storyHandles: ["meaning-of-a-buddha-statue-at-home", "how-to-build-a-home-altar"],
  },
  {
    handle: "beads-and-malas",
    title: "Beads and Malas",
    eyebrow: "Touch-based ritual objects for reflection and gifting",
    description:
      "Prayer beads and malas chosen for material feel, symbolic use, and gift-worthy meaning.",
    guidance:
      "Start with material, bead size, and whether the piece is meant for practice, keepsake gifting, or display.",
    faq: [
      {
        question: "Can malas be worn daily?",
        answer:
          "Yes, many people wear malas daily, but care habits should match the material and intended use.",
      },
    ],
    storyHandles: ["how-to-choose-a-mala-by-material"],
  },
  {
    handle: "altar-decor",
    title: "Altar Decor",
    eyebrow: "Incense, offering bowls, and ritual atmosphere pieces",
    description:
      "Altar accessories that support daily ritual, visual grounding, and a composed home sanctuary feel.",
    guidance:
      "Select pieces that complement the anchor object and match the household's ritual rhythm.",
    faq: [
      {
        question: "What is the minimum needed for a simple home altar?",
        answer:
          "One anchor object, one incense vessel, and a clean surface are already enough for a meaningful home altar.",
      },
    ],
    storyHandles: ["how-to-build-a-home-altar"],
  },
];

const products: ProductContent[] = [
  {
    handle: "lotus-compassion-buddha",
    title: "Lotus Compassion Buddha",
    categoryHandle: "buddha-statues",
    price: "$148",
    summary: "A seated Buddha for small altar shelves and quiet living spaces.",
    meaning:
      "Designed as a home focal object that suggests steadiness, compassion, and contemplative stillness.",
    materials: ["Resin stone composite", "Hand-finished mineral wash"],
    placement: "Best placed on a shelf, console, or dedicated altar surface above floor level.",
    care: "Dust with a soft dry cloth and avoid damp storage.",
    flags: ["featured"],
  },
  {
    handle: "sandalwood-meditation-mala",
    title: "Sandalwood Meditation Mala",
    categoryHandle: "beads-and-malas",
    price: "$62",
    summary: "A lightweight mala with warm wood grain and a gentle ritual presence.",
    meaning:
      "Created for touch, repetition, and giftable emotional resonance rather than ornament alone.",
    materials: ["Sandalwood beads", "Cotton tassel"],
    placement: "Store in a clean dry tray or keep near a reading or meditation corner.",
    care: "Keep away from heavy moisture and direct perfume oils.",
    flags: ["featured"],
  },
  {
    handle: "bronze-incense-bowl-set",
    title: "Bronze Incense Bowl Set",
    categoryHandle: "altar-decor",
    price: "$94",
    summary: "A compact incense vessel set for daily altar use.",
    meaning:
      "Built to support ritual atmosphere and visual grounding in a home sanctuary setting.",
    materials: ["Cast bronze finish", "Stone-texture base"],
    placement: "Use on heat-safe altar surfaces with open air above the bowl.",
    care: "Wipe after cooled use and keep ash areas clean.",
    flags: ["featured"],
  },
];

const stories: StoryContent[] = [
  {
    handle: "how-to-build-a-home-altar",
    title: "How to Build a Home Altar",
    summary:
      "A grounded guide to creating a respectful Buddhist corner in a contemporary home.",
    body: [
      "A home altar does not need to be elaborate, but it should feel intentional.",
      "Start with one anchor object, give it visual breathing room, and add incense or offering pieces only as they make sense for the household.",
    ],
    relatedCategoryHandles: ["buddha-statues", "altar-decor"],
  },
];

export function getAllCategories() {
  return categories;
}

export function getCategoryByHandle(handle: string) {
  return categories.find((category) => category.handle === handle);
}

export function getAllProducts() {
  return products;
}

export function getFeaturedProducts() {
  return products.filter((product) => product.flags.includes("featured"));
}

export function getProductByHandle(handle: string) {
  return products.find((product) => product.handle === handle);
}

export function getProductsByCategory(handle: string) {
  return products.filter((product) => product.categoryHandle === handle);
}

export function getAllStories() {
  return stories;
}

export function getStoryByHandle(handle: string) {
  return stories.find((story) => story.handle === handle);
}

export const brandSummary = {
  name: SITE_NAME,
  description: SITE_DESCRIPTION,
  belief:
    "Objects with Buddhist meaning deserve context, care, and a home that treats them as more than decor.",
};
