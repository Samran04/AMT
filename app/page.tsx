import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { FoodAttractions } from "@/components/FoodAttractions";
import { ChefCollection } from "@/components/ChefCollection";
import { MenuPreview } from "@/components/MenuPreview";
import { Events } from "@/components/Events";
import { AboutUs } from "@/components/AboutUs";
import { Testimonials } from "@/components/Testimonials";
import { Gallery } from "@/components/Gallery";
import { BlogPreview } from "@/components/BlogPreview";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-white overflow-x-hidden selection:bg-primary selection:text-black">
      <Navbar />
      <Hero />
      <FoodAttractions />
      <ChefCollection />
      <MenuPreview />
      <Events />
      <AboutUs />
      <Testimonials />
      <Gallery />
      <BlogPreview />
      <CTA />
      <Footer />
    </main>
  );
}
