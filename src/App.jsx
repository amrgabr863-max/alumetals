import { useState, useEffect } from "react";

import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Services from "./components/Services/Services";
import Gallery from "./components/Gallery/Gallery";
import Statistics from "./components/Statistics/Statistics";
import WhyChooseUs from "./components/WhyChooseUs/WhyChooseUs";
import Testimonials from "./components/Testimonials/Testimonials";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";

import Loader from "./components/Loader/Loader";
import ScrollProgress from "./components/ScrollProgress/ScrollProgress";
import WhatsAppButton from "./components/WhatsAppButton/WhatsAppButton";
import ScrollTopButton from "./components/ScrollTopButton/ScrollTopButton";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <>
      <ScrollProgress />

      <Navbar />

      <Hero />

      <About />

      <Services />

      <Gallery />

      <Statistics />

      <WhyChooseUs />
<Hero />
<About />
<Services />
<Gallery />
<Statistics />
<WhyChooseUs />
<Testimonials />
<Contact />
<Footer />
      <Testimonials />

      <Contact />

      <Footer />

      <WhatsAppButton />

      <ScrollTopButton />
    </>
  );
}

export default App;