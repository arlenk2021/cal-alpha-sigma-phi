"use client";

import { Instagram, ArrowUpRight } from "lucide-react";
import styles from "./InstagramSection.module.css";

const instagramPosts = [
  { id: 1, color: "#003262" },
  { id: 2, color: "#8B2332" },
  { id: 3, color: "#C99A2E" },
  { id: 4, color: "#001E3D" },
];

export default function InstagramSection() {
  return (
    <section className={styles.section} aria-labelledby="instagram-title">
      <div className={styles.header}>
        <Instagram size={20} className={styles.headerIcon} />
        <h2 id="instagram-title" className={styles.title}>@calalphasig</h2>
      </div>
      <div className={styles.grid}>
        {instagramPosts.map((post) => (
          <a
            key={post.id}
            href="https://www.instagram.com/calalphasig"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.post}
            style={{ background: post.color }}
            aria-label="View on Instagram"
          >
            <div className={styles.postOverlay}>
              <Instagram size={24} />
            </div>
            <span className={styles.greek}>ΑΣΦ</span>
          </a>
        ))}
      </div>
      <a
        href="https://www.instagram.com/calalphasig"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.followLink}
      >
        Follow us on Instagram
        <ArrowUpRight size={16} />
      </a>
    </section>
  );
}
