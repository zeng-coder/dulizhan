import type { CategoryContent } from "@/types/content";

type CategoryHeroProps = {
  category: CategoryContent;
};

export function CategoryHero({ category }: CategoryHeroProps) {
  return (
    <section className="category-hero">
      <p className="category-hero__eyebrow">{category.eyebrow}</p>
      <h1>{category.title}</h1>
      <p className="category-hero__description">{category.description}</p>
    </section>
  );
}
