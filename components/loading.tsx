import classes from "./loader.module.css";

export default function Loader() {
	return (
		<div className={classes.wrapper} role="status" aria-live="polite">
			<div className={classes.ring} />
			<span className={classes.text}>Loading news…</span>
		</div>
	);
}
