"use client";

import Image from "next/image";
import { CheckCircle } from "lucide-react";

interface AboutUsProps {
    aboutText?: string;
}

export const AboutUs = ({ aboutText }: AboutUsProps) => {
    return (
        <section id="about" className="py-20 bg-transparent overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

                    {/* Image Side */}
                    <div className="w-full lg:w-1/2 relative">
                        <div className="relative rounded-3xl overflow-hidden shadow-2xl h-[300px] sm:h-[400px] lg:h-[500px]">
                            <div
                                className="w-full h-full bg-cover bg-center"
                                style={{ backgroundImage: "url('/images/about-us.jpg')" }}
                            />
                        </div>
                        <div className="absolute -bottom-10 -right-10 bg-primary p-8 rounded-3xl shadow-xl hidden md:block">
                            <p className="text-4xl font-bold font-heading text-black">15+</p>
                            <p className="font-semibold text-black/80">Years of<br />Experience</p>
                        </div>
                    </div>

                    {/* Text Side */}
                    <div className="w-full lg:w-1/2 text-center lg:text-left">
                        <span className="text-primary font-bold tracking-wider uppercase text-xs sm:text-sm">Our Story</span>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading mt-2 mb-6 text-black">
                            More Than Just <span className="text-primary text-gradient">Food</span>
                        </h2>
                        {aboutText ? (
                            <div className="text-gray-600 text-base sm:text-lg mb-8 leading-relaxed whitespace-pre-line">
                                {aboutText}
                            </div>
                        ) : (
                            <>
                                <p className="text-gray-600 text-base sm:text-lg mb-6 leading-relaxed">
                                    At Asif&apos;s Melting Pot, we believe in the power of good food to bring people together.
                                    Our journey started in a small kitchen with a big dream: to serve authentic, 100% Halal comfort food that doesn't compromise on flavor.
                                </p>
                                <p className="text-gray-600 mb-8">
                                    Every bowl is crafted with passion, using locally sourced ingredients and traditional spices passed down through generations.
                                </p>
                            </>
                        )}

                        <div className="space-y-4 mb-8">
                            <div className="flex items-center justify-center lg:justify-start gap-3">
                                <CheckCircle className="text-primary" />
                                <span className="font-semibold text-gray-800">100% Zabiha Halal Meat</span>
                            </div>
                            <div className="flex items-center justify-center lg:justify-start gap-3">
                                <CheckCircle className="text-primary" />
                                <span className="font-semibold text-gray-800">Farm-Fresh Vegetables</span>
                            </div>
                            <div className="flex items-center justify-center lg:justify-start gap-3">
                                <CheckCircle className="text-primary" />
                                <span className="font-semibold text-gray-800">No Artificial Preservatives</span>
                            </div>
                        </div>

                        <button className="px-8 py-3 bg-primary text-black font-bold rounded-full hover:bg-white transition-colors shadow-lg">
                            Read Our Full Story
                        </button>
                    </div>

                </div>
            </div>
        </section>
    );
};
