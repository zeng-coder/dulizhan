type ProductCardProps = {
  title: string;
  price: string;
  summary: string;
  href: string;
};

export function ProductCard({ title, price, summary, href }: ProductCardProps) {
  return (
    <article className="product-card">
      <a className="product-card__link" href={href}>
        <p className="product-card__eyebrow">Story-led object</p>
        <h3>{title}</h3>
        <p className="product-card__summary">{summary}</p>
        <div className="product-card__meta">
          <span>{price}</span>
          <span>View details</span>
        </div>
      </a>
    </article>
  );
}
