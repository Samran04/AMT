import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { prisma } from "@/lib/prisma";
import Image from "next/image";

export const metadata = {
    title: "Our Story - Asif's Melting Pot",
    description: "Learn about the origins of Asif's Melting Pot, our philosophy, and our commitment to Halal comfort food.",
};

export default async function AboutPage() {
    // Fetch home context for about text
    const context = await prisma.homePageContext.findFirst();

    return (
        <main className="min-h-screen bg-surface text-black">
            <Navbar />

            {/* Hero Section */}
            <header id="hero" className="relative pt-32 pb-24 px-4 overflow-hidden min-h-[50vh] flex items-center justify-center text-center">
                <div className="absolute inset-0 z-0">
                    <img
                        src="/images/about-hero.jpg"
                        alt="Restaurant Interior"
                        className="w-full h-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm z-10" />
                </div>

                <div className="relative z-20 max-w-4xl mx-auto text-white">
                    <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">
                        Tradition & Passion
                    </span>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-heading mb-6 drop-shadow-xl">
                        Our Story
                    </h1>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-surface to-transparent z-10" />
            </header>

            {/* Story Content */}
            <section className="py-24 px-4 bg-surface">
                <div className="container mx-auto max-w-6xl">
                    <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">

                        {/* Left Side: Images */}
                        <div className="w-full lg:w-1/2 relative space-y-6">
                            <div className="relative aspect-[3/4] w-3/4 rounded-3xl overflow-hidden shadow-2xl">
                                <img
                                    src="/images/chef-cooking.jpg"
                                    alt="Chef cooking with passion"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="absolute bottom-10 right-0 w-2/3 aspect-square rounded-full overflow-hidden shadow-2xl border-8 border-white">
                                <img
                                    src="/images/about-us.jpg"
                                    alt="Fresh Spices"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>

                        {/* Right Side: Text */}
                        <div className="w-full lg:w-1/2">
                            <h2 className="text-4xl md:text-6xl font-bold font-heading mb-8 leading-tight">
                                More Than Just <br className="hidden md:block" />
                                <span className="text-primary">A Meal.</span>
                            </h2>
                            <div className="prose prose-lg text-gray-600 prose-headings:font-heading prose-p:leading-relaxed">
                                {context?.aboutText ? (
                                    <div className="whitespace-pre-line text-lg mb-8">
                                        {context.aboutText}
                                    </div>
                                ) : (
                                    <>
                                        <p className="mb-6">
                                            Asif's Melting Pot was born from a simple idea: that food should be a celebration of culture, community, and comfort. We wanted to create a place where traditional Mediterranean and Indian flavors could blend seamlessly in a modern, welcoming environment.
                                        </p>
                                        <p className="mb-8">
                                            Every dish we serve is a testament to our commitment to authenticity. We use only the finest locally sourced ingredients, vibrant whole spices, and 100% Zabiha Halal meats to ensure every bite is packed with both flavor and integrity.
                                        </p>
                                    </>
                                )}

                                <div className="grid sm:grid-cols-2 gap-8 mt-12 bg-gray-50 p-8 rounded-3xl border border-gray-100 shadow-sm">
                                    <div>
                                        <h3 className="text-2xl font-bold font-heading text-black mb-3">Our Mission</h3>
                                        <p className="text-sm">To provide a dining experience that honors traditional Halal cooking methods while embracing modern culinary creativity.</p>
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-bold font-heading text-black mb-3">Our Values</h3>
                                        <p className="text-sm">Uncompromising quality, warm hospitality, and a deep respect for the ingredients that nourish our community.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Philosophy Banner */}
            <section className="py-32 px-4 bg-black text-white text-center relative">
                <div className="absolute inset-0 opacity-10 bg-[url('/images/pattern.svg')] bg-repeat" />
                <div className="container mx-auto max-w-4xl relative z-10">
                    <span className="text-primary text-6xl block mb-6">"</span>
                    <h2 className="text-3xl md:text-5xl font-bold font-heading leading-tight mb-8">
                        Great food starts with great ingredients, prepared with love and shared with family.
                    </h2>
                    <p className="text-yellow-400 font-bold tracking-widest uppercase text-sm">— Chef Asif</p>
                </div>
            </section>

            <Footer />
        </main>
    );
}
