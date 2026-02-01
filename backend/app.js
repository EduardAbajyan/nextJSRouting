import express from "express";
import sqlite from "better-sqlite3";
import cors from "cors";

const DUMMY_NEWS = [
  {
    id: "1",
    slug: "first-news-item",
    title: "First News Item",
    image: "https://picsum.photos/200/300?greyscale&random=1",
    date: "2024-06-01",
    description: "This is the description for the first news item.",
    content:
      "This is the full text for the first news item. It contains more detailed information about the news.",
  },
  {
    id: "2",
    slug: "second-news-item",
    title: "Second News Item",
    image: "https://picsum.photos/200/300?greyscale&random=2",
    date: "2024-06-02",
    description: "This is the description for the second news item.",
    content:
      "This is the full text for the second news item. It contains more detailed information about the news.",
  },
  {
    id: "3",
    slug: "third-news-item",
    title: "Third News Item",
    image: "https://picsum.photos/200/300?greyscale&random=3",
    date: "2024-06-03",
    description: "This is the description for the third news item.",
    content:
      "This is the full text for the third news item. It contains more detailed information about the news.",
  },
  {
    id: "4",
    slug: "fourth-news-item",
    title: "Fourth News Item",
    image: "https://picsum.photos/200/300?greyscale&random=4",
    date: "2024-06-04",
    description: "This is the description for the fourth news item.",
    content:
      "This is the full text for the fourth news item. It contains more detailed information about the news.",
  },
  {
    id: "5",
    slug: "will-ai-replace-humans",
    title: "Will AI Replace Humans?",
    image: "https://picsum.photos/200/300?greyscale&random=5",
    date: "2021-07-01",
    description:
      "An in-depth analysis of the impact of AI on human jobs and society.",
    content:
      "Since late 2022 AI is on the rise and therefore many people worry whether AI will replace humans. The answer is not that simple. AI is a tool that can be used to automate tasks, but it can also be used to augment human capabilities. The future is not set in stone, but it is clear that AI will play a big role in the future. The question is how we will use it.",
  },
  {
    id: "6",
    slug: "beaver-plague",
    title: "A Plague of Beavers",
    image: "https://picsum.photos/200/300?greyscale&random=6",
    date: "2022-05-01",
    description:
      "An overview of the increasing beaver population and its environmental impact.",
    content:
      "Beavers are taking over the world. They are building dams everywhere and flooding entire cities. What can we do to stop them?",
  },
  {
    id: "7",
    slug: "couple-cooking",
    title: "Spend more time together!",
    image: "https://picsum.photos/200/300?greyscale&random=7",
    date: "2024-03-01",
    description:
      "Tips and ideas for spending quality time cooking with your partner.",
    content:
      "Cooking together is a great way to spend more time with your partner. It is fun and you get to eat something delicious afterwards. What are you waiting for? Get cooking!",
  },
  {
    id: "8",
    slug: "hiking",
    title: "Hiking is the best!",
    image: "https://picsum.photos/200/300?greyscale&random=8",
    date: "2024-01-01",
    description: "Explore the benefits of hiking and how to get started.",
    content:
      "Hiking is a great way to get some exercise and enjoy the great outdoors. It is also a great way to clear your mind and reduce stress. So what are you waiting for? Get out there and start hiking!",
  },
  {
    id: "9",
    slug: "landscape",
    title: "The beauty of landscape",
    image: "https://picsum.photos/200/300?greyscale&random=9",
    date: "2022-07-01",
    description:
      "Discover the art of landscape photography and how to capture stunning images.",
    content:
      "Landscape photography is a great way to capture the beauty of nature. It is also a great way to get outside and enjoy the great outdoors. So what are you waiting for? Get out there and start taking some pictures!",
  },
];

const db = sqlite("data.db");

function initDb() {
  db.prepare("DROP TABLE IF EXISTS news; ").run();
  db.prepare(
    "CREATE TABLE IF NOT EXISTS news (" +
      "id INTEGER PRIMARY KEY, " +
      "slug TEXT UNIQUE, " +
      "title TEXT, " +
      "description TEXT, " + 
      "content TEXT, " +
      "date TEXT, " +
      "image TEXT)",
  ).run();

  const { count } = db.prepare("SELECT COUNT(*) as count FROM news").get();

  if (count === 0) {
    const insert = db.prepare(
      "INSERT INTO news (slug, title, description, content, date, image) VALUES (?, ?, ?, ?, ?, ?)",
    );

    DUMMY_NEWS.forEach((news) => {
      insert.run(news.slug, news.title, news.description, news.content, news.date, news.image);
    });
  }
}

const app = express();

app.use(cors());

app.get("/news", async (req, res) => {
  await new Promise((resolve) => setTimeout(resolve, 3000));
  const news = db.prepare("SELECT * FROM news").all();
  res.json(news);
});

app.get("/news/:slug", async (req, res) => {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  const slug = req.params.slug;
  const newsItem = db
    .prepare("SELECT * FROM news WHERE slug = ?")
    .get(slug);
  if (newsItem) {
    res.json(newsItem);
  } else {
    res.status(404).json({ message: "News item not found" });
  }
});

initDb();

app.listen(8080);
