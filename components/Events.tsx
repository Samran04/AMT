"use client";

import { motion } from "framer-motion";
import { Calendar, Music } from "lucide-react";

export const Events = () => {
    return (
        <section className="py-20 bg-transparent">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold font-heading mb-4 text-black">Happening <span className="text-primary text-gradient">Now</span></h2>
                    <p className="text-gray-600">Join us for special events and exclusive offers.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    <motion.div
                        whileHover={{ y: -5 }}
                        className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 flex flex-col md:flex-row gap-6 items-center"
                    >
                        <div className="bg-primary/10 p-4 rounded-2xl">
                            <Music size={40} className="text-primary" />
                        </div>
                        <div>
                            <span className="bg-black text-white text-xs font-bold px-2 py-1 rounded mb-2 inline-block">Every Friday</span>
                            <h3 className="text-2xl font-bold font-heading mb-2 text-black">Live Oud Music Night</h3>
                            <p className="text-gray-600 mb-4">Enjoy traditional tunes while you dine. Reserve your table early!</p>
                            <button className="text-primary font-bold hover:underline">Reserve Table →</button>
                        </div>
                    </motion.div>

                    <motion.div
                        whileHover={{ y: -5 }}
                        className="bg-gradient-to-br from-primary/20 to-transparent rounded-3xl p-8 shadow-sm border border-primary/20 flex flex-col md:flex-row gap-6 items-center"
                    >
                        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                            <Calendar size={40} className="text-primary" />
                        </div>
                        <div>
                            <span className="bg-primary text-black text-xs font-bold px-2 py-1 rounded mb-2 inline-block">Limited Time</span>
                            <h3 className="text-2xl font-bold font-heading mb-2 text-black">Ramadan Special Buffet</h3>
                            <p className="text-gray-700 mb-4">All-you-can-eat Iftar menu with dates, soup, and grills.</p>
                            <button className="text-black font-bold hover:underline">View Menu →</button>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
