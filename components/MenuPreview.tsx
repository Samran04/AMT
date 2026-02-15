"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const categories = ["Bowls", "Wraps", "Grills", "Drinks"];

const menuItems = {
    Bowls: [
        { name: "Mediterranean Chicken Bowl", price: "$14.99", desc: "Grilled chicken, quinoa, veggies, tzatziki." },
        { name: "Falafel Humm-Bowl", price: "$12.99", desc: "Crispy falafel, hummus, tabouleh, olives." },
        { name: "Spicy Beef Keema Bowl", price: "$15.50", desc: "Minced beef, basmati rice, fried egg, chili." },
    ],
    Wraps: [
        { name: "Chicken Shawarma Wrap", price: "$11.50", desc: "Garlic sauce, pickles, fries inside." },
        { name: "Lamb Kofta Wrap", price: "$12.99", desc: "Spiced lamb, onions, parsley, tahini." },
    ],
    Grills: [
        { name: "Mix Grill Platter", price: "$24.99", desc: "Chicken, lamb, beef skewers with sides." },
        { name: "Peri-Peri Chicken", price: "$18.50", desc: "Half chicken, spicy marinade, coleslaw." },
    ],
    Drinks: [
        { name: "Mango Lassi", price: "$5.50", desc: "Yogurt, mango pulp, cardamom." },
        { name: "Mint Lemonade", price: "$4.50", desc: "Fresh lemon, mint leaves, crushed ice." },
    ],
};

export const MenuPreview = () => {
    const [activeTab, setActiveTab] = useState("Bowls");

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
                                <div key={idx} className="flex justify-between items-start border-b border-gray-200 pb-4 hover:bg-white/50 p-4 rounded-xl transition-colors">
                                    <div>
                                        <h4 className="text-xl font-bold font-heading text-gray-900">{item.name}</h4>
                                        <p className="text-gray-600 text-sm mt-1">{item.desc}</p>
                                    </div>
                                    <span className="text-lg font-bold text-primary">{item.price}</span>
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
