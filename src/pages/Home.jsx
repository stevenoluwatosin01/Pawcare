import SEO from "../components/common/SEO.jsx";
import Hero from "../components/home/Hero.jsx";
import EmergencyBanner from "../components/home/EmergencyBanner.jsx";
import ServicesPreview from "../components/home/ServicesPreview.jsx";
import AboutPreview from "../components/home/AboutPreview.jsx";
import WhyChooseUs from "../components/home/WhyChooseUs.jsx";
import StatsCounter from "../components/home/StatsCounter.jsx";
import TestimonialsSlider from "../components/home/TestimonialsSlider.jsx";
import FeaturedVets from "../components/home/FeaturedVets.jsx";
import GalleryPreview from "../components/home/GalleryPreview.jsx";
import BlogPreview from "../components/home/BlogPreview.jsx";
import CtaBanner from "../components/home/CtaBanner.jsx";

export default function Home() {
  return (
    <>
      <SEO title="Home" description="A full-service veterinary hospital and pet care center — consultation, surgery, grooming, boarding, and adoption." />
      <Hero />
      <EmergencyBanner />
      <ServicesPreview />
      <AboutPreview />
      <WhyChooseUs />
      <StatsCounter />
      <TestimonialsSlider />
      <FeaturedVets />
      <GalleryPreview />
      <BlogPreview />
      <CtaBanner />
    </>
  );
}
