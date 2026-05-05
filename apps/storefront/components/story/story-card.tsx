import type { StoryContent } from "@/types/content";

type StoryCardProps = {
  story: StoryContent;
};

export function StoryCard({ story }: StoryCardProps) {
  return (
    <a href={`/stories/${story.handle}`} className="story-card">
      <h3>{story.title}</h3>
      <p>{story.summary}</p>
    </a>
  );
}
