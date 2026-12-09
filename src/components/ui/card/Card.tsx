import type { ElementType, HTMLAttributes } from "react";
import clsx from "clsx";
import styles from "./Card.module.scss";

export interface CardProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
}

/** Bordered surface. Layout inside is up to the caller; tune shape via --card-radius / --card-padding. */
export function Card({ as: Tag = "div", className, ...rest }: CardProps) {
  return <Tag className={clsx(styles.card, className)} {...rest} />;
}
