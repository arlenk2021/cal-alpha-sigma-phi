import Link from "next/link";
import styles from "./RedBannerCTA.module.css";

export default function RedBannerCTA() {
  return (
    <section className={styles.rushBanner}>
      <div className={styles.bannerBackground} />
      <div className={styles.bannerContent}>
        <div className={styles.rushInfo}>
          <span className={styles.rushLabel}>
            <CalendarIcon />
            SPRING 2026 RUSH
          </span>
          <h2 className={styles.rushHeadline}>
            YOUR JOURNEY STARTS HERE
          </h2>
          <p className={styles.rushSubtext}>
            Join California&apos;s premier brotherhood. Rush week begins February 9th.
          </p>
        </div>
        <div className={styles.rushActions}>
          <Link href="/rush" className={styles.rushButton}>
            SIGN UP FOR RUSH
          </Link>
          <span className={styles.spotsLeft}>
            <BoltIcon />
            LIMITED SPOTS AVAILABLE
          </span>
        </div>
      </div>
    </section>
  );
}

function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" className={styles.labelIcon} fill="currentColor">
      <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM9 10H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2zm-8 4H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2z"/>
    </svg>
  );
}

function BoltIcon() {
  return (
    <svg viewBox="0 0 24 24" className={styles.boltIcon} fill="currentColor">
      <path d="M11 21h-1l1-7H7.5c-.58 0-.57-.32-.38-.66.19-.34.05-.08.07-.12C8.48 10.94 10.42 7.54 13 3h1l-1 7h3.5c.49 0 .56.33.47.51l-.07.15C12.96 17.55 11 21 11 21z"/>
    </svg>
  );
}
