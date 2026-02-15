"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const chefSpecials = [
    {
        id: 1,
        name: "Chef's Lamb Shank",
        image: "https://images.unsplash.com/photo-1544025162-d7669d620cb2?q=80&w=1000&auto=format&fit=crop",
        desc: "Braised for 12 hours."
    },
    {
        id: 2,
        name: "Saffron Seafood Paella",
        image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?q=80&w=1000&auto=format&fit=crop",
        desc: "Fresh ocean catch."
    },
    {
        id: 3,
        name: "Truffle Mushroom Risotto",
        image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?q=80&w=1000&auto=format&fit=crop",
        desc: "Rich & creamy."
    },
    {
        id: 4,
        name: "Grilled Octopus",
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=1000&auto=format&fit=crop",
        desc: "Charred lemon sauce."
    },
];

export const ChefCollection = () => {
    return (
        <section className="py-20 bg-transparent text-black overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                    <div>
                        <span className="text-primary font-bold tracking-wider uppercase text-sm">Exclusive Collection</span>
                        <h2 className="text-4xl md:text-5xl font-bold font-heading mt-2">
                            Chef’s <span className="text-primary">Curated</span> Menu
                        </h2>
                    </div>
                    <button className="hidden md:flex items-center gap-2 text-primary hover:text-black transition-colors group">
                        View Full Menu <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>

                <div className="flex overflow-x-auto pb-8 gap-6 snap-x hide-scrollbar">
                    {chefSpecials.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="min-w-[280px] md:min-w-[350px] snap-start relative group cursor-pointer"
                        >
                            <div className="h-[400px] rounded-3xl overflow-hidden relative shadow-md">
                                <div
                                    className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110 opacity-100"
                                    style={{ backgroundImage: `url(${item.image})` }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90" />

                                <div className="absolute bottom-0 left-0 p-6 w-full text-white">
                                    <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                        <h3 className="text-2xl font-bold font-heading mb-1">{item.name}</h3>
                                        <p className="text-gray-200 text-sm mb-4">{item.desc}</p>
                                        <span className="text-primary text-sm font-bold flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                            Order Now <ArrowRight size={16} />
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <button className="md:hidden mt-6 flex items-center gap-2 text-primary text-sm font-bold">
                    View Full Menu <ArrowRight size={16} />
                </button>
            </div>
        </section>
    );
};
