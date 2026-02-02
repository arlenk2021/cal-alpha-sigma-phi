import styles from "./PartnersSection.module.css";

const partners = [
  { name: "RAINN", logo: "RAINN" },
  { name: "Active Minds", logo: "active minds" },
  { name: "Hazing Prevention Network", logo: "hazing prevention" },
  { name: "Shatterproof", logo: "Shatterproof" },
  { name: "NIC", logo: "NIC" },
];

export default function PartnersSection() {
  return (
    <section className={styles.section}>
      <h2 className={styles.title}>OUR PHILANTHROPIC PARTNERS</h2>
      <div className={styles.partners}>
        {partners.map((partner) => (
          <div key={partner.name} className={styles.partner}>
            <div className={styles.logoPlaceholder}>
              <span>{partner.logo}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

