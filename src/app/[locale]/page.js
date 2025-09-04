import About from "../Components/Main/About";
import Features from "../Components/Main/Features";
import Footer from "../Components/Main/Footer";
import Header from "../Components/Main/Header";
import Last from "../Components/Main/Last";
import Testimonials from "../Components/Main/Testimonials";

export default function HomePage() {
  return(
    <>
      <Header />
      <About />
      <Features />
      <Last />
      <Testimonials />
      <Footer />
    </>
  );
}