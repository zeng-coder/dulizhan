type CategoryFaqProps = {
  items: Array<{ question: string; answer: string }>;
};

export function CategoryFaq({ items }: CategoryFaqProps) {
  return (
    <section className="category-faq">
      <h2>Frequently asked questions</h2>
      {items.map((item) => (
        <details key={item.question}>
          <summary>{item.question}</summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </section>
  );
}
