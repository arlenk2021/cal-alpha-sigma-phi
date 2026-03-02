"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  Facebook,
  Instagram,
  Linkedin,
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
    label: "About",
    children: [
      { label: "Our Chapter", href: "/about" },
      { label: "History", href: "/history" },
      { label: "Leadership", href: "/leadership" },
      { label: "Alumni", href: "/alumni" },
    ],
  },
  {
    label: "Rush",
    children: [
      { label: "Rush Schedule", href: "/rush" },
      { label: "FAQ", href: "/rush-faq" },
      { label: "Apply", href: "/apply" },
    ],
  },
  {
    label: "Brotherhood",
    children: [
      { label: "Events", href: "/events" },
      { label: "Philanthropy", href: "/philanthropy" },
      { label: "Academics", href: "/academics" },
      { label: "Photos", href: "/photos" },
    ],
  },
  { label: "Contact", href: "/contact" },
  {
    label: "National",
    children: [
      { label: "Alpha Sigma Phi HQ", href: "https://alphasigmaphi.org" },
      { label: "Member Portal", href: "http://portal.alphasig.org/" },
      { label: "Official Store", href: "https://alphasigstore.com" },
    ],
  },
];

const socialLinks = [
  { icon: Facebook, href: "https://www.facebook.com/CalAlphaSig", label: "Facebook" },
  { icon: Instagram, href: "https://www.instagram.com/calalphasig", label: "Instagram" },
  { icon: Linkedin, href: "https://www.linkedin.com/company/cal-alpha-sigma-phi", label: "LinkedIn" },
];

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
        className={styles.mobileBtn}
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label="Toggle navigation menu"
        aria-expanded={mobileOpen}
      >
        {mobileOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      {/* Overlay */}
      <div
        className={`${styles.overlay} ${mobileOpen ? styles.overlayVisible : ""}`}
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
      />

      {/* Sidebar */}
      <nav
        className={`${styles.sidebar} ${mobileOpen ? styles.sidebarOpen : ""}`}
        aria-label="Main navigation"
      >
        {/* Logo */}
        <div className={styles.logo}>
          <Link href="/" className={styles.logoLink} onClick={() => setMobileOpen(false)}>
            <CalLogo />
          </Link>
          <span className={styles.logoText}>UC Berkeley</span>
        </div>

        {/* Navigation */}
        <ul className={styles.nav}>
          {navigationItems.map((item) => (
            <li key={item.label} className={styles.navItem}>
              {item.children ? (
                <>
                  <button
                    className={styles.navBtn}
                    onClick={() => toggleDropdown(item.label)}
                    aria-expanded={openDropdown === item.label}
                  >
                    <span>{item.label}</span>
                    <ChevronRight
                      size={14}
                      className={`${styles.chevron} ${openDropdown === item.label ? styles.chevronOpen : ""}`}
                    />
                  </button>
                  <ul className={`${styles.dropdown} ${openDropdown === item.label ? styles.dropdownOpen : ""}`}>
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
                  className={styles.navLink}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ul>

        {/* Rush CTA */}
        <Link href="/rush" className={styles.rushBtn} onClick={() => setMobileOpen(false)}>
          Rush Alpha Sig
        </Link>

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
        </div>
      </nav>
    </>
  );
}

function CalLogo() {
  return (
    <svg viewBox="0 0 120 140" className={styles.logoSvg} aria-label="Cal Alpha Sigma Phi">
      {/* Shield */}
      <path
        d="M60 5 L110 20 Q115 22 115 28 L115 75 Q115 110 60 135 Q5 110 5 75 L5 28 Q5 22 10 20 Z"
        fill="#FDB515"
      />
      <path
        d="M60 12 L105 25 Q108 26 108 31 L108 72 Q108 102 60 125 Q12 102 12 72 L12 31 Q12 26 15 25 Z"
        fill="#003262"
      />
      {/* CAL */}
      <text
        x="60"
        y="58"
        fill="#FDB515"
        fontSize="30"
        fontFamily="Oswald, sans-serif"
        fontWeight="600"
        textAnchor="middle"
        letterSpacing="3"
      >
        CAL
      </text>
      {/* Greek */}
      <text
        x="60"
        y="90"
        fill="#FAF8F5"
        fontSize="26"
        fontFamily="Georgia, serif"
        fontWeight="400"
        textAnchor="middle"
        letterSpacing="5"
      >
        ΑΣΦ
      </text>
      {/* Year */}
      <text
        x="60"
        y="115"
        fill="#FDB515"
        fontSize="11"
        fontFamily="Archivo, sans-serif"
        fontWeight="600"
        textAnchor="middle"
        letterSpacing="2"
      >
        EST. 1913
      </text>
    </svg>
  );
}
