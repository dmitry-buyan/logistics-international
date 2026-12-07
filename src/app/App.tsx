import { Footer } from '../components/Footer/Footer';
import { Header } from '../components/Header/Header';
import { Hero } from '../sections/Hero/Hero';
import styles from './App.module.css';

export function App() {
  return (
    <div className={styles.page} id="top">
      <Header />
      <main className={styles.main}>
        <Hero />
      </main>
      <Footer />
    </div>
  );
}
