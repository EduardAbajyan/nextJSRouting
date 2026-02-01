"use client";

import classes from "./error.module.css";

type ErrorProps = {
	message: string;
	onRetry?: () => void;
};

export default function NewsError({ message, onRetry }: ErrorProps) {
	return (
		<section className={classes.error} role="alert">
			<div className={classes.card}>
				<div className={classes.icon} aria-hidden="true">
					<span className={classes.iconPulse} />
					<span className={classes.iconCore}>!</span>
				</div>
				<h2 className={classes.title}>Something went wrong</h2>
				<p className={classes.message}>{message}</p>
				{onRetry ? (
					<button className={classes.button} type="button" onClick={onRetry}>
						Try again
					</button>
				) : null}
			</div>
		</section>
	);
}
