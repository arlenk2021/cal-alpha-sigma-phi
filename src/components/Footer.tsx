import Link from "next/link";
import { Facebook, Instagram, Linkedin } from "lucide-react";
import styles from "./Footer.module.css";

const socialLinks = [
  { icon: Facebook, href: "https://www.facebook.com/CalAlphaSig", label: "Facebook" },
  { icon: Instagram, href: "https://www.instagram.com/calalphasig", label: "Instagram" },
  { icon: Linkedin, href: "https://www.linkedin.com/company/cal-alpha-sigma-phi", label: "LinkedIn" },
];

const footerLinks = [
  { label: "About", href: "/about" },
  { label: "Rush", href: "/rush" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy", href: "/privacy" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Logo & Info */}
        <div className={styles.brand}>
          <div className={styles.logoMark}>
            <span className={styles.logoCal}>Cal</span>
            <span className={styles.logoGreek}>ΑΣΦ</span>
          </div>
          <p className={styles.tagline}>
            Alpha Sigma Phi · Eta Chapter<br />
            UC Berkeley · Since 1913
          </p>
        </div>

        {/* Links */}
        <nav className={styles.links} aria-label="Footer navigation">
          {footerLinks.map((link) => (
            <Link key={link.label} href={link.href} className={styles.link}>
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Socials */}
        <div className={styles.socials}>
          {socialLinks.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              aria-label={label}
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>

      {/* Bottom */}
      <div className={styles.bottom}>
        <div className={styles.bottomContainer}>
          <p className={styles.copyright}>
            © {currentYear} Cal Alpha Sigma Phi. All rights reserved.
          </p>
          <p className={styles.affiliation}>
            Member of{" "}
            <a
              href="https://alphasigmaphi.org"
              target="_blank"
              rel="noopener noreferrer"
            >
              Alpha Sigma Phi National Fraternity
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
