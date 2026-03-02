"use client";

import Link from "next/link";
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail, ArrowUp } from "lucide-react";

export const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer className="bg-black text-white pt-20 pb-10">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 mb-16">

                    {/* Brand */}
                    <div>
                        <Link href="/" className="block mb-6 w-40 h-20 sm:w-48 sm:h-24 relative">
                            <img src="/logo-1.svg" alt="Asif's Melting Pot" className="w-full h-full object-contain object-left" />
                        </Link>
                        <p className="text-gray-300 mb-6">
                            Authentic Halal comfort food, bringing the flavors of the Mediterranean and India to your bowl.
                        </p>
                        {/* Halal Certification Badge */}
                        <div className="flex items-center gap-3 bg-green-900/30 border border-green-500/30 rounded-lg p-3 mb-6">
                            <div className="bg-green-500 rounded-full p-2">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-green-400 font-bold text-sm">100% Halal Certified</p>
                                <p className="text-gray-400 text-xs">Zabiha Halal Meat</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary hover:text-black transition-colors">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary hover:text-black transition-colors">
                                <Facebook size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary hover:text-black transition-colors">
                                <Twitter size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-xl font-bold font-heading mb-6">Quick Links</h4>
                        <ul className="space-y-4 text-gray-300">
                            <li><Link href="/menu" className="hover:text-primary transition-colors">Our Menu</Link></li>
                            <li><Link href="/events" className="hover:text-primary transition-colors">Private Events</Link></li>
                            <li><Link href="/reservations" className="hover:text-primary transition-colors">Reservations</Link></li>
                            <li><Link href="/about" className="hover:text-primary transition-colors">Our Story</Link></li>
                            <li><Link href="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-xl font-bold font-heading mb-6">Contact Us</h4>
                        <ul className="space-y-4 text-gray-300">
                            <li className="flex items-start gap-3">
                                <MapPin className="text-primary mt-1 flex-shrink-0" size={20} />
                                <span className="text-sm sm:text-base">123 Foodie Lane, <br />Flavor Town, FT 90210</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="text-primary" size={20} />
                                <span>+1 (555) 123-4567</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="text-primary" size={20} />
                                <span>hello@asifsmeetingpoint.com</span>
                            </li>
                        </ul>
                    </div>

                    {/* Opening Hours */}
                    <div>
                        <h4 className="text-xl font-bold font-heading mb-6">Opening Hours</h4>
                        <ul className="space-y-4 text-gray-300">
                            <li className="flex justify-between text-sm sm:text-base">
                                <span>Mon - Thu</span>
                                <span className="ml-2">11:00 AM - 10:00 PM</span>
                            </li>
                            <li className="flex justify-between text-white font-bold">
                                <span>Fri - Sat</span>
                                <span>11:00 AM - 11:00 PM</span>
                            </li>
                            <li className="flex justify-between">
                                <span>Sun</span>
                                <span>12:00 PM - 9:30 PM</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-sm">
                        © {new Date().getFullYear()} Asif&apos;s Melting Pot. All rights reserved.
                    </p>

                    <button
                        onClick={scrollToTop}
                        className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm"
                    >
                        Back to Top <ArrowUp size={16} />
                    </button>
                </div>
            </div>
        </footer>
    );
};
