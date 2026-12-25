import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import { Platforms, Stats, Services, LiveAI, Process, Why, Testimonials, FAQ, Contact } from "@/components/Sections";
import Partners from "@/components/Partners";
import LiveVideos from "@/components/LiveVideos";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Platforms />
        <Stats />
        <Services />
        <Partners />
        <LiveAI />
        <LiveVideos />
        <Process />
        <Why />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
