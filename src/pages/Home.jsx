import Hero from "../components/sections/Hero";
import Founder from "../components/sections/Founder";
import Navbar from "../components/layout/Navbar"
import Testimonials from "../components/sections/Testimonials"
import Quote from "../components/sections/Quote";
import Services from "../components/sections/Services"
import WhyChoose from "../components/sections/WhyChoose";
import Treatment from "../components/sections/Treatment";
import Steps from "../components/sections/Steps";
import States from "../components/sections/States"
import FAQ from "../components/sections/FAQ"
import Footer from "../components/sections/Footer";

const Home = () => {
  return (
    <>

  <Navbar/>
      <Hero />
      <Founder />
      <Testimonials/>
      <Quote/>
      <Services/>
      <WhyChoose/>
      <Treatment/>
      <Steps/>
      <States/>
      <FAQ/>
      <Footer/>
    </>
  );
};

export default Home;