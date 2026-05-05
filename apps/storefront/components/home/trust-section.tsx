import { SectionShell } from "@/components/layout/section-shell";

export function TrustSection() {
  return (
    <SectionShell
      title="A storefront built on respect, not novelty"
      intro="Every object is introduced with material context, placement guidance, and the kind of story that helps first-time buyers understand what they are bringing into the home."
    >
      <div className="trust-grid">
        <article><h3>Material story</h3><p>Resin, wood, bronze, and mineral finishes explained in plain language.</p></article>
        <article><h3>Cultural care</h3><p>Clear Buddhist framing without flattening objects into generic decor.</p></article>
        <article><h3>Gift confidence</h3><p>Helpful cues for blessing gifts, altar objects, and everyday ritual pieces.</p></article>
      </div>
    </SectionShell>
  );
}
