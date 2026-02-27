"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

type ChefSpecial = {
    id: number;
    name: string;
    image: string;
    desc: string;
};

export function ChefCollection({ specials }: { specials: ChefSpecial[] }) {
    return (
        <section className="py-20 bg-transparent text-black overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-12">
                    <span className="text-primary font-bold tracking-wider uppercase text-xs sm:text-sm">Exclusive Collection</span>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading mt-2">
                        Chef&apos;s <span className="text-primary">Curated</span> Menu
                    </h2>
                </div>

                <div className="flex overflow-x-auto pb-8 gap-4 sm:gap-6 snap-x hide-scrollbar -mx-4 px-4">
                    {specials.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="min-w-[260px] sm:min-w-[280px] md:min-w-[350px] snap-start relative group cursor-pointer flex-shrink-0"
                        >
                            <div className="h-[400px] rounded-3xl overflow-hidden relative shadow-md">
                                <div
                                    className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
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

                <button className="mx-auto mt-6 flex items-center gap-2 text-primary text-sm font-bold hover:text-black transition-colors">
                    View Full Menu <ArrowRight size={16} />
                </button>
            </div>
        </section>
    );
}
