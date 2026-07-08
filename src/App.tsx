import styles from './App.module.css';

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
