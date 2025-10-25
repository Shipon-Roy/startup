import About from "@/components/home/About";
import Banner from "@/components/home/Banner";
import Blog from "@/components/home/Blog";
import Brand from "@/components/home/Brand";
import Contact from "@/components/home/Contact";
import Features from "@/components/home/Features";
import Help from "@/components/home/Help";
import Pricing from "@/components/home/Pricing";
import Users from "@/components/home/Users";

export default function Home() {
  return (
    <>
      <Banner />
      <Features />
      <Help />
      <Brand />
      <About />
      <Users />
      <Pricing />
      <Blog />
      <Contact />
    </>
  );
}
