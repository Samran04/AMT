"use client";

import { motion } from "framer-motion";
import { Instagram } from "lucide-react";

import { galleryImages } from "@/lib/data";

export const Gallery = () => {
    return (
        <section className="py-20 bg-transparent">
            <div className="container mx-auto px-4 text-center mb-12">
                <h2 className="text-3xl sm:text-4xl font-bold font-heading mb-4 text-black">Follow Us <span className="text-primary">@AsifsMeltingPot</span></h2>
                <p className="text-gray-600 mb-8 text-sm sm:text-base">Share your moments with us! Tag us to be featured.</p>
                <button className="inline-flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-bold shadow-lg hover:shadow-xl transition-transform hover:-translate-y-1">
                    <Instagram size={20} />
                    Follow on Instagram
                </button>
            </div>

            <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4 px-4">
                {galleryImages.map((src, index) => (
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
