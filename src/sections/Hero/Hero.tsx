import styles from './Hero.module.css';

export function Hero() {
  return (
    <section className={styles.section} id="hero" aria-labelledby="hero-title">
      <h2 id="hero-title">Hero</h2>
    </section>
  );
}
