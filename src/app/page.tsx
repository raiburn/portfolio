import Image from "next/image";
import {
  Avatar,
  Badge,
  Card,
  GitHubIcon,
  IconButton,
  Link,
  LinkedInIcon,
  MailIcon,
  Paper,
  SkipLink,
  Spotlight,
  Stack,
  TableOfContents,
  Text,
} from "@stylhero/ui";
import { about, experience, profile, projects } from "@/data/site";
import { AskOscar } from "@/components/AskOscar";
import { RichText } from "@/components/RichText";

// Layout uses Tailwind (Stylhero's Tailwind theme); everything visible is a Stylhero component.

const sections = [
  { id: "about", label: "About" },
  { id: "ask", label: "Ask AI" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
];

function SectionHeading({ children }: { children: React.ReactNode }) {
  // Sticky label on small screens; hidden visually on large screens where the left nav takes over.
  return (
    <Paper
      tone="page"
      elevation={0}
      radius="none"
      className="sticky top-0 z-20 -mx-6 mb-4 w-screen px-6 py-5 md:-mx-12 md:px-12 lg:sr-only"
    >
      <Text variant="label" as="h2">
        {children}
      </Text>
    </Paper>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <Stack as="ul" direction="row" wrap gap={2} className="mt-3" aria-label="Technologies used">
      {items.map((item) => (
        <li key={item}>
          <Badge tone="primary">{item}</Badge>
        </li>
      ))}
    </Stack>
  );
}

// Entry on the page: surface appears on hover, and the whole card opens the title link.
function Entry({ aside, children }: { aside?: React.ReactNode; children: React.ReactNode }) {
  return (
    <Card variant="ghost" className="sm:-mx-6 sm:grid sm:grid-cols-8 sm:gap-4">
      {aside && <div className="sm:col-span-2">{aside}</div>}
      <div className={aside ? "sm:col-span-6" : "sm:col-span-8"}>{children}</div>
    </Card>
  );
}

export default function Home() {
  const { links } = profile;

  return (
    <>
      <Spotlight />
      <SkipLink />
      <div id="top" className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 md:px-12 md:py-20 lg:px-24 lg:py-0">
        <div className="lg:flex lg:justify-between lg:gap-4">
          {/* Left column */}
          <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[48%] lg:flex-col lg:justify-between lg:py-24">
            <div>
              <Avatar name={profile.fullName} size="xl" className="mb-6">
                <Image src={profile.photo} alt={profile.fullName} width={80} height={80} priority />
              </Avatar>
              <Text variant="display">
                <Link href="#top" tone="ink">
                  {profile.name}
                </Link>
              </Text>
              <Text variant="h3" as="h2" className="mt-3">
                {profile.role}
              </Text>
              <Text tone="muted" className="mt-4 max-w-xs">
                {profile.tagline}
              </Text>
              <TableOfContents items={sections} label="In-page jump links" className="mt-16 hidden w-max lg:block" />
            </div>

            <Stack as="ul" direction="row" gap={2} className="-ml-2.5 mt-8" aria-label="Social media">
              <li>
                <IconButton size="lg" href={links.github} label="GitHub">
                  <GitHubIcon />
                </IconButton>
              </li>
              <li>
                <IconButton size="lg" href={links.linkedin} label="LinkedIn">
                  <LinkedInIcon />
                </IconButton>
              </li>
              <li>
                <IconButton size="lg" href={`mailto:${links.email}`} label="Email">
                  <MailIcon />
                </IconButton>
              </li>
            </Stack>
          </header>

          {/* Right column */}
          <main id="content" className="pt-24 lg:w-[52%] lg:py-24">
            <section id="about" aria-label="About me" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
              <SectionHeading>About</SectionHeading>
              <Stack gap={4}>
                {about.map((p) => (
                  <Text key={p} tone="muted">
                    <RichText text={p} />
                  </Text>
                ))}
              </Stack>
            </section>

            <section id="ask" aria-label="Ask about me" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
              <SectionHeading>Ask AI</SectionHeading>
              <AskOscar email={links.email} />
            </section>

            <section id="experience" aria-label="Work experience" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
              <SectionHeading>Experience</SectionHeading>
              <Stack as="ol" gap={6}>
                {experience.map((role) => (
                  <li key={role.company}>
                    <Entry
                      aside={
                        <Text variant="label" tone="muted" as="p" className="mb-2 mt-1">
                          {role.period}
                        </Text>
                      }
                    >
                      <Text variant="h3">
                        {role.href ? (
                          <Link href={role.href} tone="ink" external stretched>
                            {role.title} · {role.company}
                          </Link>
                        ) : (
                          <>
                            {role.title} · {role.company}
                          </>
                        )}
                      </Text>
                      {role.clients && (
                        <Text variant="small" tone="muted" className="mt-1">
                          Clients:{" "}
                          {role.clients.map((c, i) => (
                            <span key={c.name}>
                              {i > 0 && " · "}
                              {c.href ? (
                                <Link href={c.href} tone="ink" external>
                                  {c.name}
                                </Link>
                              ) : (
                                c.name
                              )}
                            </span>
                          ))}
                        </Text>
                      )}
                      <Stack as="ul" gap={2} className="mt-2">
                        {role.highlights.map((h) => (
                          <Text key={h} as="li" variant="small" tone="muted">
                            {h}
                          </Text>
                        ))}
                      </Stack>
                      <Tags items={role.stack} />
                    </Entry>
                  </li>
                ))}
              </Stack>
              <div className="mt-12">
                <Link href={links.resume} tone="ink" external>
                  View Full Résumé
                </Link>
              </div>
            </section>

            <section id="projects" aria-label="Selected projects" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
              <SectionHeading>Projects</SectionHeading>
              <Stack as="ul" gap={6}>
                {projects.map((project) => (
                  <li key={project.name}>
                    <Entry
                      aside={
                        project.image && (
                          <Paper outlined elevation={0} radius="md" className="mt-1 overflow-hidden">
                            <Image src={project.image} alt="" width={200} height={88} className="block" />
                          </Paper>
                        )
                      }
                    >
                      <Text variant="h3">
                        {project.href ? (
                          <Link href={project.href} tone="ink" external stretched>
                            {project.name}
                          </Link>
                        ) : (
                          project.name
                        )}
                        {project.status && (
                          <Badge tone="accent" className="ml-2 align-middle">
                            {project.status}
                          </Badge>
                        )}
                      </Text>
                      <Text variant="small" tone="muted" className="mt-2">
                        {project.description}
                      </Text>
                      {project.caseStudy && (
                        <Text variant="small" className="mt-2">
                          <Link href={`/projects/${project.caseStudy}`}>Read the case study →</Link>
                        </Text>
                      )}
                      <Tags items={project.stack} />
                    </Entry>
                  </li>
                ))}
              </Stack>
            </section>

            <footer className="max-w-md pb-16 sm:pb-0">
              <Text variant="small" tone="muted">
                Built with Next.js, Tailwind CSS and my own design system, Stylhero. Deployed on Vercel. Layout inspired by{" "}
                <Link href="https://brittanychiang.com" tone="ink" target="_blank" rel="noreferrer noopener">
                  Brittany Chiang
                </Link>
                .
              </Text>
            </footer>
          </main>
        </div>
      </div>
    </>
  );
}
