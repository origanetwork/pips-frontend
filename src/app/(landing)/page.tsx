import ClientSections from "../_components/landing/ClientSections";
import About from "../_components/landing/About";
import Hero from "../_components/landing/Hero";
import Markets from "../_components/landing/Markets";
import Success from "../_components/landing/Success";

export default function Home() {
  return (
    <>
      <Hero />
      <Markets />
      <About />
      <Success />
      <ClientSections />
    </>
  );
}
