import classes from "./loader.module.css";
import ModalBackdrop from "@/components/news-for-news-page/modal-backdrop";

export default function Loader() {
  return (
    <ModalBackdrop>
      <div className={classes.wrapper} role="status" aria-live="polite">
        <div className={classes.ring} />
        <span className={classes.text}>Loading news…</span>
      </div>
    </ModalBackdrop>
  );
}
