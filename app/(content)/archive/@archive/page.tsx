import Link from "next/link";
import { getAvailableNewsYears } from "@/lib/news";

export default async function ArchivePage() {
  const years = await getAvailableNewsYears();

  return (
    <header id="archive-header">
      <nav>
        <ul>
          {years.map((year: string) => (
            <li key={year}>
              <Link href={`/archive/${year}#archive-header`}>
                {year}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}