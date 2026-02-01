import Link from "next/link";
import { getAvailableNewsYears } from "@/lib/news";

export default async function DefaultArchivePage() {
  const years = await getAvailableNewsYears();

  return (
    <header id="archive-header">
      <nav>
        <ul>
          {years.map((year: string) => (
            <li key={year}>
              <Link href={`/archive/${year}#archive-header`}>
                <button>{year}</button>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
