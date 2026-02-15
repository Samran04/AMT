"use client";

import { useRef, useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
    {
        id: 1,
        name: "Sarah Jenkins",
        text: "The best Halal food I've had in the city! The chicken bowl is basically a hug in a bowl.",
        rating: 5,
    },
    {
        id: 2,
        name: "Ahmed Khan",
        text: "Finally, a place that serves authentic flavors. The lamb wraps are incredible.",
        rating: 5,
    },
    {
        id: 3,
        name: "Emily Chen",
        text: "Great vibe, amazing food, and super friendly staff. Highly recommend for lunch!",
        rating: 5,
    },
    {
        id: 4,
        name: "Michael Ross",
        text: "The portions are huge for the price. Quality is top-notch every single time.",
        rating: 5,
    },
    {
        id: 5,
        name: "Layla Hassan",
        text: "Love the atmosphere. It's clean, modern, and the food presentation is beautiful.",
        rating: 5,
    },
];

export const Testimonials = () => {

    return (
        <section className="py-20 bg-transparent overflow-hidden">
            <div className="container mx-auto px-4 mb-12 text-center text-black">
                <h2 className="text-4xl font-bold font-heading mb-4">What Our Customers <span className="text-primary">Say</span></h2>
                <div className="flex items-center justify-center gap-2 text-yellow-500 text-xl font-bold">
                    <span className="text-black">4.9</span>
                    <div className="flex"><Star fill="currentColor" /><Star fill="currentColor" /><Star fill="currentColor" /><Star fill="currentColor" /><Star fill="currentColor" /></div>
                    <span className="text-gray-600 text-sm font-normal">(1,200+ Reviews)</span>
                </div>
            </div>

            <div className="relative w-full">
                <div className="flex overflow-hidden relative">
                    {/* Gradient masks */}
                    <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-gray-100/50 to-transparent z-10 pointer-events-none" />
                    <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-gray-100/50 to-transparent z-10 pointer-events-none" />

                    <motion.div
                        className="flex gap-6 px-4"
                        animate={{ x: ["0%", "-50%"] }}
                        transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
                    >
                        {[...testimonials, ...testimonials].map((item, idx) => (
                            <div
                                key={idx}
                                className="min-w-[300px] md:min-w-[400px] bg-white border border-gray-100 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
                            >
                                <div className="flex gap-1 text-yellow-400 mb-4">
                                    {[...Array(item.rating)].map((_, i) => (
                                        <Star key={i} size={16} fill="currentColor" />
                                    ))}
                                </div>
                                <p className="text-gray-600 italic mb-6">"{item.text}"</p>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-orange-500 flex items-center justify-center font-bold text-black">
                                        {item.name.charAt(0)}
                                    </div>
                                    <span className="font-bold text-gray-900">{item.name}</span>
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
