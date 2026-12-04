import { Ship } from 'lucide-react';
import styles from './Footer.module.css';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.brand}>
          <Ship size={18} aria-hidden />
          Logistics International
        </p>
        <p className={styles.meta}>© {year} Logistics & International Trade</p>
      </div>
    </footer>
  );
}
