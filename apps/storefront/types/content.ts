export type CategoryContent = {
  handle: string;
  title: string;
  eyebrow: string;
  description: string;
  guidance: string;
  faq: Array<{ question: string; answer: string }>;
  storyHandles: string[];
};

export type ProductContent = {
  handle: string;
  title: string;
  categoryHandle: string;
  price: string;
  summary: string;
  meaning: string;
  materials: string[];
  placement: string;
  care: string;
  flags: string[];
};

export type StoryContent = {
  handle: string;
  title: string;
  summary: string;
  body: string[];
  relatedCategoryHandles: string[];
};
