import styles from './Loading.module.css';

function Loading() {
  return (
    <div className={styles.container} role="status" aria-label="Carregando">
      <div className={styles.spinner} />
    </div>
  );
}

export default Loading;
