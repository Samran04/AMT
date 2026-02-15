"use client";

import { motion } from "framer-motion";
import { Instagram } from "lucide-react";

const images = [
    "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?q=80&w=600&auto=format&fit=crop",
];

export const Gallery = () => {
    return (
        <section className="py-20 bg-transparent">
            <div className="container mx-auto px-4 text-center mb-12">
                <h2 className="text-4xl font-bold font-heading mb-4 text-black">Follow Us <span className="text-primary">@HalalBowlHouse</span></h2>
                <p className="text-gray-600 mb-8">Share your moments with us! Tag us to be featured.</p>
                <button className="inline-flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-bold shadow-lg hover:shadow-xl transition-transform hover:-translate-y-1">
                    <Instagram size={20} />
                    Follow on Instagram
                </button>
            </div>

            <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4 px-4">
                {images.map((src, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="break-inside-avoid rounded-2xl overflow-hidden shadow-md group relative cursor-pointer"
                    >
                        <img src={src} alt="Gallery" className="w-full h-auto transition-transform duration-500 group-hover:scale-110" />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                            <Instagram className="text-white" size={32} />
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};
