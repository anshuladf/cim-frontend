import { Fragment, type ReactNode } from "react";
import Link from "next/link";
import styles from "./PageHeader.module.scss";

export interface Crumb {
  label: string;
  href?: string;
}

export interface PageHeaderProps {
  /** Trail ending with the current page (rendered as the current item). */
  breadcrumb?: readonly Crumb[];
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
}

export function PageHeader({ breadcrumb, title, description, actions }: PageHeaderProps) {
  return (
    <div className={styles.pageHeader}>
      <div className={styles.headings}>
        {breadcrumb && breadcrumb.length > 0 && (
          <nav aria-label="Breadcrumb">
            <ol className={styles.breadcrumb}>
              {breadcrumb.map((crumb, i) => {
                const last = i === breadcrumb.length - 1;
                return (
                  <Fragment key={crumb.label}>
                    {i > 0 && (
                      <li className={styles.separator} aria-hidden="true">
                        /
                      </li>
                    )}
                    <li className={styles.crumbItem}>
                      {last ? (
                        <span className={styles.current} aria-current="page">
                          {crumb.label}
                        </span>
                      ) : crumb.href ? (
                        <Link href={crumb.href}>{crumb.label}</Link>
                      ) : (
                        <span>{crumb.label}</span>
                      )}
                    </li>
                  </Fragment>
                );
              })}
            </ol>
          </nav>
        )}
        <h1 className={styles.title}>{title}</h1>
        {description && <p className={styles.description}>{description}</p>}
      </div>
      {actions && <div className={styles.actions}>{actions}</div>}
    </div>
  );
}
