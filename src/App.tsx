import styles from './App.module.css';
import Header from './components/Header/Header';

function getTheme(): string {
  const params = new URLSearchParams(window.location.search);
  return params.get('theme') === 'light' ? 'light' : 'dark';
}

document.documentElement.setAttribute('data-theme', getTheme());

function App() {
  return (
    <main className={styles.page}>
      <div className={styles.glowRight} />
      <div className={styles.glowLeft} />

      <div className={styles.panelWrapper}>
        <div className={styles.dots} />

        <section className={styles.panel}>
          <Header />
        </section>
      </div>
    </main>
  );
}

export default App;
