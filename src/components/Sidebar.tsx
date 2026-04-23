import Link from "next/link";

interface SidebarProps {
  latestNews: { id: number; title: string; date: string }[];
  mostRead: { id: number; title: string; views: string }[];
}

export default function Sidebar({ latestNews, mostRead }: SidebarProps) {
  return (
    <aside className="space-y-8" aria-label="Bočna traka">
      {/* Latest news */}
      <div className="rounded-xl bg-white p-6 shadow-sm">
        <h2 className="mb-5 text-xl font-bold text-text border-b-2 border-primary pb-3">
          Najnovije
        </h2>
        <ul className="space-y-4">
          {latestNews.map((item, index) => (
            <li key={item.id}>
              <Link
                href={`/vijest/${item.id}`}
                className="group flex gap-3 items-start hover:bg-bg-gray rounded-lg p-2 -mx-2 transition"
              >
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                  {index + 1}
                </span>
                <div className="min-w-0">
                  <p className="text-base font-medium leading-snug text-text group-hover:text-primary transition-colors line-clamp-2">
                    {item.title}
                  </p>
                  <time className="text-sm text-text-secondary/70">
                    {item.date}
                  </time>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Most read */}
      <div className="rounded-xl bg-white p-6 shadow-sm">
        <h2 className="mb-5 text-xl font-bold text-text border-b-2 border-accent pb-3">
          Najčitanije
        </h2>
        <ul className="space-y-4">
          {mostRead.map((item, index) => (
            <li key={item.id}>
              <Link
                href={`/vijest/${item.id}`}
                className="group flex gap-3 items-start hover:bg-bg-gray rounded-lg p-2 -mx-2 transition"
              >
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent/10 text-sm font-bold text-accent">
                  {index + 1}
                </span>
                <div className="min-w-0">
                  <p className="text-base font-medium leading-snug text-text group-hover:text-accent transition-colors line-clamp-2">
                    {item.title}
                  </p>
                  <span className="text-sm text-text-secondary/70">
                    {item.views} pregleda
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
