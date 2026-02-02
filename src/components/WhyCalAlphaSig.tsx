import styles from "./WhyCalAlphaSig.module.css";

const reasons = [
  {
    icon: "academic",
    title: "Academic Excellence",
    description: "Highest GPA among fraternities at Cal. We prioritize academics with study hours, tutoring, and mentorship from brothers in every major.",
  },
  {
    icon: "brotherhood",
    title: "Brotherhood for Life",
    description: "Join a network of 5,000+ Cal alumni in tech, finance, law, and medicine across the Bay Area and beyond. Your brothers become your lifelong support system.",
  },
  {
    icon: "leadership",
    title: "Leadership Development",
    description: "Our brothers lead major campus organizations, from ASUC to club sports to professional societies. We develop leaders who make an impact.",
  },
  {
    icon: "community",
    title: "Community Impact",
    description: "50,000+ community service hours and $25K+ raised annually for local Berkeley nonprofits. We believe in giving back to our community.",
  },
];

export default function WhyCalAlphaSig() {
  return (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <span className={styles.eyebrow}>WHY CHOOSE US</span>
        <h2 className={styles.sectionTitle}>
          The <span className={styles.goldText}>Best</span> Fraternity at Cal
        </h2>
        <p className={styles.sectionSubtitle}>
          For over a century, Cal Alpha Sigma Phi has been developing leaders, scholars, and gentlemen.
        </p>
      </div>
      <div className={styles.reasonsGrid}>
        {reasons.map((reason, index) => (
          <div 
            key={reason.title} 
            className={styles.reasonCard}
            style={{ animationDelay: `${index * 150}ms` }}
          >
            <div className={styles.iconWrapper}>
              <ReasonIcon type={reason.icon} />
            </div>
            <h3 className={styles.reasonTitle}>{reason.title}</h3>
            <p className={styles.reasonDescription}>{reason.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function ReasonIcon({ type }: { type: string }) {
  switch (type) {
    case "academic":
      return (
        <svg viewBox="0 0 24 24" className={styles.reasonIcon} fill="currentColor">
          <path d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3zm6.82 6L12 12.72 5.18 9 12 5.28 18.82 9zM17 15.99l-5 2.73-5-2.73v-3.72L12 15l5-2.73v3.72z"/>
        </svg>
      );
    case "brotherhood":
      return (
        <svg viewBox="0 0 24 24" className={styles.reasonIcon} fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
        </svg>
      );
    case "leadership":
      return (
        <svg viewBox="0 0 24 24" className={styles.reasonIcon} fill="currentColor">
          <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
        </svg>
      );
    case "community":
      return (
        <svg viewBox="0 0 24 24" className={styles.reasonIcon} fill="currentColor">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
      );
    default:
      return null;
  }
}

