
import { Suspense } from "react";
import Loading from "@/components/loading";

export default function ArchiveLayout({
  archive,
  latest,
}: {
  archive: React.ReactNode;
  latest: React.ReactNode;
}) {
  return (
      <div style={{ textAlign: "center" }}>
        <h1
          style={{
            fontSize: "3rem",
            marginBottom: "1rem",
          }}
        >
          Archive Section
        </h1>
        <nav>
          <ul
            style={{
              padding: "0 10% 10% 10%",
              listStyle: "none",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-around",
              gap: "1rem",
            }}
          >
            <li>
              <Suspense fallback={<Loading />}>
                {latest}
              </Suspense>
            </li>
            <hr />
            <li>
              <Suspense fallback={<Loading />}>
                {archive}
              </Suspense>
            </li>
          </ul>
        </nav>
      </div>
  );
}
