import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { prisma } from "@/lib/prisma";

export const metadata = {
    title: "Our Menu - Asif's Melting Pot",
    description: "Explore our 100% Zabiha Halal menu featuring fresh ingredients and bold flavors.",
};

export default async function MenuPage() {
    // Fetch and group menu items
    const menuItems = await prisma.menuItem.findMany({ orderBy: { order: "asc" } });

    // Assuming we want a specific order for categories if available, or just as they appear
    const categoryOrder = ["Specials", "Chicken", "Beef", "Fish", "Salad", "Sides", "Drinks"];
    const grouped = menuItems.reduce((acc, item) => {
        if (!acc[item.category]) acc[item.category] = [];
        acc[item.category].push(item);
        return acc;
    }, {} as Record<string, typeof menuItems>);

    // Sort categories based on predefined order
    const sortedCategories = Object.keys(grouped).sort((a, b) => {
        const indexA = categoryOrder.indexOf(a);
        const indexB = categoryOrder.indexOf(b);
        if (indexA === -1) return 1;
        if (indexB === -1) return -1;
        return indexA - indexB;
    });

    return (
        <main className="min-h-screen bg-surface text-black">
            <Navbar />

            {/* Menu Header */}
            <header id="hero" className="pt-32 pb-16 px-4 bg-black text-white text-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-yellow-400 via-transparent to-transparent" />
                <div className="relative z-10 max-w-3xl mx-auto">
                    <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">
                        Authentic Halal
                    </span>
                    <h1 className="text-5xl md:text-7xl font-bold font-heading mb-6">Our Menu</h1>
                    <p className="text-gray-300 text-lg md:text-xl">
                        Locally sourced ingredients, traditional spices, and 100% Zabiha Halal meats cooked to perfection.
                    </p>
                </div>
            </header>

            {/* Menu Content */}
            <div className="container mx-auto px-4 py-20 max-w-5xl">
                {sortedCategories.map((category) => (
                    <section key={category} className="mb-20">
                        <div className="flex items-center gap-6 mb-12">
                            <h2 className="text-4xl md:text-5xl font-bold font-heading text-black shrink-0">
                                {category}
                            </h2>
                            <div className="h-px bg-gray-300 flex-1 border-gray-300" />
                        </div>

                        <div className="grid md:grid-cols-2 gap-x-12 gap-y-10">
                            {grouped[category].map((item) => (
                                <div key={item.id} className="group">
                                    <div className="flex justify-between items-baseline mb-2 gap-4">
                                        <h3 className="text-xl md:text-2xl font-bold font-heading text-gray-900 group-hover:text-primary transition-colors">
                                            {item.name}
                                        </h3>
                                        <div className="flex-1 border-b-2 border-dotted border-gray-300 relative -top-2 mx-4" />
                                        <span className="text-xl md:text-2xl font-bold text-gray-900 shrink-0">
                                            {item.price}
                                        </span>
                                    </div>
                                    <p className="text-gray-600 text-sm md:text-base pr-12 leading-relaxed">
                                        {item.desc}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>
                ))}
            </div>

            <Footer />
        </main>
    );
}
