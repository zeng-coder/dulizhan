type ProductStoryPanelProps = {
  meaning: string;
};

export function ProductStoryPanel({ meaning }: ProductStoryPanelProps) {
  return (
    <section className="product-story-panel">
      <h2>Meaning and story</h2>
      <p>{meaning}</p>
    </section>
  );
}
