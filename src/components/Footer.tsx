import Link from "next/link";
import {
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
} from "lucide-react";
import styles from "./Footer.module.css";

const socialLinks = [
  { icon: Facebook, href: "https://www.facebook.com/CalAlphaSig", label: "Facebook" },
  { icon: Instagram, href: "https://www.instagram.com/calalphasig", label: "Instagram" },
  { icon: Linkedin, href: "https://www.linkedin.com/company/cal-alpha-sigma-phi", label: "LinkedIn" },
  { icon: Youtube, href: "https://www.youtube.com/@calalphasig", label: "YouTube" },
];

// Custom X (Twitter) icon
const XIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const footerLinks = [
  { label: "About Us", href: "/about" },
  { label: "Rush", href: "/rush" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.topBar} />
      <div className={styles.content}>
        <div className={styles.top}>
          {/* Logo Section */}
          <div className={styles.logoSection}>
            <div className={styles.logoMark}>
              <span className={styles.calMark}>CAL</span>
              <span className={styles.greekMark}>ΑΣΦ</span>
            </div>
            <p className={styles.tagline}>UC Berkeley&apos;s Premier Fraternity</p>
          </div>

          {/* Nav Links */}
          <nav className={styles.navLinks}>
            {footerLinks.map((link) => (
              <Link key={link.label} href={link.href} className={styles.navLink}>
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Social Links */}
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
            <a
              href="https://www.x.com/calalphasig"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              aria-label="X (Twitter)"
            >
              <XIcon />
            </a>
          </div>

          {/* Contact Info */}
          <div className={styles.contactInfo}>
            <p className={styles.orgName}>Alpha Sigma Phi - Eta Chapter</p>
            <p className={styles.address}>
              UC Berkeley · Berkeley, CA ·{" "}
              <a href="mailto:rush@calalphasig.org">rush@calalphasig.org</a>
            </p>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {currentYear} Cal Alpha Sigma Phi · Eta Chapter · All Rights Reserved
          </p>
          <div className={styles.affiliations}>
            <span>Member of</span>
            <a href="https://alphasigmaphi.org" target="_blank" rel="noopener noreferrer" className={styles.affLink}>
              Alpha Sigma Phi National
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
