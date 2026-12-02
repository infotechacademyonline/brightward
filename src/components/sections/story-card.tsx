import { PhotoSlot } from "@/components/ui/photo-slot";
import { cn } from "@/lib/utils";

/**
 * A learner story.
 *
 * Not used on any live page yet, and deliberately so: there are no real
 * stories, and the content file rules out inventing them. It exists so the
 * layout can be reviewed on `/dev/design-system`, and so the first real story
 * is a content change rather than a build.
 *
 * The photograph is a marked slot for the same reason.
 */
export function StoryCard({
  name,
  outcome,
  quote,
  photoDescription,
  className,
}: {
  name: string;
  outcome: string;
  quote: string;
  photoDescription: string;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "flex flex-col overflow-hidden rounded-panel border border-border bg-card",
        className,
      )}
    >
      <PhotoSlot
        describe={photoDescription}
        className="rounded-none border-x-0 border-t-0"
        aspect="4/3"
      />
      <div className="flex flex-1 flex-col gap-3 p-6.5">
        <span className="self-start rounded-pill bg-accent px-3 py-1.5 text-[13px] font-semibold text-on-accent">
          {outcome}
        </span>
        <h3 className="type-h3">{name}</h3>
        <p className="font-head text-[19px] leading-snug font-bold tracking-[-0.01em]">
          {quote}
        </p>
      </div>
    </article>
  );
}
