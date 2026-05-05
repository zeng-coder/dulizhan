import { SectionShell } from "@/components/layout/section-shell";

export default function TermsPage() {
  return (
    <main className="page-shell page-shell--stacked">
      <SectionShell title="Terms of service" intro="Terms governing the use of this store.">
        <p>
          By using Lotus Lantern, you agree to these terms. Products are sold as described with
          the material and placement information provided on each product page.
        </p>
      </SectionShell>
    </main>
  );
}
