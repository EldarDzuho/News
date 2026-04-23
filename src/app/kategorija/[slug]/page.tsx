import Link from "next/link";
import { notFound } from "next/navigation";
import {
  categories,
  slugToCategory,
  categorySlugs,
  categoryColors,
  getArticlesByCategory,
} from "@/data/mockData";
import NewsCard from "@/components/NewsCard";

export function generateStaticParams() {
  return categories.map((cat) => ({ slug: categorySlugs[cat] }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = slugToCategory[slug];
  if (!category) return { title: "Kategorija nije pronađena" };
  return {
    title: `${category} – Vijesti`,
    description: `Najnovije vijesti iz kategorije ${category}.`,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = slugToCategory[slug];

  if (!category) notFound();

  const articles = getArticlesByCategory(category);
  const bg = categoryColors[category] ?? "bg-gray-500";

  return (
    <section className="py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center gap-2 text-sm text-text-secondary">
            <li>
              <Link href="/" className="hover:text-primary transition">
                Početna
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-text" aria-current="page">
              {category}
            </li>
          </ol>
        </nav>

        {/* Category heading */}
        <div className="flex items-center gap-3 mb-8">
          <span
            className={`${bg} inline-block rounded px-3 py-1.5 text-sm font-semibold uppercase tracking-wide text-white`}
          >
            {category}
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-text">
            {category}
          </h1>
        </div>

        {articles.length === 0 ? (
          <p className="text-lg text-text-secondary">
            Trenutno nema vijesti u ovoj kategoriji.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </div>
        )}

        {/* Back link */}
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
    </section>
  );
}
