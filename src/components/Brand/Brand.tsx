import type { MouseEventHandler } from 'react';
import styles from './Brand.module.css';

type BrandTone = 'onDark' | 'onLight';

type BrandProps = {
  href?: string;
  tone?: BrandTone;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

export function Brand({ href = '#top', tone = 'onLight', onClick }: BrandProps) {
  return (
    <a className={`${styles.brand} ${styles[tone]}`} href={href} onClick={onClick}>
      <span className={styles.mark} aria-hidden>
        <svg className={styles.markSvg} viewBox="0 0 40 40" fill="none">
          <circle
            className={styles.orbit}
            cx="22.5"
            cy="20"
            r="12.5"
            strokeWidth="2"
          />
          <circle
            className={styles.globe}
            cx="17.5"
            cy="20"
            r="11.5"
            strokeWidth="1.7"
          />
          <ellipse
            className={styles.globe}
            cx="17.5"
            cy="20"
            rx="5"
            ry="11.5"
            strokeWidth="1.5"
          />
          <path className={styles.globe} d="M7 20h21" strokeWidth="1.5" />
        </svg>
      </span>
      <span className={styles.text}>
        <span className={styles.name}>GLOBAL</span>
        <span className={styles.tagline}>Logistics & Trade</span>
      </span>
    </a>
  );
}
