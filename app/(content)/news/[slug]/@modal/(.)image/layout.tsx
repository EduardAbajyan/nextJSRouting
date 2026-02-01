import { Suspense } from "react";
import Loader from "./loading";
import classes from "./page.module.css";

export default function NewsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<Loader />}>
      <div className={classes.imageDiv}>{children}</div>
    </Suspense>
  );
}
