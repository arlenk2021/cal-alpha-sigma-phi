import { Phone } from "lucide-react";
import styles from "./HotlinesSection.module.css";

const hotlines = [
  {
    name: "National Sexual Assault Hotline",
    number: "800-656-4673",
    tel: "+1800-656-4673",
  },
  {
    name: "Suicide Prevention Lifeline",
    number: "800-273-TALK",
    tel: "+1800-273-8255",
  },
];

export default function HotlinesSection() {
  return (
    <section className={styles.section}>
      <div className={styles.buttons}>
        {hotlines.map((hotline) => (
          <a
            key={hotline.name}
            href={`tel:${hotline.tel}`}
            className={styles.hotlineBtn}
          >
            <Phone size={16} className={styles.icon} />
            <span>
              {hotline.name} ({hotline.number})
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

