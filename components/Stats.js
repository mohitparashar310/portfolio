import { stats } from "../app/content";

// The four results that best show the work, each next to what it means.
export default function Stats() {
  return (
    <section aria-label="Results" className="border-y border-line bg-surface/70 backdrop-blur">
      <dl className="mx-auto grid max-w-6xl grid-cols-1 divide-line px-5 sm:grid-cols-2 sm:divide-x lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.value} className="border-b border-line py-6 sm:px-6 sm:first:pl-0 lg:border-b-0">
            <dt className="font-display text-3xl font-bold tracking-tight text-ink">{s.value}</dt>
            <dd className="mt-1 text-[15px] leading-snug text-muted">{s.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
