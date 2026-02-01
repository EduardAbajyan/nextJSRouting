import { getNewsItem } from "@/lib/news";
import { notFound } from "next/navigation";
import classes from "./page.module.css";
import Link from "next/link";

async function NewsItemContent({ slug }: { slug: string }) {
  const newsItem = await getNewsItem(slug);
  if (!newsItem) {
    notFound();
  }

  return (
    <div id="news-item" className={classes.container}>
      <h1 className={classes.title}>{newsItem.title}</h1>
      <time className={classes.date}>{newsItem.date}</time>
      <p className={classes.description}>{newsItem.description}</p>
      <Link href={`/news/${newsItem.slug}/image`}>
        <img
          src={newsItem.image}
          alt={newsItem.title}
          className={classes.image}
        />
      </Link>
      <p className={classes.text}>{newsItem.content}</p>
    </div>
  );
}

export default async function NewsItemPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const slug = (await params).slug;
  return <NewsItemContent slug={slug} />;
}
