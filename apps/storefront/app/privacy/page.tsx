import { SectionShell } from "@/components/layout/section-shell";

export default function PrivacyPage() {
  return (
    <main className="page-shell page-shell--stacked">
      <SectionShell title="Privacy policy" intro="How we handle your information.">
        <p>
          We collect only the information needed to process your order and communicate about it.
          Your data is never sold or shared with third parties for marketing purposes.
        </p>
      </SectionShell>
    </main>
  );
}
