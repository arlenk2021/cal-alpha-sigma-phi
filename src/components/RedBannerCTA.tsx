import Link from "next/link";
import styles from "./RedBannerCTA.module.css";

export default function RedBannerCTA() {
  return (
    <section className={styles.section} aria-labelledby="rush-cta-heading">
      <div className={styles.container}>
        <div className={styles.content}>
          <span className={styles.badge}>Spring Rush 2026</span>
          <h2 id="rush-cta-heading" className={styles.headline}>
            Rush Starts February 9th
          </h2>
          <p className={styles.subtext}>
            Open to all UC Berkeley students. No experience with Greek life necessary—most 
            of us didn&apos;t have any either. Just show up ready to meet people.
          </p>
        </div>
        <div className={styles.action}>
          <Link href="/rush" className={styles.btn}>
            Sign Up for Rush
          </Link>
          <span className={styles.note}>
            Free to attend · No commitment required
          </span>
        </div>
      </div>
    </section>
  );
}
