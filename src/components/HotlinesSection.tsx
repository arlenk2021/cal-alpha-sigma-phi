import { Phone } from "lucide-react";
import styles from "./HotlinesSection.module.css";

const resources = [
  {
    name: "Sexual Assault Hotline",
    number: "800-656-4673",
    tel: "+18006564673",
    org: "RAINN",
  },
  {
    name: "Crisis Lifeline",
    number: "988",
    tel: "988",
    org: "National",
  },
];

export default function HotlinesSection() {
  return (
    <section className={styles.section} aria-label="Crisis resources">
      <span className={styles.label}>Resources</span>
      <div className={styles.resources}>
        {resources.map((resource) => (
          <a
            key={resource.name}
            href={`tel:${resource.tel}`}
            className={styles.resource}
          >
            <Phone size={16} className={styles.icon} />
            <span className={styles.info}>
              <span className={styles.name}>{resource.name}</span>
              <span className={styles.number}>{resource.number}</span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
