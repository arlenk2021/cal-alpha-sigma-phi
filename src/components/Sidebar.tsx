"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  User,
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  Menu,
  X,
} from "lucide-react";
import styles from "./Sidebar.module.css";

interface NavItem {
  label: string;
  href?: string;
  children?: { label: string; href: string }[];
}

const navigationItems: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "ABOUT US",
    children: [
      { label: "Our Chapter", href: "/about" },
      { label: "History", href: "/history" },
      { label: "Leadership", href: "/leadership" },
      { label: "Alumni", href: "/alumni" },
    ],
  },
  {
    label: "RUSH",
    children: [
      { label: "Rush Calendar", href: "/rush" },
      { label: "FAQ", href: "/rush-faq" },
      { label: "Apply Now", href: "/apply" },
    ],
  },
  {
    label: "BROTHERHOOD",
    children: [
      { label: "Events", href: "/events" },
      { label: "Philanthropy", href: "/philanthropy" },
      { label: "Academics", href: "/academics" },
      { label: "Photos", href: "/photos" },
    ],
  },
  { label: "Contact", href: "/contact" },
  {
    label: "NATIONAL",
    children: [
      { label: "Alpha Sigma Phi HQ", href: "https://alphasigmaphi.org" },
      { label: "myAlphaSig Portal", href: "http://portal.alphasig.org/" },
      { label: "Official Store", href: "https://alphasigstore.com" },
    ],
  },
];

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

export default function Sidebar() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleDropdown = (label: string) => {
    setOpenDropdown(openDropdown === label ? null : label);
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        className={styles.mobileMenuBtn}
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label="Toggle menu"
      >
        {mobileOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Overlay */}
      <div
        className={`${styles.overlay} ${mobileOpen ? styles.overlayOpen : ""}`}
        onClick={() => setMobileOpen(false)}
      />

      {/* Sidebar */}
      <nav className={`${styles.sidebar} ${mobileOpen ? styles.open : ""}`}>
        {/* Logo */}
        <div className={styles.logoContainer}>
          <Link href="/" className={styles.logo}>
            <CalAlphaSigLogo />
          </Link>
          <div className={styles.logoTagline}>UC BERKELEY</div>
        </div>

        {/* Navigation Links */}
        <ul className={styles.navList}>
          {navigationItems.map((item) => (
            <li key={item.label} className={styles.navItem}>
              {item.children ? (
                <>
                  <button
                    className={`${styles.navLink} ${styles.hasDropdown}`}
                    onClick={() => toggleDropdown(item.label)}
                    aria-expanded={openDropdown === item.label}
                  >
                    <span>{item.label}</span>
                    <ChevronRight
                      size={14}
                      className={`${styles.chevron} ${
                        openDropdown === item.label ? styles.chevronOpen : ""
                      }`}
                    />
                  </button>
                  <ul
                    className={`${styles.dropdown} ${
                      openDropdown === item.label ? styles.dropdownOpen : ""
                    }`}
                  >
                    {item.children.map((child) => (
                      <li key={child.label}>
                        <Link
                          href={child.href}
                          className={styles.dropdownLink}
                          onClick={() => setMobileOpen(false)}
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <Link
                  href={item.href || "/"}
                  className={`${styles.navLink} ${
                    item.label === "Home" ? styles.active : ""
                  }`}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ul>

        {/* Rush CTA in Sidebar */}
        <Link href="/rush" className={styles.sidebarCta}>
          <span className={styles.ctaIcon}>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
              <path d="M11 21h-1l1-7H7.5c-.58 0-.57-.32-.38-.66.19-.34.05-.08.07-.12C8.48 10.94 10.42 7.54 13 3h1l-1 7h3.5c.49 0 .56.33.47.51l-.07.15C12.96 17.55 11 21 11 21z"/>
            </svg>
          </span>
          RUSH NOW
        </Link>

        {/* User & Socials */}
        <div className={styles.bottomSection}>
          <button className={styles.userBtn} aria-label="User account">
            <User size={20} />
          </button>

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
        </div>
      </nav>
    </>
  );
}

// Cal Alpha Sigma Phi Logo SVG Component
function CalAlphaSigLogo() {
  return (
    <svg
      viewBox="0 0 200 180"
      className={styles.logoSvg}
      aria-label="Cal Alpha Sigma Phi"
    >
      {/* Shield background */}
      <defs>
        <linearGradient id="shieldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#003262" />
          <stop offset="100%" stopColor="#0D2140" />
        </linearGradient>
        <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FDB515" />
          <stop offset="100%" stopColor="#C4A23D" />
        </linearGradient>
      </defs>

      {/* Outer shield */}
      <path
        d="M100 5 L185 25 Q195 28 195 38 L195 100 Q195 145 100 175 Q5 145 5 100 L5 38 Q5 28 15 25 Z"
        fill="url(#goldGradient)"
      />
      
      {/* Inner shield */}
      <path
        d="M100 15 L175 32 Q182 34 182 42 L182 95 Q182 135 100 162 Q18 135 18 95 L18 42 Q18 34 25 32 Z"
        fill="url(#shieldGradient)"
      />

      {/* CAL text */}
      <text
        x="100"
        y="65"
        fill="#FDB515"
        fontSize="40"
        fontFamily="Arial Black, sans-serif"
        fontWeight="900"
        textAnchor="middle"
        letterSpacing="4"
      >
        CAL
      </text>

      {/* Greek letters ΑΣΦ */}
      <text
        x="100"
        y="110"
        fill="#FFFFFF"
        fontSize="36"
        fontFamily="Times New Roman, serif"
        fontWeight="700"
        textAnchor="middle"
        letterSpacing="6"
      >
        ΑΣΦ
      </text>

      {/* Est. 1913 */}
      <text
        x="100"
        y="145"
        fill="#FDB515"
        fontSize="14"
        fontFamily="Arial, sans-serif"
        fontWeight="600"
        textAnchor="middle"
        letterSpacing="3"
      >
        EST. 1913
      </text>
    </svg>
  );
}
