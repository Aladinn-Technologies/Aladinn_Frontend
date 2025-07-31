import Header from "./Header";
// import HeroSection from "./components/HeroSection";
import Services from "./Services";
import Projects from "./Projects";
import Testimonials from "./Testimonials";
import Footer from "./Footer";
import Carousel from "./Carousel";
import BlogSection from "./BlogSection";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


const App = () => {
  return (
    <div className="bg-white text-gray-800">
      <Header />
      <Carousel />
      {/* <HeroSection /> */}
      <Services />
      <Projects />
      <BlogSection />
      <Testimonials />
      <Footer />
    </div>
  );
};

export default App;