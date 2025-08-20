import About from "../_components/landing/About";
import Contact from "../_components/landing/Contact";
import Course from "../_components/landing/Course";
import Hero from "../_components/landing/Hero";
import Lession from "../_components/landing/Lession";
import Markets from "../_components/landing/Markets";
import Success from "../_components/landing/Success";
import Testimonials from "../_components/landing/Testimonials";

export default function Home() {
  return (
    <>
      <Hero />
      <Markets />
      <About />
      <Success />
      <Course />
      <Lession />
      <Testimonials />
      <Contact />
    </>
  );
}
