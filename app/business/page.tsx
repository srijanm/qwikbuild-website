import BusinessNavbar from "@/components/sections/business/BusinessNavbar";
import BusinessHero from "@/components/sections/business/BusinessHero";
import BusinessFeatures from "@/components/sections/business/BusinessFeatures";
import BusinessLogoMarquee from "@/components/sections/business/BusinessLogoMarquee";
import BusinessPricing from "@/components/sections/business/BusinessPricing";
import BusinessFAQ from "@/components/sections/business/BusinessFAQ";
import BusinessCTA from "@/components/sections/business/BusinessCTA";
import Footer from "@/components/sections/Footer";

export default function BusinessPage() {
  return (
    <>
      <BusinessNavbar />
      <main className="pt-16">
        <BusinessHero />
        <BusinessFeatures />
        <BusinessLogoMarquee />
        <BusinessPricing />
        <BusinessFAQ />
        <BusinessCTA />
      </main>
      <Footer />
    </>
  );
}
