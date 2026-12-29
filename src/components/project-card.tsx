import { ProjectCover } from "@/components/project-cover";
import type { Project } from "@/data/content";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

export function ProjectCard({ project, visit }: { project: Project; visit: string }) {
  const { title, href, image, cover, role, description, tags } = project;
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border bg-card transition-colors hover:border-brand">
      <div className="relative aspect-video overflow-hidden border-b">
        {image ? (
          <Image
            src={image}
            alt=""
            fill
            sizes="(min-width: 640px) 496px, 100vw"
            className="object-cover object-left-top"
          />
        ) : (
          cover && <ProjectCover kind={cover} />
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold tracking-tight">
              {href ? (
                <a href={href} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0">
                  {title}
                  <span className="sr-only"> ({visit})</span>
                </a>
              ) : (
                title
              )}
            </h3>
            <p className="text-sm text-brand">{role}</p>
          </div>
          {href && (
            <ArrowUpRight
              className="mt-1 size-5 shrink-0 text-muted-foreground transition-colors group-hover:text-brand"
              aria-hidden
            />
          )}
        </div>
        <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{description}</p>
        {tags.length > 0 && (
          <ul className="mt-auto flex flex-wrap gap-1.5 pt-1">
            {tags.map((tag) => (
              <li key={tag} className="rounded-md bg-muted px-2 py-1 text-xs font-medium">
                {tag}
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
