"use client";

import { UtensilsCrossed } from "lucide-react";

export const CTA = () => {
    return (
        <section className="py-20 px-4">
            <div className="container mx-auto">
                <div className="bg-primary rounded-3xl p-8 sm:p-12 md:p-20 text-center relative overflow-hidden shadow-2xl">
                    {/* Background Pattern */}
                    <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-black via-transparent to-transparent" />

                    <div className="relative z-10">
                        <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold font-heading text-black mb-6">
                            Hungry? Let Us Serve You Today!
                        </h2>
                        <p className="text-black/80 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-10 font-bold">
                            Order online for pickup or delivery and taste the magic of fresh, authentic ingredients.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button className="px-8 py-4 bg-black text-white font-bold rounded-2xl hover:bg-gray-900 transition-transform hover:scale-105 shadow-xl flex items-center justify-center gap-2">
                                <UtensilsCrossed size={20} />
                                Order Now
                            </button>
                            <button className="px-8 py-4 bg-white text-black font-bold rounded-2xl hover:bg-gray-100 transition-transform hover:scale-105 shadow-xl">
                                Catering Inquiry
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
