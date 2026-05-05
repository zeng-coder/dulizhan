import { type StoryContent } from "@/types/content";
import { SectionShell } from "@/components/layout/section-shell";

type StoryFeatureGridProps = {
  stories: StoryContent[];
};

export function StoryFeatureGrid({ stories }: StoryFeatureGridProps) {
  return (
    <SectionShell
      title="Stories behind the objects"
      intro="Guides and essays that explain meaning, placement, and gifting context."
    >
      <div className="story-grid">
        {stories.map((story) => (
          <a key={story.handle} href={`/stories/${story.handle}`} className="story-card">
            <h3>{story.title}</h3>
            <p>{story.summary}</p>
          </a>
        ))}
      </div>
    </SectionShell>
  );
}
