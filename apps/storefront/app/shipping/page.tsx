import { SectionShell } from "@/components/layout/section-shell";

export default function ShippingPage() {
  return (
    <main className="page-shell page-shell--stacked">
      <SectionShell title="Shipping" intro="Shipping rates, timelines, and what to expect.">
        <p>
          Standard shipping is available within the continental United States. Orders are typically
          processed within 1–3 business days. Delivery timelines vary by location.
        </p>
      </SectionShell>
    </main>
  );
}
