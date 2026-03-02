import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Check, Users, Clock, MapPin } from "lucide-react";

export const metadata = {
    title: "Private Events & Catering - Asif's Melting Pot",
    description: "Host your next corporate event, wedding reception, or family gathering at Asif's Melting Pot.",
};

export default function EventsPage() {
    return (
        <main className="min-h-screen bg-surface text-black">
            <Navbar />

            {/* Hero Section */}
            <header id="hero" className="relative pt-32 pb-24 px-4 overflow-hidden min-h-[50vh] flex items-center justify-center text-center">
                <div className="absolute inset-0 z-0">
                    <img
                        src="/images/event-hero.jpg"
                        alt="Lavish dining setup"
                        className="w-full h-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px] z-10" />
                </div>

                <div className="relative z-20 max-w-4xl mx-auto text-white mt-12">
                    <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">
                        Celebrate with Us
                    </span>
                    <h1 className="text-5xl md:text-7xl font-bold font-heading mb-6 drop-shadow-xl">
                        Private Events <br className="hidden md:block" /> & Catering
                    </h1>
                    <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto drop-shadow-md">
                        From intimate gatherings to grand celebrations, our dedicated team will ensure your event is unforgettable with our signature Halal comfort food.
                    </p>
                </div>
            </header>

            {/* Event Spaces Section */}
            <section className="py-24 px-4">
                <div className="container mx-auto max-w-6xl">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4 text-black">Our Spaces</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">Discover the perfect setting for your next occasion. We offer semi-private and fully private room buyouts.</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-12">
                        {/* Space 1 */}
                        <div className="group rounded-3xl overflow-hidden shadow-lg bg-white border border-gray-100 pb-8 transition-transform hover:-translate-y-2">
                            <div className="h-64 overflow-hidden">
                                <img src="/images/private-room.jpg" alt="The Spice Room" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                            </div>
                            <div className="px-8 mt-8">
                                <h3 className="text-3xl font-bold font-heading text-black mb-4">The Spice Room</h3>
                                <p className="text-gray-600 mb-6">An intimate, enclosed dining space perfect for family reunions, rehearsal dinners, and executive meetings. Features warm ambient lighting and custom artwork.</p>
                                <ul className="space-y-3 mb-6">
                                    <li className="flex items-center gap-3 text-sm text-gray-700 font-medium">
                                        <Users className="text-primary" size={18} /> Up to 40 seated guests
                                    </li>
                                    <li className="flex items-center gap-3 text-sm text-gray-700 font-medium">
                                        <Clock className="text-primary" size={18} /> 3-hour dedicated block
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {/* Space 2 */}
                        <div className="group rounded-3xl overflow-hidden shadow-lg bg-white border border-gray-100 pb-8 transition-transform hover:-translate-y-2">
                            <div className="h-64 overflow-hidden">
                                <img src="/images/main-dining.jpg" alt="Main Dining Buyout" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                            </div>
                            <div className="px-8 mt-8">
                                <h3 className="text-3xl font-bold font-heading text-black mb-4">Full Restaurant Buyout</h3>
                                <p className="text-gray-600 mb-6">Take over the entire restaurant for large-scale celebrations. Ideal for wedding receptions, milestone birthdays, and corporate holiday parties.</p>
                                <ul className="space-y-3 mb-6">
                                    <li className="flex items-center gap-3 text-sm text-gray-700 font-medium">
                                        <Users className="text-primary" size={18} /> Up to 150 seated guests
                                    </li>
                                    <li className="flex items-center gap-3 text-sm text-gray-700 font-medium">
                                        <Clock className="text-primary" size={18} /> Full evening availability
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Inquiry Form Section */}
            <section className="py-24 px-4 bg-gray-50 border-t border-gray-100">
                <div className="container mx-auto max-w-4xl">
                    <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-gray-100">
                        <div className="text-center mb-10">
                            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4 text-black">Event Inquiry</h2>
                            <p className="text-gray-600">Fill out the form below and our events coordinator will be in touch within 24 hours.</p>
                        </div>

                        <form className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">First Name</label>
                                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" placeholder="John" />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Last Name</label>
                                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" placeholder="Doe" />
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                                    <input type="email" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" placeholder="john@example.com" />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number</label>
                                    <input type="tel" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" placeholder="(555) 123-4567" />
                                </div>
                            </div>

                            <div className="grid md:grid-cols-3 gap-6">
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Event Date</label>
                                    <input type="date" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Guest Count</label>
                                    <input type="number" min="10" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" placeholder="40" />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Event Type</label>
                                    <select className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all bg-white">
                                        <option>Corporate Dinner</option>
                                        <option>Wedding Reception</option>
                                        <option>Birthday Party</option>
                                        <option>Catering Delivery</option>
                                        <option>Other</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Additional Details</label>
                                <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none" placeholder="Tell us about any specific requirements or dietary restrictions..."></textarea>
                            </div>

                            <div className="text-center pt-4">
                                <button type="button" className="inline-block px-10 py-4 bg-black text-white font-bold rounded-full hover:bg-gray-900 transition-transform hover:scale-105 shadow-xl">
                                    Submit Inquiry
                                </button>
                                <p className="text-xs text-gray-500 mt-4">*This form is for illustrative purposes. No actual data is collected during this demo.</p>
                            </div>
                        </form>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
