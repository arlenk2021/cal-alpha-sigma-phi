import Sidebar from "@/components/Sidebar";
import HeaderBar from "@/components/HeaderBar";
import HeroCarousel from "@/components/HeroCarousel";
import RedBannerCTA from "@/components/RedBannerCTA";
import WhyCalAlphaSig from "@/components/WhyCalAlphaSig";
import PartnersSection from "@/components/PartnersSection";
import HotlinesSection from "@/components/HotlinesSection";
import InstagramSection from "@/components/InstagramSection";
import StatsSection from "@/components/StatsSection";
import VendorBanner from "@/components/VendorBanner";
import Footer from "@/components/Footer";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.layout}>
      <Sidebar />
      <main className={styles.main}>
        <HeaderBar />
        <HeroCarousel />
        <WhyCalAlphaSig />
        <RedBannerCTA />
        <StatsSection />
        <PartnersSection />
        <HotlinesSection />
        <InstagramSection />
        <VendorBanner />
        <Footer />
      </main>
    </div>
  );
}
