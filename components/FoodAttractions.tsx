"use client";

import { motion } from "framer-motion";
import { Plus } from "lucide-react";

import { signatureItems } from "@/lib/data";

export const FoodAttractions = () => {
    return (
        <section className="py-20 px-4 bg-transparent">
            <div className="container mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4 text-black">
                        Our Signature <span className="text-primary text-gradient">Dishes</span>
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Discover the flavors that define us. Fresh ingredients, authentic spices, and made with love.
                    </p>
                </div>

                <div className="flex flex-wrap justify-center gap-8">
                    {signatureItems.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-200 hover:border-primary/50 w-full md:w-[calc(50%-2rem)] lg:w-[calc(25%-2rem)] max-w-sm"
                        >
                            <div className="relative h-64 overflow-hidden">
                                <div
                                    className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                                    style={{ backgroundImage: `url(${item.image})` }}
                                />
                                {item.isBestSeller && (
                                    <span className="absolute top-4 left-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                                        🔥 Best Seller
                                    </span>
                                )}
                                <button className="absolute bottom-4 right-4 bg-white text-black p-3 rounded-full shadow-lg opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-primary hover:text-white">
                                    <Plus size={20} />
                                </button>
                            </div>

                            <div className="p-6">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-xl font-bold font-heading text-gray-900 group-hover:text-primary transition-colors">
                                        {item.name}
                                    </h3>
                                    <span className="text-lg font-bold text-primary">{item.price}</span>
                                </div>
                                <p className="text-gray-600 text-sm line-clamp-2 mb-4">
                                    {item.description}
                                </p>
                                <button className="w-full py-2 rounded-xl border border-gray-200 text-primary font-bold hover:bg-primary hover:text-black transition-colors">
                                    Add to Cart
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
