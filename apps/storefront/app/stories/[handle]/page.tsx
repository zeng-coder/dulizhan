import { notFound } from "next/navigation";
import { SectionShell } from "@/components/layout/section-shell";
import { StoryCard } from "@/components/story/story-card";
import { getAllStories, getStoryByHandle } from "@/lib/store-content";

type StoryDetailPageProps = {
  params: Promise<{ handle: string }>;
};

export default async function StoryDetailPage({ params }: StoryDetailPageProps) {
  const { handle } = await params;
  const story = getStoryByHandle(handle);
  const allStories = getAllStories();

  if (!story) {
    notFound();
  }

  const relatedStories = allStories.filter(
    (candidate) => candidate.handle !== story.handle,
  );

  return (
    <main className="page-shell page-shell--stacked">
      <SectionShell title={story.title} intro={story.summary}>
        {story.body.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </SectionShell>
      {relatedStories.length > 0 ? (
        <SectionShell title="More stories">
          <div className="story-grid">
            {relatedStories.map((related) => (
              <StoryCard key={related.handle} story={related} />
            ))}
          </div>
        </SectionShell>
      ) : null}
    </main>
  );
}
