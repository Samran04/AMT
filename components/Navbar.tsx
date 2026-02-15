"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";

// Helper for conditional classes since I haven't created lib/utils yet
function classNames(...classes: (string | undefined | null | false)[]) {
    return classes.filter(Boolean).join(" ");
}

export const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "Menu", href: "#menu" },
        { name: "Our Story", href: "#about" },
        { name: "Catering", href: "#catering" },
        { name: "Contact", href: "#contact" },
    ];

    return (
        <nav
            className={classNames(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                isScrolled
                    ? "bg-glass shadow-sm py-4"
                    : "bg-transparent py-6"
            )}
        >
            <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="text-2xl font-bold font-heading text-primary">
                    Halal Bowl House
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={classNames(
                                "text-sm font-medium transition-colors hover:text-primary",
                                isScrolled ? "text-gray-200" : "text-white/90 hover:text-white"
                            )}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <button className="bg-primary text-black px-6 py-2 rounded-full font-semibold hover:bg-white hover:text-black transition-transform hover:scale-105 shadow-[0_0_15px_rgba(250,204,21,0.5)] flex items-center gap-2">
                        <ShoppingBag size={18} />
                        Order Now
                    </button>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-primary"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && (
                <div className="absolute top-full left-0 right-0 bg-surface border-t border-white/10 shadow-lg p-4 md:hidden flex flex-col space-y-4">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-gray-200 font-medium hover:text-primary block py-2"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <button className="w-full bg-primary text-black px-6 py-3 rounded-xl font-semibold hover:bg-white transition-colors flex items-center justify-center gap-2">
                        <ShoppingBag size={18} />
                        Order Now
                    </button>
                </div>
            )}
        </nav>
    );
};
