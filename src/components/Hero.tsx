import Image from "next/image";
import Link from "next/link";
import { categoryColors, categorySlugs, type Article } from "@/data/mockData";

function CategoryBadge({
  category,
  className,
}: {
  category: string;
  className?: string;
}) {
  const bg = categoryColors[category] ?? "bg-gray-500";
  const slug = categorySlugs[category] ?? "";
  return (
    <Link
      href={`/kategorija/${slug}`}
      className={`${bg} relative z-20 inline-block rounded px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-white hover:opacity-80 transition ${className ?? ""}`}
    >
      {category}
    </Link>
  );
}

function SecondaryCard({ article }: { article: Article }) {
  return (
    <article className="group relative flex gap-4 rounded-xl bg-white p-3 shadow-sm hover:shadow-md transition-shadow">
      <Link
        href={`/vijest/${article.id}`}
        className="absolute inset-0 z-10"
        aria-label={article.title}
      />
      <div className="relative h-24 w-32 shrink-0 overflow-hidden rounded-lg">
        <Image
          src={article.image}
          alt={article.title}
          fill
          className="object-cover transition-transform group-hover:scale-105"
          sizes="128px"
        />
      </div>
      <div className="flex flex-col justify-center gap-1.5 min-w-0">
        <CategoryBadge category={article.category} />
        <h3 className="text-base font-semibold leading-snug text-text line-clamp-2 group-hover:text-primary transition-colors">
          {article.title}
        </h3>
        <time className="text-sm text-text-secondary">{article.date}</time>
      </div>
    </article>
  );
}

interface HeroProps {
  featured: Article;
  secondary: Article[];
}

export default function Hero({ featured, secondary }: HeroProps) {
  return (
    <section aria-label="Istaknute vijesti" className="py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main featured */}
          <article className="lg:col-span-2 group relative overflow-hidden rounded-2xl shadow-md">
            <Link
              href={`/vijest/${featured.id}`}
              className="absolute inset-0 z-10"
              aria-label={featured.title}
            />
            <div className="relative aspect-[16/9] w-full">
              <Image
                src={featured.image}
                alt={featured.title}
                fill
                className="object-cover transition-transform group-hover:scale-[1.02]"
                sizes="(max-width: 1024px) 100vw, 66vw"
                priority
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
              <CategoryBadge category={featured.category} />
              <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight text-white">
                {featured.title}
              </h2>
              <p className="mt-3 text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl line-clamp-3">
                {featured.excerpt}
              </p>
              <time className="mt-3 inline-block text-sm text-white/70">
                {featured.date}
              </time>
            </div>
          </article>

          {/* Secondary featured */}
          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold text-text uppercase tracking-wide">
              Također pročitajte
            </h2>
            {secondary.map((article) => (
              <SecondaryCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
