import NewsList from "@/components/news-for-archive-page/news-list";
import { getLatestNews, NewsItem } from "@/lib/news";

export default async function LatestArchivePage() {
  const latestNews = (await getLatestNews()).map((news: NewsItem) => {
    return { ...news, description: news.description.slice(0, 40) + "..." };
  });

  return (
    <>
      <h2
        style={{
          textAlign: "center",
          fontSize: "2rem",
          marginBottom: "1rem",
        }}
      >
        Latest Archive Page
      </h2>
      <NewsList news={latestNews} />
    </>
  );
}
