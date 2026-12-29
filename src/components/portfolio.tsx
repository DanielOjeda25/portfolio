import BlurFade from "@/components/magicui/blur-fade";
import { ProjectCard } from "@/components/project-card";
import { Button } from "@/components/ui/button";
import { VoxelScene } from "@/components/voxel-scene";
import { CONTENT, SITE, type Locale } from "@/data/content";
import { Download, Mail, MapPin } from "lucide-react";

const heading = "text-2xl font-semibold tracking-tight";

export function Portfolio({ locale }: { locale: Locale }) {
  const t = CONTENT[locale];
  return (
    <main lang={locale} className="mx-auto flex max-w-5xl flex-col gap-20 px-6 pb-32">
      <section id="top" className="lg:flex lg:min-h-[88vh] lg:flex-row-reverse lg:items-center lg:gap-8">
        <div className="-mx-6 h-[300px] sm:h-[380px] lg:mx-0 lg:-mr-24 lg:h-[520px] lg:flex-1">
          <VoxelScene label={t.hero.scene} />
        </div>
        <BlurFade className="lg:w-[27rem] lg:shrink-0">
          <p className="text-lg text-muted-foreground">{t.hero.greeting}</p>
          <h1 className="mt-1 max-w-2xl text-balance text-4xl font-semibold tracking-tight sm:text-6xl">
            {t.hero.headline}
          </h1>
          <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">{t.hero.intro}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a href={t.hero.cvHref} download>
                <Download className="mr-2 size-4" aria-hidden />
                {t.hero.cv}
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="#projects">{t.hero.projects}</a>
            </Button>
          </div>
          <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="size-4 shrink-0" aria-hidden />
            {t.hero.location}
          </p>
        </BlurFade>
      </section>

      <section id="projects" className="flex flex-col gap-6">
        <div>
          <h2 className={heading}>{t.projects.title}</h2>
          <p className="mt-1 text-muted-foreground">{t.projects.intro}</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {t.projects.items.map((project) => (
            <BlurFade key={project.title} inView className="h-full">
              <ProjectCard project={project} visit={t.projects.visit} />
            </BlurFade>
          ))}
        </div>
      </section>

      <section id="work" className="flex flex-col gap-6">
        <h2 className={heading}>{t.work.title}</h2>
        <ol className="divide-y border-y">
          {t.work.items.map((job) => (
            <li key={job.company} className="grid gap-x-6 gap-y-2 py-6 sm:grid-cols-[11rem_1fr]">
              <p className="text-sm tabular-nums text-muted-foreground sm:pt-0.5">{job.period}</p>
              <div>
                <h3 className="font-semibold">
                  {job.href ? (
                    <a
                      href={job.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-border underline-offset-4 hover:decoration-brand"
                    >
                      {job.company}
                    </a>
                  ) : (
                    job.company
                  )}
                </h3>
                <p className="text-sm text-brand">{job.role}</p>
                {job.points.map((point) => (
                  <p key={point} className="mt-2 max-w-prose leading-relaxed text-muted-foreground">
                    {point}
                  </p>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="about" className="grid gap-12 sm:grid-cols-2">
        <div className="flex flex-col gap-4">
          <h2 className={heading}>{t.about.title}</h2>
          {t.about.paragraphs.map((p) => (
            <p key={p} className="text-pretty leading-relaxed text-muted-foreground">
              {p}
            </p>
          ))}
          <p className="text-pretty leading-relaxed text-muted-foreground">
            {t.about.teach}{" "}
            <a
              href={SITE.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground underline decoration-brand underline-offset-4"
            >
              {t.about.teachLink}
            </a>
            .
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <h2 className={heading}>{t.skills.title}</h2>
          <dl className="flex flex-col gap-3">
            {t.skills.groups.map((group) => (
              <div key={group.name}>
                <dt className="text-sm text-muted-foreground">{group.name}</dt>
                <dd className="font-medium">{group.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="education" className="flex flex-col gap-6">
        <h2 className={heading}>{t.education.title}</h2>
        <ul className="flex flex-col gap-4">
          {t.education.items.map((item) => (
            <li key={item.name} className="flex flex-wrap items-baseline justify-between gap-x-6">
              <div>
                <h3 className="font-semibold">{item.name}</h3>
                <p className="text-muted-foreground">{item.place}</p>
              </div>
              <p className="text-sm tabular-nums text-muted-foreground">{item.period}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="contact" className="rounded-2xl border bg-card px-6 py-12 sm:px-12">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{t.contact.title}</h2>
        <p className="mt-3 max-w-lg text-pretty leading-relaxed text-muted-foreground">{t.contact.text}</p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Button asChild size="lg">
            <a href={`mailto:${SITE.email}`}>
              <Mail className="mr-2 size-4" aria-hidden />
              {t.contact.email}
            </a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href={SITE.github} target="_blank" rel="noopener noreferrer">
              {t.contact.github}
            </a>
          </Button>
        </div>
        <p className="mt-5 select-all break-all text-sm text-muted-foreground">{SITE.email}</p>
      </section>
    </main>
  );
}
