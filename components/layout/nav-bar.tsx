"use client";
import { Children, isValidElement } from "react";
import classes from "./nav-bar.module.css";
import { getPathname } from "@/lib/useClientHelpers";

export default function NavBar({ children }: { children: React.ReactNode }) {
  const pathname = getPathname();
  return (
    <nav className={classes.navBar}>
      {Children.map(children, (child) => {
        if (!isValidElement(child)) return null;

        const childProps = child.props as { href?: string };
        let isActive = false;
        if (childProps.href !== "/") {
            isActive = pathname.startsWith(childProps.href ?? "");
        }else {
          isActive = pathname === childProps.href;
        }
        const itemClassName = `${classes.item} ${isActive ? classes.active : ""}`;

        return <span className={itemClassName}>{child}</span>;
      })}
    </nav>
  );
}