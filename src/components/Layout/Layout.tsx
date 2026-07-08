import type { ReactNode } from 'react';
import styles from './Layout.module.css';

interface LayoutProps {
  children: ReactNode;
}

function Layout({ children }: LayoutProps) {
  return (
    <main className={styles.page}>
      <div className={styles.glowRight} />
      <div className={styles.glowLeft} />

      <div className={styles.panelWrapper}>
        <div className={styles.dots} />

        <section className={styles.panel}>{children}</section>
      </div>
    </main>
  );
}

export default Layout;
