import { SectionShell } from "@/components/layout/section-shell";

export default function ReturnsPage() {
  return (
    <main className="page-shell page-shell--stacked">
      <SectionShell title="Returns" intro="Our return policy for Buddhist objects and altar decor.">
        <p>
          Unused items in original condition may be returned within 30 days of delivery. Please
          contact us before initiating a return so we can guide you through the process.
        </p>
      </SectionShell>
    </main>
  );
}
