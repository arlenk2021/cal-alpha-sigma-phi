import styles from "./WhyCalAlphaSig.module.css";

const pillars = [
  {
    id: "academics",
    title: "Academics First",
    stat: "3.4",
    statLabel: "Avg GPA",
    description:
      "We take school seriously. Study groups for every major, exam files from a century of brothers, and an academic chair who holds everyone accountable. Engineering, Haas, L&S—we've got you covered.",
  },
  {
    id: "network",
    title: "Real Connections",
    stat: "2,400+",
    statLabel: "Alumni",
    description:
      "Brothers in FAANG, on Wall Street, in med school and law school. Not just LinkedIn connections—people who will actually answer when you call because they wore the same letters.",
  },
  {
    id: "growth",
    title: "Leadership Lab",
    stat: "12",
    statLabel: "Club Presidents",
    description:
      "Our chapter is a sandbox for leading something real. Run recruitment, manage a $200K budget, organize events for 110 people. Skills that actually transfer to the real world.",
  },
  {
    id: "service",
    title: "Give Back",
    stat: "2,000+",
    statLabel: "Service Hours",
    description:
      "We partner with Berkeley Food Pantry, Oakland Youth programs, and local shelters. Not because it looks good—because it matters. Every brother logs at least 20 hours a semester.",
  },
];

export default function WhyCalAlphaSig() {
  return (
    <section className={styles.section} aria-labelledby="why-section-title">
      <div className={styles.container}>
        <header className={styles.header}>
          <span className={styles.label}>Why Us</span>
          <h2 id="why-section-title" className={styles.title}>
            Not Your Average Fraternity
          </h2>
          <p className={styles.subtitle}>
            We&apos;re not here to sell you a fantasy. Here&apos;s what you 
            actually get when you join Eta Chapter.
          </p>
        </header>

        <div className={styles.grid}>
          {pillars.map((pillar, index) => (
            <article
              key={pillar.id}
              className={styles.card}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={styles.cardStat}>
                <span className={styles.statNumber}>{pillar.stat}</span>
                <span className={styles.statLabel}>{pillar.statLabel}</span>
              </div>
              <h3 className={styles.cardTitle}>{pillar.title}</h3>
              <p className={styles.cardDescription}>{pillar.description}</p>
            </article>
          ))}
        </div>

        <div className={styles.cta}>
          <span className={styles.ctaText}>
            Questions? Skeptical? Good. Come meet us and decide for yourself.
          </span>
        </div>
      </div>
    </section>
  );
}
