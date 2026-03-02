import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { FoodAttractions } from "@/components/FoodAttractions";
import { ChefCollection } from "@/components/ChefCollection";
import { MenuPreview } from "@/components/MenuPreview";
import { Events } from "@/components/Events";
import { AboutUs } from "@/components/AboutUs";
import { Testimonials } from "@/components/Testimonials";
import { LeaveReview } from "@/components/LeaveReview";
import { Gallery } from "@/components/Gallery";
import { BlogPreview } from "@/components/BlogPreview";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";
import { prisma } from "@/lib/prisma";

export default async function Home() {
  const [homeData, chefSpecials, events, testimonials, dishes, menuItems, blogs] = await Promise.all([
    prisma.homePageContext.findFirst(),
    prisma.chefSpecial.findMany({ orderBy: { order: "asc" } }),
    prisma.event.findMany({ orderBy: { order: "asc" } }),
    prisma.testimonial.findMany({ where: { status: "approved" }, orderBy: { createdAt: "desc" } }),
    prisma.signatureDish.findMany({ orderBy: { order: "asc" } }),
    prisma.menuItem.findMany({ orderBy: { order: "asc" } }),
    prisma.blogPost.findMany({ orderBy: { createdAt: "desc" }, take: 3 }),
  ]);

  return (
    <main className="min-h-screen bg-background text-white overflow-x-hidden selection:bg-primary selection:text-black">
      <Navbar />
      <Hero title={homeData?.heroTitle} subtext={homeData?.heroSubtext} />
      <FoodAttractions dishes={dishes} />
      <ChefCollection specials={chefSpecials} />
      <MenuPreview menuItems={menuItems} />
      <Events events={events} />
      <AboutUs aboutText={homeData?.aboutText} />
      <Testimonials testimonials={testimonials} />
      <LeaveReview />
      <Gallery />
      <BlogPreview blogs={blogs} />
      <CTA />
      <Footer />
    </main>
  );
}

