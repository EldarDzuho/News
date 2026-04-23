import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  allArticles,
  getArticleById,
  getArticlesByCategory,
  categoryColors,
  categorySlugs,
} from "@/data/mockData";
import NewsCard from "@/components/NewsCard";

export function generateStaticParams() {
  return allArticles.map((article) => ({ id: String(article.id) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const article = getArticleById(Number(id));
  if (!article) return { title: "Vijest nije pronađena" };
  return {
    title: `${article.title} – Vijesti`,
    description: article.excerpt,
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const article = getArticleById(Number(id));

  if (!article) notFound();

  const bg = categoryColors[article.category] ?? "bg-gray-500";
  const categorySlug = categorySlugs[article.category] ?? "";
  const related = getArticlesByCategory(article.category).filter(
    (a) => a.id !== article.id
  );

  return (
    <article className="py-8">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center gap-2 text-sm text-text-secondary">
            <li>
              <Link href="/" className="hover:text-primary transition">
                Početna
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link
                href={`/kategorija/${categorySlug}`}
                className="hover:text-primary transition"
              >
                {article.category}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-text truncate max-w-xs" aria-current="page">
              {article.title}
            </li>
          </ol>
        </nav>

        {/* Category + date */}
        <div className="flex items-center gap-3 mb-4">
          <Link href={`/kategorija/${categorySlug}`}>
            <span
              className={`${bg} inline-block rounded px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white hover:opacity-80 transition`}
            >
              {article.category}
            </span>
          </Link>
          <time className="text-sm text-text-secondary">{article.date}</time>
        </div>

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-text mb-6">
          {article.title}
        </h1>

        {/* Excerpt */}
        <p className="text-lg sm:text-xl text-text-secondary leading-relaxed mb-8">
          {article.excerpt}
        </p>

        {/* Hero image */}
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl mb-8">
          <Image
            src={article.image}
            alt={article.title}
            fill
            className="object-cover"
            sizes="(max-width: 896px) 100vw, 896px"
            priority
          />
        </div>

        {/* Article body */}
        <div className="prose-custom space-y-5">
          {article.content.split("\n\n").map((paragraph, i) => (
            <p
              key={i}
              className="text-lg leading-relaxed text-text"
            >
              {paragraph}
            </p>
          ))}
        </div>

        {/* Share / back */}
        <div className="mt-10 pt-6 border-t border-border">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-primary font-medium hover:underline transition"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 19.5L8.25 12l7.5-7.5"
              />
            </svg>
            Nazad na početnu
          </Link>
        </div>
      </div>

      {/* Related articles */}
      {related.length > 0 && (
        <section className="mt-12 py-8 bg-bg-gray">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-6 text-2xl font-bold text-text">
              Povezane vijesti
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.slice(0, 3).map((a) => (
                <NewsCard key={a.id} article={a} />
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
