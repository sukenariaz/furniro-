import styles from './Loading.module.css';

/**
 * Full-viewport loading indicator, shown as the Suspense fallback
 * while lazy-loaded pages are being fetched.
 */
const Loading = () => {
  return (
    <div className={styles.wrapper} role="status" aria-live="polite">
      <span className={styles.spinner} />
      <span className="sr-only">Loading…</span>
    </div>
  );
};

export default Loading;
