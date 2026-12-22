import { FileCheck, Layers, Network, Route, type LucideIcon } from 'lucide-react';
import styles from './Advantages.module.css';

type Advantage = {
  id: string;
  index: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

const ADVANTAGES: readonly Advantage[] = [
  {
    id: 'complex',
    index: '01',
    title: 'Комплексный подход',
    description:
      'Объединяем организацию грузоперевозок и сопровождение внешнеторговых операций в рамках единого взаимодействия.',
    icon: Layers,
  },
  {
    id: 'multimodal',
    index: '02',
    title: 'Мультимодальная логистика',
    description:
      'Организуем перевозки с использованием железнодорожного, морского и автомобильного транспорта.',
    icon: Route,
  },
  {
    id: 'coordination',
    index: '03',
    title: 'Координация перевозок',
    description:
      'Координируем взаимодействие привлечённых перевозчиков и участников логистической цепочки.',
    icon: Network,
  },
  {
    id: 'ved',
    index: '04',
    title: 'Экспертиза ВЭД',
    description:
      'Помогаем решать документальные, организационные и консультационные задачи, связанные с внешнеторговыми сделками.',
    icon: FileCheck,
  },
];

export function Advantages() {
  return (
    <section
      className={styles.advantages}
      id="advantages"
      aria-labelledby="advantages-title"
    >
      <div className={styles.advantages__inner}>
        <header className={styles.advantages__header}>
          <span className={styles.advantages__accent} aria-hidden="true" />
          <h2 id="advantages-title" className={styles.advantages__title}>
            Почему выбирают нас
          </h2>
          <p className={styles.advantages__lead}>
            Объединяем логистическую экспертизу и сопровождение ВЭД, чтобы решать
            комплексные задачи бизнеса.
          </p>
        </header>

        <ul className={styles.advantages__list}>
          {ADVANTAGES.map((advantage) => {
            const Icon = advantage.icon;

            return (
              <li key={advantage.id} className={styles.advantages__item}>
                <article
                  className={styles.advantagesCard}
                  aria-labelledby={`${advantage.id}-title`}
                >
                  <span className={styles.advantagesCard__iconWrap} aria-hidden="true">
                    <Icon
                      className={styles.advantagesCard__icon}
                      size={28}
                      strokeWidth={1.6}
                      aria-hidden
                    />
                  </span>
                  <div className={styles.advantagesCard__body}>
                    <p className={styles.advantagesCard__index} aria-hidden="true">
                      {advantage.index}
                    </p>
                    <h3
                      id={`${advantage.id}-title`}
                      className={styles.advantagesCard__title}
                    >
                      {advantage.title}
                    </h3>
                    <p className={styles.advantagesCard__text}>
                      {advantage.description}
                    </p>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
