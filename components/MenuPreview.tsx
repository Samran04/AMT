"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

import { menuCategories as categories, menuItems } from "@/lib/data";

export const MenuPreview = () => {
    const [activeTab, setActiveTab] = useState("Chicken");

    return (
        <section id="menu" className="py-20 bg-transparent">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <span className="text-primary font-semibold uppercase tracking-widest text-sm">Explore Our Menu</span>
                    <h2 className="text-4xl font-bold font-heading mt-2 text-black">Delicious <span className="text-primary text-gradient">Options</span></h2>
                </div>

                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveTab(category)}
                            className={cn(
                                "px-6 py-2 rounded-full text-lg font-medium transition-all duration-300",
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
                            {menuItems[activeTab as keyof typeof menuItems].map((item, idx) => (
                                <div key={idx} className="flex gap-4 border-b border-gray-200 pb-4 hover:bg-white/50 p-4 rounded-xl transition-colors">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-20 h-20 rounded-lg object-cover shadow-sm"
                                    />
                                    <div className="flex-1">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h4 className="text-xl font-bold font-heading text-gray-900">{item.name}</h4>
                                                <p className="text-gray-600 text-sm mt-1">{item.desc}</p>
                                            </div>
                                            <span className="text-lg font-bold text-primary ml-4">{item.price}</span>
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
};
