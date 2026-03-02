import Link from "next/link";
import styles from "./VendorBanner.module.css";

export default function VendorBanner() {
  return (
    <section className={styles.section}>
      <div className={styles.content}>
        <span className={styles.text}>
          Looking for licensed Alpha Sigma Phi merchandise?
        </span>
        <Link
          href="https://findgreek.com/alphasigmaphi"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.link}
        >
          Visit FindGreek.com →
        </Link>
      </div>
    </section>
  );
}
