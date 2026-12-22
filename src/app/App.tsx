import { Footer } from '../components/Footer/Footer';
import { Header } from '../components/Header/Header';
import { Advantages } from '../sections/Advantages/Advantages';
import { Hero } from '../sections/Hero/Hero';
import { Services } from '../sections/Services/Services';
import styles from './App.module.css';

export function App() {
  return (
    <div className={styles.page} id="top">
      <Header />
      <main className={styles.main}>
        <Hero />
        <Advantages />
        <Services />
      </main>
      <Footer />
    </div>
  );
}
