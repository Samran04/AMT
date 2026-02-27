"use client";

import { motion } from "framer-motion";
import { ArrowRight, UtensilsCrossed, MapPin } from "lucide-react";

interface HeroProps {
    title?: string;
    subtext?: string;
}

export const Hero = ({ title, subtext }: HeroProps) => {
    return (
        <section id="hero" className="relative h-screen w-full overflow-hidden flex items-center justify-center text-center">
            {/* Background YouTube Video */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-black/50 z-10" />
                <iframe
                    className="absolute top-1/2 left-1/2 w-[177.77vh] h-[56.25vw] min-w-[100vw] min-h-[100vh] -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                    src="https://www.youtube.com/embed/xPPLbEFbCAo?autoplay=1&mute=1&loop=1&playlist=xPPLbEFbCAo&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1"
                    title="Hero Background Video"
                    frameBorder="0"
                    allow="autoplay; encrypted-media"
                />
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
                    className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold font-heading text-white leading-tight mb-6 drop-shadow-lg px-4"
                >
                    {title ? title.split('\n').map((line, i) => <span key={i}>{line}<br /></span>) : (
                        <>Halal Comfort Food <br /><span className="text-primary italic">Indo-Mediterranean Bowls</span></>
                    )}
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="text-base sm:text-lg md:text-xl text-gray-100 max-w-2xl mb-10 leading-relaxed drop-shadow-md px-4 whitespace-pre-line"
                >
                    {subtext || "Experience the fusion of bold spices and fresh ingredients.\nFrom sizzling grills to hearty bowls, we bring you the taste of home."}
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
