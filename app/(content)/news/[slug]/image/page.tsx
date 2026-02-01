import { getNewsItem } from "@/lib/news";
import { notFound } from "next/navigation";
import classes from "./page.module.css";

export default async function InterceptedImagePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const newsItemSlug = (await params).slug;
  const newsItem = await getNewsItem(newsItemSlug);
  if (!newsItem) {
    return notFound();
  }
  return (
    <>
      <div className={classes.imageDiv}>
        <h1 className={classes.title}>{newsItem.title}</h1>
        <img src={newsItem.image} alt={newsItem.title}  className={classes.image} />
      </div>
    </>
  );
}
