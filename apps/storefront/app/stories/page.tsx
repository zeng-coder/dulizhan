import { SectionShell } from "@/components/layout/section-shell";
import { StoryCard } from "@/components/story/story-card";
import { getAllStories } from "@/lib/store-content";

export default function StoriesPage() {
  const stories = getAllStories();

  return (
    <main className="page-shell page-shell--stacked">
      <SectionShell
        title="Stories behind the objects"
        intro="Guides and essays that explain meaning, placement, and gifting context."
      >
        <div className="story-grid">
          {stories.map((story) => (
            <StoryCard key={story.handle} story={story} />
          ))}
        </div>
      </SectionShell>
    </main>
  );
}
