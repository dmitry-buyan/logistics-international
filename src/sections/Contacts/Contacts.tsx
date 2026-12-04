import styles from './Contacts.module.css';

export function Contacts() {
  return (
    <section
      className={styles.section}
      id="contacts"
      aria-labelledby="contacts-title"
    >
      <h2 id="contacts-title">Контакты</h2>
    </section>
  );
}
