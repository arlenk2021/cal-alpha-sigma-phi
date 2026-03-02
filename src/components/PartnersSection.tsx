import styles from "./PartnersSection.module.css";

const partners = [
  { name: "RAINN", description: "Sexual Assault Support" },
  { name: "Active Minds", description: "Mental Health Advocacy" },
  { name: "Berkeley Food Pantry", description: "Local Food Security" },
  { name: "NIC", description: "Greek Standards" },
];

export default function PartnersSection() {
  return (
    <section className={styles.section} aria-labelledby="partners-title">
      <span className={styles.label}>Community Partners</span>
      <h2 id="partners-title" className={styles.title}>
        Organizations We Support
      </h2>
      <div className={styles.partners}>
        {partners.map((partner) => (
          <div key={partner.name} className={styles.partner}>
            <span className={styles.partnerName}>{partner.name}</span>
            <span className={styles.partnerDesc}>{partner.description}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
