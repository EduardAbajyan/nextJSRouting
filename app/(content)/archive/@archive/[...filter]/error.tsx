"use client";
import Link from "next/link";

export default function ErrorPage({error}: {error: Error}) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        fontSize: "2rem",
      }}
    >
      <h1>{error.message}</h1>
      <Link href="/archive#archive-header" className="inline-block">
        <button
          className="px-4 py-2 bg-gray-400 hover:bg-gray-500 text-white rounded"
          style={{ marginTop: "1rem" }}
        >
          Back to Archive
        </button>
      </Link>
    </div>
  );
}
