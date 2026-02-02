"use client";

import { Instagram, ArrowRight } from "lucide-react";
import styles from "./InstagramSection.module.css";

const instagramPosts = [
  { id: 1, placeholder: "#E31837" },
  { id: 2, placeholder: "#1A2B4A" },
  { id: 3, placeholder: "#C4A23D" },
  { id: 4, placeholder: "#333" },
];

export default function InstagramSection() {
  return (
    <section className={styles.section}>
      <div className={styles.grid}>
        {instagramPosts.map((post) => (
          <a
            key={post.id}
            href="https://www.instagram.com/alphasigs"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.post}
            style={{ background: post.placeholder }}
          >
            <div className={styles.overlay}>
              <Instagram size={32} />
            </div>
            <div className={styles.postContent}>
              <span className={styles.greek}>ΑΣΦ</span>
            </div>
          </a>
        ))}
      </div>
      <a
        href="https://www.instagram.com/alphasigs"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.followBtn}
      >
        Follow us on Instagram
        <ArrowRight size={16} />
      </a>
    </section>
  );
}

