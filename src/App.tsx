import styles from './App.module.css';

function getTheme(): string {
  const params = new URLSearchParams(window.location.search);
  return params.get('theme') === 'light' ? 'light' : 'dark';
}

document.documentElement.setAttribute('data-theme', getTheme());

function App() {
  return (
    <main className={styles.page}>
      <div className={styles.dots} />
      <div className={styles.glowRight} />
      <div className={styles.glowLeft} />

      <section className={styles.panel}></section>
    </main>
  );
}

export default App;
