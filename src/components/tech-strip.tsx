/** Moving strip of technologies. It repeats the skills list, so screen readers skip it. */
export function TechStrip({ items }: { items: string[] }) {
  return (
    <div className="tech-strip -mx-6 overflow-hidden border-y py-4" aria-hidden>
      <div className="tech-strip-track flex w-max">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0">
            {items.map((item) => (
              <li key={item} className="flex items-center whitespace-nowrap text-lg font-medium text-muted-foreground">
                <span className="px-6">{item}</span>
                <span className="size-1.5 rotate-45 bg-brand" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
