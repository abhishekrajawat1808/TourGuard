import AnimatedBackground from "./(components)/animated-background";
import Nav from "./(components)/nav";
import Hero from "./(components)/hero";
import MarqueeLogos from "./(components)/marquee";
import FeatureGrid from "./(components)/feature-grid";
import HowItWorks from "./(components)/how-it-works";
import Simulation from "./(components)/simulation";
import Metrics from "./(components)/metrics";
import Testimonials from "./(components)/testimonials";
import Pilot from "./(components)/pilot";
import FAQ from "./(components)/faq";
import Contact from "./(components)/contact";
import Footer from "./(components)/footer";

export default function Page() {
  return (
    <main>
      <AnimatedBackground />
      <Nav />
      <section id="hero" className="relative">
        <Hero />
        <MarqueeLogos />
      </section>
      <section id="features">
        <FeatureGrid />
      </section>
      <section id="how-it-works">
        <HowItWorks />
      </section>
      <section id="simulation">
        <Simulation />
      </section>
      {/** Dashboard moved to /admin route */}
      <section id="metrics">
        <Metrics />
      </section>
      <section id="testimonials">
        <Testimonials />
      </section>
      <section id="pilot">
        <Pilot />
      </section>
      <section id="faq">
        <FAQ />
      </section>
      <section id="contact">
        <Contact />
      </section>
      <Footer />
    </main>
  );
}


