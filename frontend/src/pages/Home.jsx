import Hero from "../components/property/Hero";
import Categories from "../components/property/Categories";
import FeaturedProperties from "../components/property/FeaturedProperties";
import AIPromoSection from "../components/property/AIPromoSection";
import { Testimonials, CallToAction } from "../components/property/SocialProof";

const Home = () => {
  return (
    <>
      <Hero />
      <Categories />
      <FeaturedProperties />
      <AIPromoSection />
      <Testimonials />
      <CallToAction />
    </>
  );
};

export default Home;
