"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

type Testimonial = {
    id: number;
    name: string;
    text: string;
    rating: number;
};

export function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
    const displayList = testimonials.length > 0 ? testimonials : [];

    return (
        <section className="py-20 bg-transparent overflow-hidden">
            <div className="container mx-auto px-4 mb-12 text-center text-black">
                <h2 className="text-3xl sm:text-4xl font-bold font-heading mb-4">
                    What Our Customers <span className="text-primary">Say</span>
                </h2>
                <div className="flex items-center justify-center gap-2 text-yellow-500 text-lg sm:text-xl font-bold">
                    <span className="text-black">4.9</span>
                    <div className="flex">
                        {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" />)}
                    </div>
                    <span className="text-gray-600 text-xs sm:text-sm font-normal">({displayList.length}+ Reviews)</span>
                </div>
            </div>

            {displayList.length === 0 ? (
                <p className="text-center text-gray-400 text-sm">No reviews yet. Be the first!</p>
            ) : (
                <div className="relative w-full overflow-hidden">
                    {/* Gradient masks */}
                    <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-gray-50 to-transparent z-10 pointer-events-none" />
                    <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-gray-50 to-transparent z-10 pointer-events-none" />

                    <div className="flex w-max animate-marquee gap-6 px-4">
                        {[...displayList, ...displayList].map((item, idx) => (
                            <div
                                key={idx}
                                className="w-[280px] sm:w-[340px] md:w-[400px] bg-white border border-gray-100 p-6 sm:p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex-shrink-0"
                            >
                                <div className="flex gap-1 text-yellow-400 mb-4">
                                    {[...Array(item.rating)].map((_, i) => (
                                        <Star key={i} size={16} fill="currentColor" />
                                    ))}
                                </div>
                                <p className="text-gray-600 italic mb-6">&quot;{item.text}&quot;</p>
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-full bg-yellow-400 flex items-center justify-center flex-shrink-0">
                                        <span className="font-bold text-black text-lg">
                                            {item.name.charAt(0).toUpperCase()}
                                        </span>
                                    </div>
                                    <span className="font-bold text-gray-900">{item.name}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </section>
    );
}
