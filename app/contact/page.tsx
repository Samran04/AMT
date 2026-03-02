import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export const metadata = {
    title: "Contact & Location - Asif's Melting Pot",
    description: "Visit us for an authentic dining experience. Find our location, hours of operation, and contact information.",
};

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-surface text-black">
            <Navbar />

            {/* Header Section */}
            <header id="hero" className="pt-32 pb-16 px-4 bg-black text-white text-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-yellow-400 via-transparent to-transparent" />
                <div className="relative z-10 max-w-3xl mx-auto">
                    <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">
                        Get in Touch
                    </span>
                    <h1 className="text-5xl md:text-7xl font-bold font-heading mb-6">Contact Us</h1>
                    <p className="text-gray-300 text-lg md:text-xl">
                        We're here to answer any questions and assist you with your dining experience.
                    </p>
                </div>
            </header>

            {/* Split Content Section */}
            <section className="py-24 px-4 container mx-auto max-w-6xl">
                <div className="grid lg:grid-cols-2 gap-16">

                    {/* Left: Info Cards */}
                    <div className="space-y-8">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-8">Visit Asif's Melting Pot</h2>
                            <p className="text-gray-600 mb-10 leading-relaxed text-lg">
                                Located in the heart of Flavor Town, we offer convenient parking and a vibrant atmosphere. Join us for lunch, dinner, or your special events.
                            </p>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-6">
                            {/* Location Box */}
                            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl relative overflow-hidden group hover:-translate-y-1 transition-transform">
                                <div className="absolute top-0 right-0 p-4 opacity-5 bg-black group-hover:bg-primary transition-colors rounded-bl-full" />
                                <MapPin className="text-primary mb-6" size={36} />
                                <h3 className="text-xl font-bold font-heading mb-2">Location</h3>
                                <p className="text-gray-500 font-medium">123 Foodie Lane</p>
                                <p className="text-gray-500 font-medium mb-4">Flavor Town, FT 90210</p>
                                <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="text-primary font-bold text-sm hover:underline">Get Directions &rarr;</a>
                            </div>

                            {/* Contact Box */}
                            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl relative overflow-hidden group hover:-translate-y-1 transition-transform">
                                <Phone className="text-primary mb-6" size={36} />
                                <h3 className="text-xl font-bold font-heading mb-2">Contact</h3>
                                <p className="text-gray-500 font-medium mb-1">(555) 123-4567</p>
                                <p className="text-gray-500 font-medium mb-4 truncate" title="hello@asifsmeetingpoint.com">hello@asifsmeeting...com</p>
                                <a href="tel:5551234567" className="text-primary font-bold text-sm hover:underline">Call Now &rarr;</a>
                            </div>
                        </div>

                        {/* Hours Box */}
                        <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 shadow-sm mt-6">
                            <div className="flex items-center gap-4 mb-6">
                                <Clock className="text-primary" size={28} />
                                <h3 className="text-2xl font-bold font-heading">Hours of Operation</h3>
                            </div>
                            <ul className="space-y-4 text-gray-700 font-medium">
                                <li className="flex justify-between items-center border-b border-gray-200 pb-2">
                                    <span>Monday - Thursday</span>
                                    <span>11:00 AM - 10:00 PM</span>
                                </li>
                                <li className="flex justify-between items-center border-b border-gray-200 pb-2 font-bold text-black">
                                    <span>Friday - Saturday</span>
                                    <span>11:00 AM - 11:00 PM</span>
                                </li>
                                <li className="flex justify-between items-center pb-2">
                                    <span>Sunday</span>
                                    <span>12:00 PM - 9:30 PM</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Right: Map */}
                    <div className="w-full h-full min-h-[500px] rounded-3xl overflow-hidden shadow-2xl relative border-4 border-white">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d102005.10174092572!2d-86.85876356779435!3d36.18683141103639!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8864ec3213eb903d%3A0x7d3fb9d0a1e9daa0!2sNashville%2C%20TN!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen={true}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            className="absolute inset-0"
                            title="Restaurant Location Map"
                        />
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
