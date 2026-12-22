import { Check } from 'lucide-react';
import freightImage from '../../assets/services/freight-rail-containers.jpg';
import freightImageWebp from '../../assets/services/freight-rail-containers.webp';
import vedImage from '../../assets/services/ved-contract.jpg';
import vedImageWebp from '../../assets/services/ved-contract.webp';
import styles from './Services.module.css';

type ServiceDirection = {
  id: 'freight' | 'ved';
  title: string;
  description: string;
  image: string;
  imageWebp: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  imageClassName: string;
  items: readonly string[];
};

const DIRECTIONS: readonly ServiceDirection[] = [
  {
    id: 'freight',
    title: 'Грузоперевозки',
    description:
      'Организуем перевозку грузов железнодорожным и морским транспортом, включая международные контейнерные перевозки. Координируем логистические процессы и взаимодействие с привлечёнными перевозчиками.',
    image: freightImage,
    imageWebp: freightImageWebp,
    imageAlt:
      'Грузовой поезд с контейнерами на железнодорожных путях',
    imageWidth: 1600,
    imageHeight: 1071,
    imageClassName: styles.servicesCard__imageFreight,
    items: [
      'Железнодорожные грузоперевозки.',
      'Морские контейнерные перевозки.',
      'Организация мультимодальных перевозок.',
      'Координация привлечённых перевозчиков.',
      'Документальное сопровождение перевозок.',
    ],
  },
  {
    id: 'ved',
    title: 'Услуги ВЭД',
    description:
      'Сопровождаем внешнеторговые сделки и помогаем бизнесу решать организационные, документальные и таможенные вопросы.',
    image: vedImage,
    imageWebp: vedImageWebp,
    imageAlt: 'Подписание внешнеторгового контракта',
    imageWidth: 1600,
    imageHeight: 1068,
    imageClassName: styles.servicesCard__imageVed,
    items: [
      'Документальное сопровождение.',
      'Сопровождение внешнеторговых сделок.',
      'Таможенное сопровождение.',
      'Подготовка контрактов и спецификаций.',
      'Валютный контроль.',
      'Консультации по ВЭД.',
    ],
  },
];

export function Services() {
  return (
    <section
      className={styles.services}
      id="services"
      aria-labelledby="services-title"
    >
      <div className={styles.services__inner}>
        <header className={styles.services__header}>
          <span className={styles.services__accent} aria-hidden="true" />
          <h2 id="services-title" className={styles.services__title}>
            Наши направления
          </h2>
          <p className={styles.services__lead}>
            Комплексные решения в области международной логистики
            и&nbsp;внешнеэкономической деятельности
          </p>
        </header>

        <div className={styles.services__grid}>
          {DIRECTIONS.map((direction) => (
            <article
              key={direction.id}
              id={direction.id}
              className={styles.servicesCard}
              aria-labelledby={`${direction.id}-title`}
            >
              <div className={styles.servicesCard__media}>
                <picture>
                  <source srcSet={direction.imageWebp} type="image/webp" />
                  <img
                    className={`${styles.servicesCard__image} ${direction.imageClassName}`}
                    src={direction.image}
                    alt={direction.imageAlt}
                    width={direction.imageWidth}
                    height={direction.imageHeight}
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              </div>

              <div className={styles.servicesCard__body}>
                <h3
                  id={`${direction.id}-title`}
                  className={styles.servicesCard__title}
                >
                  {direction.title}
                </h3>
                <p className={styles.servicesCard__text}>{direction.description}</p>
                <ul className={styles.servicesCard__list}>
                  {direction.items.map((item) => (
                    <li key={item} className={styles.servicesCard__item}>
                      <Check
                        className={styles.servicesCard__icon}
                        size={18}
                        strokeWidth={2.25}
                        aria-hidden
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
