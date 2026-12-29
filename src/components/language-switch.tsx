"use client";

import { CONTENT, type Locale } from "@/data/content";
import { Languages } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

const options: { locale: Locale; href: string; name: string }[] = [
  { locale: "en", href: "/", name: "English" },
  { locale: "es", href: "/es", name: "Español" },
];

export function LanguageSwitch() {
  const current: Locale = usePathname().startsWith("/es") ? "es" : "en";

  useEffect(() => {
    document.documentElement.lang = current;
  }, [current]);

  return (
    <nav aria-label={CONTENT[current].nav.language} className="absolute right-4 top-4 z-20 sm:right-6 sm:top-6">
      <div className="flex items-center gap-1 rounded-full border bg-card p-1 text-sm">
        <Languages className="mx-2 size-4 text-muted-foreground" aria-hidden />
        {options.map(({ locale, href, name }) => (
          <a
            key={locale}
            href={href}
            hrefLang={locale}
            onClick={() => {
              document.cookie = `lang=${locale}; path=/; max-age=31536000; samesite=lax`;
            }}
            lang={locale}
            aria-current={locale === current ? "page" : undefined}
            className={
              locale === current
                ? "rounded-full bg-primary px-3 py-1.5 font-medium text-primary-foreground"
                : "rounded-full px-3 py-1.5 text-muted-foreground transition-colors hover:text-foreground"
            }
          >
            {name}
          </a>
        ))}
      </div>
    </nav>
  );
}
