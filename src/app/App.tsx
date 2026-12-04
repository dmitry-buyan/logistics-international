import { Footer } from '../components/Footer/Footer';
import { Header } from '../components/Header/Header';
import styles from './App.module.css';

export function App() {
  return (
    <div className={styles.page} id="top">
      <Header />
      <main className={styles.main}>
        <div className={styles.placeholder}>
          <h1>Logistics & International Trade</h1>
          <p>
            Каркас проекта готов. Секции главной страницы будут подключены на
            следующем этапе.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
