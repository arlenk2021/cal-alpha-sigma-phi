import Link from "next/link";
import styles from "./VendorBanner.module.css";

export default function VendorBanner() {
  return (
    <section className={styles.section}>
      <div className={styles.content}>
        <h4 className={styles.title}>FIND LICENSED VENDORS AT FINDGREEK.COM</h4>
        <Link
          href="https://findgreek.com/alphasigmaphi"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.button}
        >
          CLICK HERE
        </Link>
      </div>
    </section>
  );
}

