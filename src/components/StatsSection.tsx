import styles from "./StatsSection.module.css";

const stats = [
  { value: "111", label: "Years on Campus", emphasis: true },
  { value: "110+", label: "Active Brothers", emphasis: false },
  { value: "2,400+", label: "Living Alumni", emphasis: false },
  { value: "3.4", label: "Chapter GPA", emphasis: true },
];

export default function StatsSection() {
  return (
    <section className={styles.section} aria-label="Chapter statistics">
      <div className={styles.container}>
        <div className={styles.grid}>
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`${styles.stat} ${stat.emphasis ? styles.emphasis : ""}`}
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <span className={styles.value}>{stat.value}</span>
              <span className={styles.label}>{stat.label}</span>
            </div>
          ))}
        </div>
        <p className={styles.footnote}>
          Data as of Fall 2025. Alumni count includes initiated members since 1913.
        </p>
      </div>
    </section>
  );
}
