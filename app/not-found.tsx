import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-2xl font-bold">404 Not Found</h1>
      <p className="text-lg">ページが見つかりませんでした。</p>
      <div className={styles.dots}>
        <span className={`${styles.dot} ${styles.delay1}`}></span>
        <span className={`${styles.dot} ${styles.delay2}`}></span>
        <span className={`${styles.dot} ${styles.delay3}`}></span>
        <span className={`${styles.dot} ${styles.delay4}`}></span>
        <span className={`${styles.dot} ${styles.delay5}`}></span>
      </div>
    </main>
  );
}
