import { type CategoryContent } from "@/types/content";
import { SectionShell } from "@/components/layout/section-shell";

type CategoryHighlightGridProps = {
  categories: CategoryContent[];
};

export function CategoryHighlightGrid({ categories }: CategoryHighlightGridProps) {
  return (
    <SectionShell
      title="Shop by object type"
      intro="Browse Buddhist objects grouped by their role in the home sanctuary."
    >
      <div className="category-grid">
        {categories.map((category) => (
          <a key={category.handle} href={`/categories/${category.handle}`} className="category-card">
            <p className="category-card__eyebrow">{category.eyebrow}</p>
            <h3>{category.title}</h3>
            <p>{category.description}</p>
          </a>
        ))}
      </div>
    </SectionShell>
  );
}
