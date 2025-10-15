import WeatherSearch from '@/components/WeatherSearch/WeatherSearch';
import styles from './page.module.scss';
import WeatherList from '@/components/WeatherList/WeatherList';

export default function Home() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.header__title}>Weather</h1>
        <WeatherSearch />
      </header>
      <main className={styles.main}>
        <WeatherList />
      </main>
    </div>
  );
}
