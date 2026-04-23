import Image from "next/image";
import Link from "next/link";
import { categoryColors, categorySlugs, type Article } from "@/data/mockData";

interface NewsCardProps {
  article: Article;
}

export default function NewsCard({ article }: NewsCardProps) {
  const bg = categoryColors[article.category] ?? "bg-gray-500";
  const categorySlug = categorySlugs[article.category] ?? "";

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl bg-white shadow-sm hover:shadow-md transition-shadow h-full">
      <Link
        href={`/vijest/${article.id}`}
        className="absolute inset-0 z-10"
        aria-label={article.title}
      />
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <Image
          src={article.image}
          alt={article.title}
          fill
          className="object-cover transition-transform group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>
      <div className="flex flex-col gap-2.5 p-5">
        <Link
          href={`/kategorija/${categorySlug}`}
          className={`${bg} relative z-20 self-start rounded px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-white hover:opacity-80 transition`}
        >
          {article.category}
        </Link>
        <h3 className="text-lg font-bold leading-snug text-text group-hover:text-primary transition-colors line-clamp-2">
          {article.title}
        </h3>
        <p className="text-base leading-relaxed text-text-secondary line-clamp-3">
          {article.excerpt}
        </p>
        <time className="text-sm text-text-secondary/70">{article.date}</time>
      </div>
    </article>
  );
}
