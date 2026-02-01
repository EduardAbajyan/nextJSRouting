import { Suspense } from "react";
import Loader from "./loading";

export default function NewsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <Suspense fallback={<Loader />}>{children}</Suspense>;
}
