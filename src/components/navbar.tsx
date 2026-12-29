"use client";

import { Icons } from "@/components/icons";
import { Dock, DockIcon } from "@/components/magicui/dock";
import { ModeToggle } from "@/components/mode-toggle";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { CONTENT, SITE } from "@/data/content";
import { Briefcase, HomeIcon, LayoutGrid, Mail } from "lucide-react";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

const iconClass =
  "size-full cursor-pointer rounded-3xl border bg-background p-0 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground";

function Item({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent side="top" sideOffset={8} className="rounded-lg bg-primary px-3 py-1.5 text-sm text-primary-foreground">
        {label}
      </TooltipContent>
    </Tooltip>
  );
}

export default function Navbar() {
  const spanish = usePathname().startsWith("/es");
  const t = CONTENT[spanish ? "es" : "en"].nav;

  const sections = [
    { href: "#top", label: t.home, icon: HomeIcon },
    { href: "#projects", label: t.projects, icon: LayoutGrid },
    { href: "#work", label: t.work, icon: Briefcase },
  ];
  const links = [
    { href: SITE.github, label: "GitHub", icon: Icons.github },
    ...(SITE.linkedin ? [{ href: SITE.linkedin, label: "LinkedIn", icon: Icons.linkedin }] : []),
    { href: `mailto:${SITE.email}`, label: t.contact, icon: Mail },
  ];

  return (
    <nav className="pointer-events-none fixed inset-x-0 bottom-4 z-30">
      <Dock className="pointer-events-auto relative mx-auto flex h-14 w-fit gap-1.5 border bg-card p-2 sm:gap-2">
        {sections.map(({ href, label, icon: Icon }) => (
          <Item key={href} label={label}>
            <a href={href} aria-label={label} className={href === "#top" ? "hidden sm:block" : undefined}>
              <DockIcon className={iconClass}>
                <Icon className="size-full" />
              </DockIcon>
            </a>
          </Item>
        ))}
        <Separator orientation="vertical" className="m-auto h-2/3 w-px bg-border" />
        {links.map(({ href, label, icon: Icon }) => (
          <Item key={href} label={label}>
            <a
              href={href}
              aria-label={label}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
            >
              <DockIcon className={iconClass}>
                <Icon className="size-full" />
              </DockIcon>
            </a>
          </Item>
        ))}
        <Separator orientation="vertical" className="m-auto h-2/3 w-px bg-border" />
        <Item label={t.language}>
          <a href={spanish ? "/" : "/es"} hrefLang={spanish ? "en" : "es"} aria-label={t.language}>
            <DockIcon className={iconClass}>
              <span className="text-xs font-semibold">{spanish ? "EN" : "ES"}</span>
            </DockIcon>
          </a>
        </Item>
        <Item label={t.theme}>
          <DockIcon className={iconClass}>
            <ModeToggle label={t.theme} className="size-full cursor-pointer" />
          </DockIcon>
        </Item>
      </Dock>
    </nav>
  );
}
