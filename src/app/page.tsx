import Hero from "@/components/Hero";
import NewsCard from "@/components/NewsCard";
import Sidebar from "@/components/Sidebar";
import {
  featuredArticle,
  secondaryFeatured,
  articles,
  latestNews,
  mostRead,
} from "@/data/mockData";

export default function Home() {
  return (
    <>
      {/* Hero section */}
      <Hero featured={featuredArticle} secondary={secondaryFeatured} />

      {/* Main content + sidebar */}
      <section className="py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* News grid */}
            <div className="lg:col-span-2">
              <h2 className="mb-6 text-2xl font-bold text-text">
                Najnovije vijesti
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {articles.map((article) => (
                  <NewsCard key={article.id} article={article} />
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <Sidebar latestNews={latestNews} mostRead={mostRead} />
          </div>
        </div>
      </section>
    </>
  );
}
