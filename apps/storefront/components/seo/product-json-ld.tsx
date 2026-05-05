type ProductJsonLdProps = {
  name: string;
  description: string;
  price: string;
  url: string;
};

export function ProductJsonLd({ name, description, price, url }: ProductJsonLdProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description,
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price: price.replace("$", ""),
      availability: "https://schema.org/InStock",
      url,
    },
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />;
}
