import { ArrowUpRightIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";

export type AppScreen = { src: string; alt: string };

/** A shipped app: icon and name, what it does, links, and its real screens.
 * Matches the ScrubCard next to it. Screens scroll sideways on a phone. */
export function AppShowcaseCard({
  name,
  subtitle,
  icon,
  description,
  technologies,
  links,
  screens,
}: {
  name: string;
  subtitle: string;
  icon: string;
  description: string;
  technologies: readonly string[];
  links: readonly { label: string; href: string }[];
  screens: readonly AppScreen[];
}) {
  return (
    <div className="overflow-hidden rounded-xl border bg-card p-4 sm:px-5 sm:py-[18px]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <Image src={icon} alt="" width={36} height={36} className="size-9 shrink-0 rounded-[9px] border" />
          <div className="grid min-w-0 gap-0.5">
            <h3 className="truncate text-sm leading-[18px]">{name}</h3>
            <p className="truncate text-xs text-muted-foreground">{subtitle}</p>
          </div>
        </div>
        <div className="flex gap-4 text-xs">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
            >
              {link.label}
              <ArrowUpRightIcon aria-hidden className="size-3" />
            </Link>
          ))}
        </div>
      </div>

      <p className="mt-4 text-pretty text-sm text-muted-foreground">{description}</p>

      <div className="mt-3 flex flex-wrap gap-1">
        {technologies.map((tech) => (
          <Badge key={tech} variant="secondary" className="px-1.5 py-0 text-[11px]">
            {tech}
          </Badge>
        ))}
      </div>

      <ul
        aria-label={`${name} screenshots`}
        tabIndex={0}
        className="-mx-4 mt-5 flex snap-x scroll-px-4 gap-3 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:scroll-px-0 sm:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {screens.map((screen) => (
          <li key={screen.src} className="w-[42%] shrink-0 snap-start sm:w-auto sm:flex-1 sm:shrink">
            <Image
              src={screen.src}
              alt={screen.alt}
              width={640}
              height={1390}
              sizes="(min-width: 640px) 150px, 42vw"
              className="h-auto w-full rounded-2xl border"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
