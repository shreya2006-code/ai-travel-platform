import Navbar from "@/components/layouts/Navbar";
import Hero from "@/components/home/Hero";
import QuickActions from "@/components/home/QuickActions";
import PopularDestinations from "@/components/home/PopularDestinations";
import FeaturedBanner from "@/components/home/FeaturedBanner";
import HotelCards from "@/components/home/HotelCards";
import OffersSection from "@/components/home/OffersSection";
import MobileAppSection from "@/components/home/MobileAppSection";
import Footer from "@/components/layouts/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <div style={{ background: "#ffffff" }}><QuickActions /></div>
      <div style={{ background: "#f8f9fb" }}><PopularDestinations /></div>
      <div style={{ background: "#f8f9fb" }}><FeaturedBanner /></div>
      <div style={{ background: "#f8f9fb" }}><HotelCards /></div>
      <div style={{ background: "#ffffff" }}><OffersSection /></div>
      <div style={{ background: "#f8f9fb" }}><MobileAppSection /></div>
      <Footer />
    </>
  );
}
