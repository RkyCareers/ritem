interface Stat {
  value: string;
  label: string;
}

interface StatsBarProps {
  stats: Stat[];
}

export default function StatsBar({ stats }: StatsBarProps) {
  const gridCols =
    stats.length === 3
      ? "lg:grid-cols-3"
      : stats.length === 5
        ? "lg:grid-cols-5"
        : "lg:grid-cols-4";

  return (
    <section className="border-y border-gray-200 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`grid grid-cols-2 ${gridCols} divide-x divide-gray-200`}
        >
          {stats.map((s) => (
            <div key={s.label} className="py-8 px-6 text-center">
              <p className="text-2xl lg:text-3xl 2xl:text-4xl font-bold text-brand-600 mb-1">
                {s.value}
              </p>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
