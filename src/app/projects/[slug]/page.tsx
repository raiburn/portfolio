import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeftIcon, Badge, Divider, Link, Paper, Spotlight, Stack, Stat, Text, Timeline } from "@stylhero/ui";
import { caseStudies, getCaseStudy } from "@/data/case-studies";
import { profile } from "@/data/site";
import { RichText } from "@/components/RichText";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const study = getCaseStudy((await params).slug);
  if (!study) return {};
  const title = `${study.name} case study · ${profile.name}`;
  return {
    title,
    description: study.summary,
    alternates: { canonical: `/projects/${study.slug}` },
    openGraph: { type: "article", url: `/projects/${study.slug}`, title, description: study.summary },
    twitter: { card: "summary_large_image", title, description: study.summary },
  };
}

function BackLink() {
  return (
    <Link href="/#projects" className="inline-flex items-center gap-1">
      <ArrowLeftIcon width={16} height={16} />
      {profile.name}
    </Link>
  );
}

function Figure({ src, alt, caption, priority }: { src: string; alt: string; caption?: string; priority?: boolean }) {
  return (
    <figure className="mt-8">
      <Paper outlined elevation={0} className="overflow-hidden">
        <Image
          src={src}
          alt={alt}
          width={1440}
          height={795}
          priority={priority}
          sizes="(min-width: 768px) 768px, 100vw"
          className="block"
        />
      </Paper>
      {caption && (
        <Text as="figcaption" variant="small" tone="muted" className="mt-2">
          {caption}
        </Text>
      )}
    </figure>
  );
}

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <Text as="dt" variant="label" tone="muted">
        {label}
      </Text>
      <Text as="dd" className="mt-1">
        {children}
      </Text>
    </div>
  );
}

export default async function CaseStudyPage({ params }: Props) {
  const study = getCaseStudy((await params).slug);
  if (!study) notFound();

  return (
    <>
      <Spotlight />
      <main className="mx-auto min-h-screen max-w-3xl px-6 py-12 md:px-12 md:py-20 lg:py-24">
        <BackLink />

        <header className="mt-10">
          <Badge tone="accent">Case study</Badge>
          <Text variant="display" className="mt-3">
            {study.name}
          </Text>
          <Text variant="lead" tone="muted" className="mt-4">
            {study.summary}
          </Text>
          <dl className="mt-8 grid gap-6 sm:grid-cols-3">
            <Fact label="Role">{study.role}</Fact>
            <Fact label="Timeline">{study.period}</Fact>
            {study.live && (
              <Fact label="Live">
                <Link href={study.live} external>
                  {new URL(study.live).host}
                </Link>
              </Fact>
            )}
            {study.repo && (
              <Fact label="Code">
                <Link href={study.repo} external>
                  GitHub
                </Link>
              </Fact>
            )}
          </dl>
          <Stack as="ul" direction="row" wrap gap={2} className="mt-6" aria-label="Technologies used">
            {study.stack.map((item) => (
              <li key={item}>
                <Badge tone="primary">{item}</Badge>
              </li>
            ))}
          </Stack>
        </header>

        <Figure src={study.hero.src} alt={study.hero.alt} priority />

        <ul className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4" aria-label="Key numbers">
          {study.stats.map((s) => (
            <li key={s.label}>
              <Stat value={s.value} label={s.label} valueFirst />
            </li>
          ))}
        </ul>

        {study.sections.map((section) => (
          <section key={section.heading} className="mt-16">
            <Text variant="h2">{section.heading}</Text>
            <Stack gap={4} className="mt-4">
              {section.paragraphs?.map((p) => (
                <Text key={p} tone="muted">
                  <RichText text={p} />
                </Text>
              ))}
            </Stack>
            {section.bullets && (
              <Stack as="ul" gap={3} className="mt-4 list-disc pl-5">
                {section.bullets.map((b) => (
                  <Text key={b} as="li" tone="muted">
                    <RichText text={b} />
                  </Text>
                ))}
              </Stack>
            )}
            {section.steps && (
              <Timeline
                className="mt-4"
                events={section.steps.map((step, i) => ({ title: `Step ${i + 1}`, description: step }))}
              />
            )}
            {section.image && <Figure {...section.image} />}
          </section>
        ))}

        <Divider className="mt-20" />
        <footer className="flex flex-wrap items-center justify-between gap-4 pt-8">
          <BackLink />
          {(study.live || study.repo) && (
            <Link href={(study.live ?? study.repo)!} tone="ink" external>
              {study.live ? `Try ${study.name}` : "View the code"}
            </Link>
          )}
        </footer>
      </main>
    </>
  );
}
