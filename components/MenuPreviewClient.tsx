"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

type MenuItem = {
    id: number;
    category: string;
    name: string;
    price: string;
    desc: string;
    image: string;
    order: number;
};

type Props = {
    categories: string[];
    menuItems: Record<string, MenuItem[]>;
};

export default function MenuPreviewClient({ categories, menuItems }: Props) {
    const [activeTab, setActiveTab] = useState(categories[0] || "Chicken");
    const items = menuItems[activeTab] || [];

    return (
        <section id="menu" className="py-20 bg-transparent">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <span className="text-primary font-semibold uppercase tracking-widest text-xs sm:text-sm">Explore Our Menu</span>
                    <h2 className="text-3xl sm:text-4xl font-bold font-heading mt-2 text-black">
                        Delicious <span className="text-primary text-gradient">Options</span>
                    </h2>
                </div>

                <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-12 px-2">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveTab(category)}
                            className={cn(
                                "px-4 sm:px-6 py-2 rounded-full text-sm sm:text-lg font-medium transition-all duration-300",
                                activeTab === category
                                    ? "bg-primary text-black shadow-lg scale-105"
                                    : "bg-white text-gray-600 hover:bg-gray-100 hover:text-black border border-gray-200"
                            )}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                <div className="max-w-4xl mx-auto min-h-[400px]">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.3 }}
                            className="grid md:grid-cols-2 gap-6"
                        >
                            {items.map((item) => (
                                <div key={item.id} className="flex gap-3 sm:gap-4 border-b border-gray-200 pb-4 hover:bg-white/50 p-3 sm:p-4 rounded-xl transition-colors">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg object-cover shadow-sm flex-shrink-0"
                                    />
                                    <div className="flex-1 min-w-0">
                                        <div className="flex justify-between items-start gap-2">
                                            <div className="flex-1 min-w-0">
                                                <h4 className="text-base sm:text-xl font-bold font-heading text-gray-900 truncate">{item.name}</h4>
                                                <p className="text-gray-600 text-xs sm:text-sm mt-1 line-clamp-2">{item.desc}</p>
                                            </div>
                                            <span className="text-base sm:text-lg font-bold text-primary whitespace-nowrap">{item.price}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    </AnimatePresence>

                    <div className="text-center mt-12">
                        <button className="px-8 py-3 border-2 border-black text-black font-bold rounded-full hover:bg-black hover:text-white transition-all uppercase tracking-wide">
                            View Full Menu
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
