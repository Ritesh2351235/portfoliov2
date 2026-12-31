import Image from "next/image";
import { cn } from "@/lib/utils";
import BlurFade from "./magicui/blur-fade";

interface GalleryItem {
  readonly src: string;
  readonly alt: string;
  /** Tile width on a 6-column grid; each row should add up to 6 */
  readonly span: 2 | 3 | 4;
  /** CSS object-position, for photos whose subject is off-centre */
  readonly position?: string;
}

const SPAN = { 2: "sm:col-span-2", 3: "sm:col-span-3", 4: "sm:col-span-4" };

/** Phones get a wide first photo, then two columns of squares. */
export function ImageGallery({ images, delay = 0.04 }: { images: readonly GalleryItem[]; delay?: number }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-6">
      {images.map(({ src, alt, span, position }, i) => (
        <BlurFade key={src} delay={delay + i * 0.05} className={cn(i === 0 && "col-span-2", SPAN[span])}>
          <div
            className={cn(
              "relative overflow-hidden rounded-xl bg-muted sm:aspect-auto sm:h-[240px]",
              i === 0 ? "aspect-video" : "aspect-square"
            )}
          >
            <Image
              src={src}
              alt={alt}
              fill
              sizes={`(min-width: 640px) ${span * 105}px, ${i === 0 ? 100 : 50}vw`}
              className="object-cover"
              style={{ objectPosition: position }}
            />
          </div>
        </BlurFade>
      ))}
    </div>
  );
}
