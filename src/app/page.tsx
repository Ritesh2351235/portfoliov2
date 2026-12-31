import { HackathonCard } from "@/components/hackathon-card";
import { ImageGallery } from "@/components/image-gallery";
import { AppMetricsChart } from "@/components/app-metrics-chart";
import { AppShowcaseCard } from "@/components/app-showcase-card";
import ContributionSkyline, { type ContributionDay } from "@/components/ui/contribution-skyline";
import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { ProjectCard } from "@/components/project-card";
import { ResumeCard } from "@/components/resume-card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { DATA } from "@/data/resume";
import { getGithubContributions } from "@/lib/github";
import { getAppMetrics, type AppMetrics } from "@/lib/revenuecat";
import { ArrowUpRightIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Markdown from "react-markdown";
import { Fragment, type ReactNode } from "react";

const BLUR_FADE_DELAY = 0.04;

// Live numbers (RevenueCat, GitHub) are re-fetched at most hourly
export const revalidate = 3600;

/**
 * Landing page layout. "story" leads with proof (live usage, shipped projects)
 * and pushes credentials down. Set to "classic" to restore the previous order and hero copy.
 */
const LAYOUT: "story" | "classic" = "story";

const ORDER = {
  story: ["hero", "about", "now", "work", "traction", "lab", "github", "hackathons", "education", "gallery", "contact"],
  classic: ["hero", "about", "traction", "work", "education", "skills", "github", "projects", "hackathons", "gallery", "contact"],
} as const;


const LAB_LINK: Record<string, string> = { Source: "Source code", Article: "Write-up on DEV", Website: "Visit site" };

type Ctx = { appMetrics: AppMetrics | null; contributions: ContributionDay[] | null };

// The one section heading style: left-aligned, 20px bold, optional muted note on the right
function SectionHeading({ children, aside }: { children: ReactNode; aside?: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <h2 className="text-xl font-bold">{children}</h2>
      {aside && <span className="text-right text-xs text-muted-foreground">{aside}</span>}
    </div>
  );
}

function CenteredHeading({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center space-y-4 text-center">
      <div className="space-y-2">
        {eyebrow && (
          <div className="inline-block rounded-lg bg-foreground text-background px-3 py-1 text-sm">{eyebrow}</div>
        )}
        <h2 className="text-3xl font-bold sm:text-5xl">{title}</h2>
        {children && (
          <p className="text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">{children}</p>
        )}
      </div>
    </div>
  );
}

const story = LAYOUT === "story";
const hero = story ? DATA : DATA.classic;

const SECTIONS: Record<(typeof ORDER)[keyof typeof ORDER][number], (ctx: Ctx) => ReactNode> = {
  hero: () => (
    <section id="hero">
      <div className="mx-auto w-full max-w-2xl space-y-8">
        <div className="gap-2 flex justify-between">
          <div className="flex-col flex flex-1 space-y-1.5">
            <BlurFadeText
              delay={BLUR_FADE_DELAY}
              className="text-3xl font-bold sm:text-5xl xl:text-6xl/none"
              yOffset={8}
              text={story ? `Hi, I'm ${DATA.name.split(" ")[0]}` : `Hi, I'm ${DATA.name.split(" ")[0]} 👋`}
            />
            <BlurFadeText className="max-w-[600px] md:text-xl" delay={BLUR_FADE_DELAY} text={hero.description} />
          </div>
          <BlurFade delay={BLUR_FADE_DELAY}>
            <Avatar className="size-32 border overflow-hidden rounded-full">
              <AvatarImage
                alt={DATA.name}
                src={DATA.avatarUrl}
                className="object-cover rounded-full"
              />
              <AvatarFallback>{DATA.initials}</AvatarFallback>
            </Avatar>
          </BlurFade>
        </div>
      </div>
    </section>
  ),

  about: () => (
    <section id="about">
      <BlurFade delay={BLUR_FADE_DELAY * 2}>
        <Markdown
          className="text-pretty text-sm text-muted-foreground leading-relaxed [&_a]:text-foreground [&_a]:underline [&_a]:underline-offset-4 [&_a]:decoration-foreground/30 hover:[&_a]:decoration-foreground/60 [&_a]:transition-colors [&_strong]:text-foreground [&_strong]:font-semibold"
          components={{
            a: ({ node, ...props }) => <a target="_blank" rel="noopener noreferrer" {...props} />,
          }}
        >
          {hero.summary}
        </Markdown>
      </BlurFade>
    </section>
  ),

  // Retired experiments: what each one did, what it was built with, and only links
  // that still work (open-source code, write-ups on DEV, a site that's still up)
  lab: () => {
    const lab = DATA.projects.filter((p) => !p.active);
    return (
      <section id="projects">
        <div className="flex min-h-0 flex-col gap-y-3">
          <BlurFade delay={BLUR_FADE_DELAY * 11}>
            <SectionHeading>The lab</SectionHeading>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 12}>
            <p className="text-pretty text-sm text-muted-foreground">
              {lab.length} products I built and shipped to test ideas fast. I don&apos;t maintain them anymore.
            </p>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 13}>
            <ul className="divide-y overflow-hidden rounded-xl border bg-card">
              {lab.map((p) => (
                <li key={p.title} className="flex gap-4 p-3 sm:p-4">
                  <div className="relative hidden h-16 w-28 shrink-0 overflow-hidden rounded-md border bg-muted sm:block">
                    {p.gallery[0] && (
                      <Image src={p.gallery[0]} alt="" fill sizes="112px" className="object-cover object-top" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-sm font-semibold">{p.title}</h3>
                      <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
                        {p.dates.match(/\d{4}/)?.[0]}
                      </span>
                    </div>
                    <p className="mt-1 text-pretty sm:line-clamp-2 text-xs text-muted-foreground">{p.description}</p>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {Array.from(new Set(p.technologies)).map((tech) => (
                        <Badge key={tech} variant="secondary" className="px-1.5 py-0 text-[11px] font-medium">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    {p.links.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs">
                        {p.links.map((link) => (
                          <Link
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-0.5 font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
                          >
                            {LAB_LINK[link.type] ?? link.type}
                            <ArrowUpRightIcon aria-hidden className="size-3" />
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </BlurFade>
        </div>
      </section>
    );
  },

  // What I'm building at SweetHawk, no internal details. The animated demo is parked in
  // components/demos/workflow-demo.tsx
  now: () => (
    <section id="now">
      <div className="flex min-h-0 flex-col gap-y-3">
        <BlurFade delay={BLUR_FADE_DELAY * 3}>
          <SectionHeading>What I&apos;m building now</SectionHeading>
        </BlurFade>
        <BlurFade delay={BLUR_FADE_DELAY * 4}>
          <p className="text-pretty text-sm text-muted-foreground">
            I&apos;m building a new product at Sweethawk called <span className="text-foreground">Workflows</span>. It
            automates complex internal processes in Zendesk, like employee onboarding and change management. It routes
            approvals, creates tasks and keeps tickets up to date on its own.
          </p>
        </BlurFade>
      </div>
    </section>
  ),

  // Apps on the App Store, then GeoInsight's live numbers (left out when RevenueCat has none)
  traction: ({ appMetrics }) => (
    <section id="traction">
      <div className="flex min-h-0 flex-col gap-y-3">
        <BlurFade delay={BLUR_FADE_DELAY * 3}>
          <SectionHeading>Shipped &amp; in use</SectionHeading>
        </BlurFade>
        {DATA.apps.map((app, id) => (
          <BlurFade key={app.name} delay={BLUR_FADE_DELAY * 4 + id * 0.05}>
            <AppShowcaseCard {...app} />
          </BlurFade>
        ))}
        {appMetrics && (
          <BlurFade delay={BLUR_FADE_DELAY * 6}>
            <AppMetricsChart metrics={appMetrics} fallbackIcon="/geoinsight.png" />
          </BlurFade>
        )}
      </div>
    </section>
  ),

  // Classic layout only; "story" shows projects as "traction" + "lab"
  projects: () => (
    <section id="projects">
      <div className="space-y-12 w-full py-12">
        <BlurFade delay={BLUR_FADE_DELAY * 11}>
          <CenteredHeading eyebrow="My Projects" title="Check out my projects">
            I&apos;ve built various projects, focussing on solving real-world problems that i have encountered.
          </CenteredHeading>
        </BlurFade>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 max-w-[800px] mx-auto">
          {DATA.projects.map((project, id) => (
            <BlurFade key={project.title} delay={BLUR_FADE_DELAY * 12 + id * 0.05}>
              <ProjectCard
                href={project.href}
                title={project.title}
                description={project.description}
                dates={project.dates}
                tags={project.technologies}
                image={project.image}
                video={project.video}
                poster={project.gallery[0]}
                links={project.links}
                active={project.active}
              />
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  ),

  work: () => (
    <section id="work">
      <div className="flex min-h-0 flex-col gap-y-3">
        <BlurFade delay={BLUR_FADE_DELAY * 5}>
          <h2 className="text-xl font-bold">Work experience</h2>
        </BlurFade>
        {DATA.work.map((work, id) => (
          <BlurFade key={work.company} delay={BLUR_FADE_DELAY * 6 + id * 0.05}>
            <ResumeCard
              logoUrl={work.logoUrl}
              altText={work.company}
              title={work.company}
              subtitle={work.title}
              href={work.href}
              badges={work.badges}
              period={`${work.start} - ${work.end ?? "Present"}`}
              description={work.description}
            />
          </BlurFade>
        ))}
      </div>
    </section>
  ),

  education: () => (
    <section id="education">
      <div className="flex min-h-0 flex-col gap-y-3">
        <BlurFade delay={BLUR_FADE_DELAY * 7}>
          <h2 className="text-xl font-bold">Education</h2>
        </BlurFade>
        {DATA.education.map((education, id) => (
          <BlurFade key={education.school} delay={BLUR_FADE_DELAY * 8 + id * 0.05}>
            <ResumeCard
              href={education.href}
              logoUrl={education.logoUrl}
              altText={education.school}
              title={education.school}
              subtitle={education.degree}
              period={`${education.start} - ${education.end}`}
            />
          </BlurFade>
        ))}
      </div>
    </section>
  ),

  skills: () => (
    <section id="skills">
      <div className="flex min-h-0 flex-col gap-y-3">
        <BlurFade delay={BLUR_FADE_DELAY * 9}>
          <h2 className="text-xl font-bold">Skills</h2>
        </BlurFade>
        <div className="flex flex-wrap gap-1">
          {DATA.skills.map((skill, id) => (
            <BlurFade key={skill} delay={BLUR_FADE_DELAY * 10 + id * 0.05}>
              <Badge>{skill}</Badge>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  ),

  // Hidden if the fetch fails: the skyline would otherwise render generated sample data
  github: ({ contributions }) =>
    contributions && (
      <section id="github">
        <div className="flex min-h-0 flex-col gap-y-3">
          <BlurFade delay={BLUR_FADE_DELAY * 10.5}>
            <h2 className="text-xl font-bold">GitHub activity</h2>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 11}>
            {/* Flat view first in "story" so it takes less room; visitors can still switch to 3D */}
            <ContributionSkyline
              data={contributions}
              defaultView={story ? "2d" : "3d"}
              palette="github"
            />
          </BlurFade>
        </div>
      </section>
    ),

  hackathons: () => (
    <section id="hackathons">
      <div className="flex min-h-0 flex-col gap-y-3">
        <BlurFade delay={BLUR_FADE_DELAY * 13}>
          <SectionHeading>Hackathons</SectionHeading>
        </BlurFade>
        <BlurFade delay={BLUR_FADE_DELAY * 14}>
          <ul className="mb-4 ml-6 mt-3 divide-y divide-dashed border-l">
            {DATA.hackathons.map((project, id) => (
              <BlurFade key={project.title + project.dates} delay={BLUR_FADE_DELAY * 15 + id * 0.05}>
                <HackathonCard
                  title={project.title}
                  description={project.description}
                  location={project.location}
                  dates={project.dates}
                  image={project.image}
                  links={project.links}
                />
              </BlurFade>
            ))}
          </ul>
        </BlurFade>
      </div>
    </section>
  ),

  gallery: () => (
    <section id="gallery" className="flex min-h-0 flex-col gap-y-3">
      <BlurFade delay={BLUR_FADE_DELAY * 16}>
        <SectionHeading>Outside of code</SectionHeading>
      </BlurFade>
      <BlurFade delay={BLUR_FADE_DELAY * 17}>
        <ImageGallery images={DATA.gallery} delay={BLUR_FADE_DELAY * 18} />
      </BlurFade>
    </section>
  ),

  contact: () => (
    <section id="contact">
      <div className="flex flex-col items-center gap-5 px-4 pt-10 pb-16 text-center">
        <BlurFade delay={BLUR_FADE_DELAY * 18}>
          <div className="space-y-3">
            <h2 className="text-3xl font-bold sm:text-5xl">Want to connect?</h2>
            <p className="mx-auto max-w-md text-muted-foreground">
              If you&apos;re hiring, building something, or just want to talk products, email me. It&apos;s the
              fastest way to reach me.
            </p>
          </div>
        </BlurFade>
        <BlurFade delay={BLUR_FADE_DELAY * 19}>
          <div className="flex flex-col items-center gap-2">
            <Link
              href={`mailto:${DATA.contact.email}`}
              className="inline-flex h-11 items-center rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Email me
            </Link>
            <span className="text-sm text-muted-foreground">
              {DATA.contact.email} ·{" "}
              <Link
                href={DATA.contact.social.LinkedIn.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-foreground"
              >
                LinkedIn
              </Link>
            </span>
          </div>
        </BlurFade>
      </div>
    </section>
  ),
};

export default async function Page() {
  const [appMetrics, contributions] = await Promise.all([
    getAppMetrics(),
    getGithubContributions("Ritesh2351235"),
  ]);
  const ctx: Ctx = { appMetrics, contributions };

  return (
    <main className="flex flex-col min-h-[100dvh] space-y-10 relative">
      {ORDER[LAYOUT].map((id) => (
        <Fragment key={id}>{SECTIONS[id](ctx)}</Fragment>
      ))}
    </main>
  );
}
