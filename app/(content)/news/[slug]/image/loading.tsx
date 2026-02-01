import classes from "./loading.module.css";

export default function Loading() {
  return (
    <div className={classes.wrapper} role="status" aria-live="polite">
      <div className={classes.spinner} />
      <span className={classes.text}>Loading image…</span>
    </div>
  );
}