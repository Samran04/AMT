"use client";

import { motion } from "framer-motion";
import { ArrowRight, UtensilsCrossed, MapPin } from "lucide-react";

export const Hero = () => {
    return (
        <section className="relative h-screen w-full overflow-hidden flex items-center justify-center text-center">
            {/* Background Video/Image Placeholder */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/30 z-10" />
                {/* Placeholder for video - using a warm food-like gradient or image for now */}
                <div
                    className="w-full h-full bg-cover bg-center"
                    style={{
                        backgroundImage: "url('https://images.unsplash.com/photo-1543353071-10c8ba85a904?q=80&w=1920&auto=format&fit=crop')",
                        backgroundPosition: "center"
                    }}
                />
                {/* If video is available:
        <video autoPlay loop muted playsInline className="w-full h-full object-cover">
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
        */}
            </div>

            <div className="relative z-20 px-4 max-w-5xl mx-auto flex flex-col items-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="inline-block py-1 px-3 rounded-full bg-yellow-400/90 text-black font-semibold text-sm mb-6 shadow-glow">
                        ★ Authentic Halal Kitchen
                    </span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="text-5xl md:text-7xl font-bold font-heading text-white leading-tight mb-6 drop-shadow-lg"
                >
                    Halal Comfort Food <br />
                    <span className="text-primary italic">Indo-Mediterranean Bowls</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="text-lg md:text-xl text-gray-100 max-w-2xl mb-10 leading-relaxed drop-shadow-md"
                >
                    Experience the fusion of bold spices and fresh ingredients.
                    From sizzling grills to hearty bowls, we bring you the taste of home.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
                >
                    <button className="w-full sm:w-auto px-8 py-4 bg-primary text-black font-bold rounded-2xl hover:bg-primary-hover transition-transform hover:scale-105 shadow-xl flex items-center justify-center gap-2">
                        <UtensilsCrossed size={20} />
                        Order Online
                    </button>
                    <button className="w-full sm:w-auto px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold rounded-2xl hover:bg-white/20 transition-transform hover:scale-105 flex items-center justify-center gap-2">
                        <MapPin size={20} />
                        Get Directions
                    </button>
                </motion.div>
            </div>

            {/* Decorative Gradient Bottom */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
        </section>
    );
};
