import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import Toolkit from "@/components/Toolkit";
import Projects from "@/components/Projects";
import Professionals from "@/components/Professionals";
import Process from "@/components/Process";
import Stats from "@/components/Stats";
import Blog from "@/components/Blog";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <Toolkit />
      <Projects />
      <Professionals />
      <Process />
      <Stats />
      <Blog />
      <Testimonials />
      <CTA />
    </>
  );
}
