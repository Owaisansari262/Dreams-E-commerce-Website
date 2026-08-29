import Hero from "../components/home/Hero";
import FeaturedBrands from "../components/home/FeaturedBrands";
import BrandShowcase from "../components/home/BrandShowcase";
import WhyChooseUsNewsletter from "../components/home/WhyChooseUsNewsletter";
import Testimonials from "../components/home/Testimonials";

export default function Home() {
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