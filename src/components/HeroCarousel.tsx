"use client";

import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import styles from "./HeroCarousel.module.css";

const heroImages = [
  {
    id: 1,
    src: "/images/hero-1.jpg",
    alt: "Alpha Sigma Phi brothers gathering at UC Berkeley's Memorial Glade",
    placeholder: "linear-gradient(135deg, #001E3D 0%, #003262 100%)",
  },
  {
    id: 2,
    src: "/images/hero-2.jpg",
    alt: "Eta Chapter formal at the Berkeley City Club",
    placeholder: "linear-gradient(135deg, #003262 0%, #1A4D7C 100%)",
  },
  {
    id: 3,
    src: "/images/hero-3.jpg",
    alt: "Chapter members at the Campanile during Big Game week",
    placeholder: "linear-gradient(135deg, #001E3D 0%, #003262 100%)",
  },
  {
    id: 4,
    src: "/images/hero-4.jpg",
    alt: "Community service event with Berkeley Food Pantry",
    placeholder: "linear-gradient(135deg, #003262 0%, #001E3D 100%)",
  },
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
    setTimeout(() => setIsAutoPlaying(true), 6000);
  };

  const handleImageError = (index: number) => {
    setImageErrors((prev) => new Set(prev).add(index));
  };

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(goToNext, 6000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, goToNext]);

  return (
    <section className={styles.hero} aria-label="Hero section">
      <div className={styles.slideContainer}>
        {heroImages.map((image, index) => (
          <div
            key={image.id}
            className={`${styles.slide} ${index === currentIndex ? styles.active : ""}`}
            style={imageErrors.has(index) ? { background: image.placeholder } : undefined}
            aria-hidden={index !== currentIndex}
          >
            {!imageErrors.has(index) && (
              <img
                src={image.src}
                alt={image.alt}
                className={styles.image}
                onError={() => handleImageError(index)}
                loading={index === 0 ? "eager" : "lazy"}
              />
            )}
            <div className={styles.placeholderLetters}>
              <span>Α</span>
              <span>Σ</span>
              <span>Φ</span>
            </div>
          </div>
        ))}
      </div>

      {/* Main content overlay */}
      <div className={styles.overlay}>
        <div className={styles.content}>
          <div className={styles.eyebrow}>
            <span className={styles.dividerLine} />
            <span>Eta Chapter · UC Berkeley</span>
            <span className={styles.dividerLine} />
          </div>
          
          <h1 className={styles.headline}>
            <span className={styles.headlineSmall}>Alpha Sigma Phi</span>
            Brotherhood Since 1913
          </h1>
          
          <p className={styles.description}>
            Over a century on the Berkeley campus. 110 active members from every 
            corner of Cal—engineers, artists, economists, and dreamers—building 
            something that lasts longer than four years.
          </p>
          
          <div className={styles.actions}>
            <Link href="/rush" className={styles.primaryBtn}>
              Rush Spring 2026
            </Link>
            <Link href="/about" className={styles.secondaryBtn}>
              Our Story
            </Link>
          </div>
        </div>
        
        {/* Founding badge */}
        <div className={styles.foundingBadge}>
          <span className={styles.foundingYear}>1913</span>
          <span className={styles.foundingLabel}>Est.</span>
        </div>
      </div>

      {/* Navigation */}
      <button
        className={`${styles.navBtn} ${styles.prevBtn}`}
        onClick={goToPrev}
        aria-label="Previous image"
      >
        <ChevronLeft size={28} strokeWidth={1.5} />
      </button>
      <button
        className={`${styles.navBtn} ${styles.nextBtn}`}
        onClick={goToNext}
        aria-label="Next image"
      >
        <ChevronRight size={28} strokeWidth={1.5} />
      </button>

      {/* Slide indicators */}
      <div className={styles.indicators} role="tablist" aria-label="Hero image navigation">
        {heroImages.map((_, index) => (
          <button
            key={index}
            className={`${styles.indicator} ${index === currentIndex ? styles.indicatorActive : ""}`}
            onClick={() => goToSlide(index)}
            role="tab"
            aria-selected={index === currentIndex}
            aria-label={`View image ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
