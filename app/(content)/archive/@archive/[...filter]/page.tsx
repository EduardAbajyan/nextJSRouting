import NewsList from "@/components/news-for-archive-page/news-list";
import {
  getAvailableNewsMonths,
  getAvailableNewsYears,
  getNewsForYear,
  getNewsForYearAndMonth,
} from "@/lib/news";
import Link from "next/link";
import { NewsItem } from "@/lib/news";
import { Suspense } from "react";
import Loading from "./loading";

async function ArchiveLinks({
  year,
  month,
}: {
  year: string | undefined;
  month: string | undefined;
}) {
  if (year && !month) {
    const months = await getAvailableNewsMonths(year);
    return (
      <ul>
        {months.map((month: string) => {
          const monthLabel = new Intl.DateTimeFormat("en", {
            month: "long",
          }).format(new Date(2024, parseInt(month) - 1, 1));
          return (
            <li key={month}>
              <Link href={`/archive/${year}/${month}#archive-header`}>
                <button>{monthLabel}</button>
              </Link>
            </li>
          );
        })}
      </ul>
    );
  }

  const years = await getAvailableNewsYears();
  return (
    <ul>
      {years.map((year: string) => (
        <li key={year}>
          <Link href={`/archive/${year}#archive-header`}>
            <button>{year}</button>
          </Link>
        </li>
      ))}
    </ul>
  );
}

async function FilteredNews({
  year,
  month,
}: {
  year: string | undefined;
  month: string | undefined;
}) {
  if (!year && !month) {
    return <></>;
  }

  let newsItems: NewsItem[] = [];

  if (year && !month) {
    newsItems = (await getNewsForYear(year)).map((news: NewsItem) => {
      return { ...news, description: news.description.slice(0, 40) + "..." };
    });
  } else if (year && month) {
    newsItems = (await getNewsForYearAndMonth(year, month)).map(
      (news: NewsItem) => {
        return { ...news, description: news.description.slice(0, 40) + "..." };
      },
    );
  }

  return newsItems.length > 0 ? (
    <NewsList news={newsItems} />
  ) : (
    <div className="mt-6 rounded-lg border border-dashed border-gray-300 bg-gray-50 p-6 text-center shadow-sm">
      <p className="text-lg font-semibold text-gray-700">No articles found</p>
      <p className="mt-2 text-sm text-gray-500">
        Try a different year or month from the archive.
      </p>
    </div>
  );
}

async function ValidatedArchiveContent({
  newsYear,
  newsMonth,
}: {
  newsYear: string | undefined;
  newsMonth: string | undefined;
}) {
  // Move validation inside a component wrapped by Suspense
  if (
    (newsYear && !(await getAvailableNewsYears()).includes(newsYear)) ||
    (newsMonth && newsYear &&
      !(await getAvailableNewsMonths(newsYear)).includes(newsMonth))
  ) {
    throw new Error("Invalid year or month in archive URL");
  }

  return (
    <>
      <header id="archive-header">
        <nav>
          <Suspense fallback={<Loading />}>
            <ArchiveLinks year={newsYear} month={newsMonth} />
          </Suspense>
        </nav>
      </header>
      {newsYear || newsMonth ? (
        <>
          <h2>Archive for the Year: {newsYear}</h2>
          <span>
            <Link href="/archive" className="inline-block">
              <button
                className="px-4 py-2 bg-gray-400 hover:bg-gray-500 text-white rounded"
                style={{ marginTop: "1rem" }}
              >
                Back to Archive
              </button>
            </Link>
          </span>
        </>
      ) : null}
      <Suspense fallback={<Loading />}>
        <FilteredNews year={newsYear} month={newsMonth} />
      </Suspense>
    </>
  );
}

export default async function LatestArchivePage({
  params,
}: {
  params: Promise<{ filter: string }>;
}) {
  const newsYearMonth = (await params).filter;
  const newsYear = newsYearMonth?.[0];
  const newsMonth = newsYearMonth?.[1];

  return (
    <Suspense fallback={<Loading />}>
      <ValidatedArchiveContent newsYear={newsYear} newsMonth={newsMonth} />
    </Suspense>
  );
}
