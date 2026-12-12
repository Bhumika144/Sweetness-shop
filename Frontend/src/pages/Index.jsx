
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import PopularCakes from "../components/PopularCakes";
import About from "../components/About";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";

function Index() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Categories />
        <PopularCakes />
        <About />
        <Testimonials />
      </main>

      <Footer />
    </>
  );
}

export default Index;
