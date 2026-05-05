import { SectionShell } from "@/components/layout/section-shell";

export default function ContactPage() {
  return (
    <main className="page-shell page-shell--stacked">
      <SectionShell title="Contact" intro="Questions about objects, gifting, or your order?">
        <p>
          Reach out through our contact form or email us directly. We respond to inquiries within
          one business day.
        </p>
      </SectionShell>
    </main>
  );
}
