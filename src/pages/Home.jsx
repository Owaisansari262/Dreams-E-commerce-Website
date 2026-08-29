import Hero from "../components/home/Hero";
import FeaturedBrands from "../components/home/FeaturedBrands";
import BrandShowcase from "../components/home/BrandShowcase";
import WhyChooseUsNewsletter from "../components/home/WhyChooseUsNewsletter";
import Testimonials from "../components/home/Testimonials";
import useSmoothScroll from "../hooks/useSmoothScroll";

export default function Home() {
  // Slow, smooth, "premium" scroll physics for the whole homepage (Hero
  // itself is untouched — this only changes how scrolling feels, not
  // anything inside Hero.jsx).
  useSmoothScroll();

  return (
    <>
      <Hero />

      <div className="relative bg-bg">
        <FeaturedBrands />
      </div>

      <div className="relative bg-bg">
        <BrandShowcase />
      </div>

      <div className="relative bg-bg">
        <Testimonials />
      </div>

      <div className="relative bg-bg">
        <WhyChooseUsNewsletter />
      </div>
    </>
  );
}