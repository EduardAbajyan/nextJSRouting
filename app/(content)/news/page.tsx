import classes from "./page.module.css";
import NewsList from "@/components/news-for-news-page/news-list";
import { NewsItem } from "@/lib/news";
import NewsError from "@/components/news-for-news-page/error";
import { getAllNews } from "@/lib/news";
import { Suspense } from "react";
import Loader from "./loading";

export default async function NewsPage() {

  return (
      <GetAllNews />
  );
}

async function GetAllNews() {
  let news: NewsItem[] = [];
  try {
    news = await getAllNews();
  } catch (error) {
    return <NewsError message="Failed to load news." />;
  }
  return (
    <section className={classes.news}>
      <h1 className={classes.header}>News Page</h1>
      <NewsList news={news} />
    </section>
  );
}
