import { SectionShell } from "@/components/layout/section-shell";

export default function AboutPage() {
  return (
    <main className="page-shell page-shell--stacked">
      <SectionShell
        title="Why this store exists"
        intro="Lotus Lantern brings Buddhist objects into contemporary homes with more context, more care, and less novelty."
      >
        <p>
          We believe statues, malas, altar decor, and blessing gifts should be introduced with
          material and cultural clarity, especially for customers who are encountering them for the first time.
        </p>
      </SectionShell>
    </main>
  );
}
