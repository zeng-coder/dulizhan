import { SectionShell } from "@/components/layout/section-shell";

const items = [
  "Who are these products for?",
  "Are these pieces appropriate for gifting?",
  "How should Buddhist objects be placed at home?",
  "How do I care for wood, resin, and incense accessories?",
];

export default function FaqPage() {
  return (
    <main className="page-shell page-shell--stacked">
      <SectionShell title="Frequently asked questions" intro="Practical answers for first-time buyers and gift shoppers.">
        <ul className="faq-list">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </SectionShell>
    </main>
  );
}
