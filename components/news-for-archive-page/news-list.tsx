import Link from "next/link";
import classes from "./news-list.module.css";
import Image from "next/image";

interface NewsItem {
  id: string;
  slug: string;
  title: string;
  image: string;
  date: string;
  description: string;
  content: string;
}

interface NewsListProps {
  news: NewsItem[];
}

function getRandomGradient(seed: string | number): string {
  const gradients = [
    "linear-gradient(135deg, #e8e8e8 0%, #d0d0d0 100%)",
    "linear-gradient(135deg, #f5f5f5 0%, #d9d9d9 100%)",
    "linear-gradient(135deg, #efefef 0%, #c0c0c0 100%)",
    "linear-gradient(135deg, #dcdcdc 0%, #a9a9a9 100%)",
    "linear-gradient(135deg, #f0f0f0 0%, #b3b3b3 100%)",
    "linear-gradient(135deg, #e0e0e0 0%, #bebebe 100%)",
    "linear-gradient(135deg, #fafafa 0%, #cccccc 100%)",
    "linear-gradient(135deg, #f8f8f8 0%, #d6d6d6 100%)",
    "linear-gradient(135deg, #ededed 0%, #b8b8b8 100%)",
    "linear-gradient(135deg, #e3e3e3 0%, #a0a0a0 100%)",
  ];

  const seedString = String(seed);
  const index =
    seedString.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0) %
    gradients.length;
  return gradients[index];
}

export default function NewsList(props: NewsListProps) {
  return (
    <ul className={classes.list}>
      {props.news.map((newsItem) => (
        <Link key={newsItem.id} href={`/news/${newsItem.slug}`}>
          <li className={classes.item}>
            <div
              className={classes.image}
              style={{ background: getRandomGradient(newsItem.id) }}
            >
              <Image
                src={newsItem.image}
                alt={newsItem.title}
                width={200}
                height={300}
              />
            </div>
            <div className={classes.content}>
              <h2 className={classes.header}>{newsItem.title}</h2>
              <time className={classes.date}>{newsItem.date}</time>
              <p className={classes.description}>{newsItem.description}</p>
            </div>
          </li>
        </Link>
      ))}
    </ul>
  );
}
