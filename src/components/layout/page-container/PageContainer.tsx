import type { HTMLAttributes } from "react";
import clsx from "clsx";
import styles from "./PageContainer.module.scss";

export function PageContainer({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={clsx(styles.pageContainer, className)} {...rest} />;
}
