import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import Markdown from "react-markdown";
import { MotionSafeVideo } from "@/components/motion-safe-video";

interface Props {
  title: string;
  href?: string;
  description: string;
  dates: string;
  tags: readonly string[];
  link?: string;
  image?: string;
  video?: string;
  /** Still shown before the video plays, and instead of autoplay under Reduce Motion */
  poster?: string;
  links?: readonly {
    icon: React.ReactNode;
    type: string;
    href: string;
  }[];
  /** Still running and maintained; otherwise shown as retired */
  active?: boolean;
  className?: string;
}

const LIVE = "text-[hsl(160_84%_39%)] dark:text-[hsl(158_64%_52%)]";

export function ProjectStatus({ active }: { active?: boolean }) {
  return active ? (
    <span className={cn("inline-flex items-center gap-1 font-medium", LIVE)}>
      <span aria-hidden className="size-1.5 rounded-full bg-current" />
      Live
    </span>
  ) : (
    <span className="font-medium text-muted-foreground">Retired</span>
  );
}

export function ProjectCard({
  title,
  href,
  description,
  dates,
  tags,
  link,
  image,
  video,
  poster,
  links,
  active,
  className,
}: Props) {
  return (
    <Card
      className={
        "flex flex-col overflow-hidden border hover:shadow-lg transition-all duration-300 ease-out h-full"
      }
    >
      <Link
        href={href || "#"}
        className={cn("block cursor-pointer", className)}
      >
        {video && (
          <MotionSafeVideo
            src={video}
            poster={poster}
            className="pointer-events-none mx-auto h-40 w-full object-cover object-top" // needed because random black line at bottom of video
          />
        )}
        {image && (
          <Image
            src={image}
            alt={title}
            width={500}
            height={300}
            className="h-40 w-full overflow-hidden object-cover object-top"
          />
        )}
      </Link>
      <CardHeader className="px-2">
        <div className="space-y-1">
          <Link href={href || "#"} className="group/title inline-flex">
            <CardTitle className="mt-1 text-base group-hover/title:underline underline-offset-4 decoration-foreground/30">
              {title}
            </CardTitle>
          </Link>
          <div className="flex items-center gap-2 font-sans text-xs">
            <time>{dates}</time>
            <span aria-hidden className="h-3 w-px bg-border" />
            <ProjectStatus active={active} />
          </div>
          <div className="hidden font-sans text-xs underline print:visible">
            {link?.replace("https://", "").replace("www.", "").replace("/", "")}
          </div>
          <Markdown className="prose max-w-full text-pretty font-sans text-xs text-muted-foreground dark:prose-invert">
            {description}
          </Markdown>
        </div>
      </CardHeader>
      <CardContent className="mt-auto flex flex-col px-2">
        {tags && tags.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1">
            {tags?.map((tag) => (
              <Badge
                className="px-1.5 py-0 text-xs font-medium"
                variant="secondary"
                key={tag}
              >
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </CardContent>
      <CardFooter className="px-2 pb-2">
        {links && links.length > 0 && (
          <div className="flex flex-row flex-wrap items-start gap-1">
            {links?.map((link, idx) => (
              <Link href={link?.href} key={idx} target="_blank">
                <Badge key={idx} className="flex gap-1.5 px-2 py-1 text-xs">
                  {link.icon}
                  {link.type}
                </Badge>
              </Link>
            ))}
          </div>
        )}
      </CardFooter>
    </Card>
  );
}
