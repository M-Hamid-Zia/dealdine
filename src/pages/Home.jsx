import Navbar from "../components/landing/Navbar.jsx";
import ScrollProgress from "../components/landing/ScrollProgress.jsx";
import HeroSection from "../components/landing/HeroSection.jsx";
import TrustedBy from "../components/landing/TrustedBy.jsx";
import StatsSection from "../components/landing/StatsSection.jsx";
import WhyChoose from "../components/landing/WhyChoose.jsx";
import HowItWorks from "../components/landing/HowItWorks.jsx";
import FeaturesSection from "../components/landing/FeaturesSection.jsx";
import DashboardPreview from "../components/landing/DashboardPreview.jsx";
import FeaturedRestaurants from "../components/landing/FeaturedRestaurants.jsx";
import PopularDeals from "../components/landing/PopularDeals.jsx";
import DealFinder from "../components/landing/DealFinder.jsx";
import ForBusiness from "../components/landing/ForBusiness.jsx";
import PricingSection from "../components/landing/PricingSection.jsx";
import Testimonials from "../components/landing/Testimonials.jsx";
import FAQSection from "../components/landing/FAQSection.jsx";
import Newsletter from "../components/landing/Newsletter.jsx";
import FinalCTA from "../components/landing/FinalCTA.jsx";
import Footer from "../components/landing/Footer.jsx";

export default function Home() {
  return (
    <div className="min-h-screen">
      <ScrollProgress />
      <Navbar />
      <HeroSection />
      <TrustedBy />
      <StatsSection />
      <WhyChoose />
      <HowItWorks />
      <FeaturesSection />
      <DashboardPreview />
      <FeaturedRestaurants />
      <PopularDeals />
      <DealFinder />
      <ForBusiness />
      <PricingSection />
      <Testimonials />
      <FAQSection />
      <Newsletter />
      <FinalCTA />
      <Footer />
    </div>
  );
}
