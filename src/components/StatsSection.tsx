import styles from "./StatsSection.module.css";

const stats = [
  { number: "110+", label: "Active Brothers", accent: false },
  { number: "#1", label: "Campus GPA", accent: true },
  { number: "1913", label: "Year Founded", accent: false },
  { number: "50K+", label: "Service Hours", accent: true },
  { number: "15", label: "Campus Leaders", accent: false },
  { number: "$25K", label: "Raised Annually", accent: true },
  { number: "98%", label: "Job Placement", accent: false },
  { number: "3", label: "National Awards", accent: true },
];

export default function StatsSection() {
  return (
    <section className={styles.section}>
      <div className={styles.backgroundPattern} />
      <div className={styles.header}>
        <span className={styles.headerText}>Cal Alpha Sig</span>
        <span className={styles.headerAccent}>BY THE NUMBERS</span>
      </div>
      <div className={styles.grid}>
        {stats.map((stat, index) => (
          <div
            key={stat.label}
            className={`${styles.stat} ${stat.accent ? styles.statAccent : ""}`}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <span className={styles.number}>{stat.number}</span>
            <span className={styles.label}>{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
