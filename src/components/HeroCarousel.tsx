"use client";

import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import styles from "./HeroCarousel.module.css";

const heroImages = [
  {
    id: 1,
    src: "/images/hero-1.jpg",
    alt: "Alpha Sigma Phi brothers at UC Berkeley",
    placeholder: "linear-gradient(135deg, #003262 0%, #0D2140 100%)",
  },
  {
    id: 2,
    src: "/images/hero-2.jpg",
    alt: "Fraternity formal event",
    placeholder: "linear-gradient(135deg, #0D2140 0%, #003262 100%)",
  },
  {
    id: 3,
    src: "/images/hero-3.jpg",
    alt: "Chapter group photo at the Campanile",
    placeholder: "linear-gradient(135deg, #003262 0%, #1A2B4A 100%)",
  },
  {
    id: 4,
    src: "/images/hero-4.jpg",
    alt: "Community service event",
    placeholder: "linear-gradient(135deg, #1A2B4A 0%, #003262 100%)",
  },
];

const achievements = [
  { icon: "trophy", label: "#1 GPA on Campus" },
  { icon: "star", label: "Grand Council Award" },
  { icon: "users", label: "100+ Active Brothers" },
];

export default function HeroCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [imageErrors, setImageErrors] = useState<Set<number>>(new Set());

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % heroImages.length);
  }, []);

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + heroImages.length) % heroImages.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 5000);
  };

  const handleImageError = (index: number) => {
    setImageErrors((prev) => new Set(prev).add(index));
  };

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(goToNext, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, goToNext]);

  return (
    <section className={styles.carousel}>
      <div className={styles.track}>
        {heroImages.map((image, index) => (
          <div
            key={image.id}
            className={`${styles.slide} ${
              index === currentIndex ? styles.active : ""
            }`}
            style={
              imageErrors.has(index)
                ? { background: image.placeholder }
                : undefined
            }
          >
            {!imageErrors.has(index) && (
              <img
                src={image.src}
                alt={image.alt}
                className={styles.image}
                onError={() => handleImageError(index)}
              />
            )}
            <div className={styles.placeholderContent}>
              <div className={styles.placeholderFlag}>
                <span>Α</span>
                <span>Σ</span>
                <span>Φ</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Hero Overlay */}
      <div className={styles.heroOverlay}>
        <div className={styles.heroContent}>
          <span className={styles.preHeadline}>UC BERKELEY</span>
          <h1 className={styles.mainHeadline}>
            CAL&apos;S <span className={styles.highlight}>PREMIER</span> FRATERNITY
          </h1>
          <p className={styles.tagline}>
            Building Better Men Since 1913 · Excellence in Brotherhood, Leadership & Service
          </p>
          <div className={styles.heroCtas}>
            <Link href="/rush" className={styles.primaryCta}>
              RUSH ALPHA SIG
            </Link>
            <Link href="/about" className={styles.secondaryCta}>
              DISCOVER OUR LEGACY
            </Link>
          </div>
        </div>
        
        {/* Achievement badges */}
        <div className={styles.achievementStrip}>
          {achievements.map((achievement, index) => (
            <div key={achievement.label} className={styles.achievement} style={{ animationDelay: `${index * 200}ms` }}>
              <AchievementIcon type={achievement.icon} />
              <span>{achievement.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        className={`${styles.navBtn} ${styles.prevBtn}`}
        onClick={goToPrev}
        aria-label="Previous slide"
      >
        <ChevronLeft size={32} />
      </button>
      <button
        className={`${styles.navBtn} ${styles.nextBtn}`}
        onClick={goToNext}
        aria-label="Next slide"
      >
        <ChevronRight size={32} />
      </button>

      {/* Dots */}
      <div className={styles.dots}>
        {heroImages.map((_, index) => (
          <button
            key={index}
            className={`${styles.dot} ${
              index === currentIndex ? styles.dotActive : ""
            }`}
            onClick={() => goToSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

function AchievementIcon({ type }: { type: string }) {
  switch (type) {
    case "trophy":
      return (
        <svg viewBox="0 0 24 24" className={styles.achievementIcon} fill="currentColor">
          <path d="M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94.63 1.5 1.98 2.63 3.61 2.96V19H7v2h10v-2h-4v-3.1c1.63-.33 2.98-1.46 3.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2zM5 8V7h2v3.82C5.84 10.4 5 9.3 5 8zm14 0c0 1.3-.84 2.4-2 2.82V7h2v1z"/>
        </svg>
      );
    case "star":
      return (
        <svg viewBox="0 0 24 24" className={styles.achievementIcon} fill="currentColor">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      );
    case "users":
      return (
        <svg viewBox="0 0 24 24" className={styles.achievementIcon} fill="currentColor">
          <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
        </svg>
      );
    default:
      return null;
  }
}
