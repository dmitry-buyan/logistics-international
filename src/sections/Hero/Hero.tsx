import { ArrowRight } from 'lucide-react';
import buttonStyles from '../../components/Button/Button.module.css';
import heroImage from '../../assets/hero/ship-port.jpg';
import styles from './Hero.module.css';

export function Hero() {
  const primaryCtaClassName = [
    buttonStyles.button,
    buttonStyles.primary,
    styles.cta,
    styles.ctaPrimary,
  ]
    .filter(Boolean)
    .join(' ');

  const secondaryCtaClassName = [
    buttonStyles.button,
    styles.cta,
    styles.ctaSecondary,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <section className={styles.section} id="hero" aria-labelledby="hero-title">
      <div className={styles.media} aria-hidden="true">
        <img
          className={styles.image}
          src={heroImage}
          alt=""
          width={2400}
          height={1603}
          decoding="async"
          fetchPriority="high"
        />
        <div className={styles.mapOverlay} />
        <div className={styles.gradient} />
      </div>

      <div className={styles.inner}>
        <div className={styles.content}>
          <h1 id="hero-title" className={styles.title}>
            Соединяем бизнес с&nbsp;миром.
          </h1>
          <p className={styles.lead}>
            Логистика и&nbsp;ВЭД под единым управлением.
          </p>
          <p className={styles.description}>
            Организуем международные перевозки, сопровождаем внешнеторговые
            сделки и&nbsp;обеспечиваем документальную поддержку бизнеса.
          </p>
          <div className={styles.actions}>
            <a className={primaryCtaClassName} href="#contacts">
              Обсудить вашу задачу
              <ArrowRight size={18} strokeWidth={2} aria-hidden />
            </a>
            <a className={secondaryCtaClassName} href="#services">
              Наши услуги
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}