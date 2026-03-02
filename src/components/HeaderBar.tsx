import styles from "./HeaderBar.module.css";

export default function HeaderBar() {
  return (
    <header className={styles.header}>
      <div className={styles.content}>
        <div className={styles.badge}>
          <span className={styles.badgeCal}>Cal</span>
          <span className={styles.badgeGreek}>ΑΣΦ</span>
        </div>
        <div className={styles.title}>
          <h1 className={styles.name}>Alpha Sigma Phi</h1>
          <span className={styles.chapter}>Eta Chapter · UC Berkeley · Est. 1913</span>
        </div>
        <div className={styles.accent}>
          <span className={styles.accentLine} />
        </div>
      </div>
    </header>
  );
}
