import { cn } from "@/lib/utils";

interface ImageBlockProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  aspect?: "square" | "video" | "portrait";
}

const aspectClass: Record<NonNullable<ImageBlockProps["aspect"]>, string> = {
  square: "aspect-square",
  video: "aspect-video",
  portrait: "aspect-[3/4]",
};

/** Generic media block for CMS-driven imagery sections (city highlights, editorial content, etc). */
export function ImageBlock({ src, alt, caption, className, aspect = "video" }: ImageBlockProps) {
  return (
    <figure className={cn("overflow-hidden rounded-xl bg-muted", className)}>
      <div className={aspectClass[aspect]}>
        <img src={src} alt={alt} className="h-full w-full object-cover" loading="lazy" />
      </div>
      {caption && (
        <figcaption className="px-1 py-2 text-sm text-muted-foreground">{caption}</figcaption>
      )}
    </figure>
  );
}
