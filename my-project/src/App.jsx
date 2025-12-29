import React from "react";
// import { Nav } from "./Components/Nav";
// import { Hero } from "./Components/Hero";
// import { ServicesSection } from "./Components/ServicesSection";
// import FeaturedProperties from "./Components/FeaturedProperties";
// import WhyChooseUs from "./Components/WhyChooseUs";
// import Testimonials from "./Components/Testimonials";
// import Footer from "./Components/Footer";

// function App() {
//   return (
//     <div className="w-full min-h-screen">
//       <Nav />
//       <Hero />
//       <ServicesSection />
//       <FeaturedProperties />
//       <WhyChooseUs />
//       <Testimonials />
//       <Footer />
//     </div>
//   );
// }

// export default App;

import { BrowserRouter, Routes, Route } from "react-router-dom";

import { Nav } from "./Components/Nav";
import { Hero } from "./Components/Hero";
import { ServicesSection } from "./Components/ServicesSection";
import FeaturedProperties from "./Components/FeaturedProperties";
import WhyChooseUs from "./Components/WhyChooseUs";
import Testimonials from "./Components/Testimonials";
import Footer from "./Components/Footer";

import About from "../src/Components/AboutPage";

function App() {
  return (
    <BrowserRouter>
      <div className="w-full min-h-screen">
        <Nav />

        <Routes>
          {/* Home = Landing Page */}
          <Route
            path="/"
            element={
              <>
                <Hero />
                <ServicesSection />
                <FeaturedProperties />
                <WhyChooseUs />
                <Testimonials />
              </>
            }
          />

          {/* About Page */}
          <Route path="/about" element={<About />} />
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
