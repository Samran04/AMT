import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Calendar, Users, Clock } from "lucide-react";

export const metadata = {
    title: "Table Reservations - Asif's Melting Pot",
    description: "Book a table and enjoy our authentic Halal dishes in an elegant, vibrant setting.",
};

export default function ReservationsPage() {
    return (
        <main className="min-h-screen bg-surface text-black">
            <Navbar />

            {/* Content Section */}
            <div className="pt-32 pb-24 px-4 container mx-auto flex flex-col items-center">

                <div className="text-center mb-12 max-w-2xl mx-auto">
                    <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">
                        Join Us
                    </span>
                    <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6">
                        Book a Table
                    </h1>
                    <p className="text-gray-600 text-lg">
                        We look forward to serving you. Please select your party size, date, and preferred time to reserve your table.
                    </p>
                </div>

                {/* Reservation Widget */}
                <div className="w-full max-w-4xl bg-white shadow-2xl rounded-3xl p-8 md:p-12 border border-gray-100 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

                    <form className="relative z-10 flex flex-col gap-8">
                        <div className="grid md:grid-cols-3 gap-6">

                            {/* Party Size */}
                            <div className="space-y-2">
                                <label className="flex items-center gap-2 text-sm font-bold text-gray-700">
                                    <Users size={16} className="text-primary" />
                                    Party Size
                                </label>
                                <select className="w-full px-4 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all bg-white text-lg">
                                    <option>2 People</option>
                                    <option>3 People</option>
                                    <option>4 People</option>
                                    <option>5 People</option>
                                    <option>6 People</option>
                                    <option>7+ People (Call Us)</option>
                                </select>
                            </div>

                            {/* Date */}
                            <div className="space-y-2">
                                <label className="flex items-center gap-2 text-sm font-bold text-gray-700">
                                    <Calendar size={16} className="text-primary" />
                                    Date
                                </label>
                                <input
                                    type="date"
                                    className="w-full px-4 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all bg-white text-lg"
                                    defaultValue={new Date().toISOString().split('T')[0]}
                                />
                            </div>

                            {/* Time */}
                            <div className="space-y-2">
                                <label className="flex items-center gap-2 text-sm font-bold text-gray-700">
                                    <Clock size={16} className="text-primary" />
                                    Time
                                </label>
                                <select className="w-full px-4 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all bg-white text-lg">
                                    <optgroup label="Lunch">
                                        <option>11:30 AM</option>
                                        <option>12:00 PM</option>
                                        <option>12:30 PM</option>
                                        <option>1:00 PM</option>
                                    </optgroup>
                                    <optgroup label="Dinner">
                                        <option>5:30 PM</option>
                                        <option>6:00 PM</option>
                                        <option>6:30 PM</option>
                                        <option>7:00 PM</option>
                                        <option>7:30 PM</option>
                                        <option>8:00 PM</option>
                                    </optgroup>
                                </select>
                            </div>
                        </div>

                        <div className="text-center pt-6 pb-2">
                            <button type="button" className="px-12 py-4 bg-primary text-black font-bold text-lg rounded-full hover:bg-yellow-500 transition-transform hover:scale-105 shadow-[0_0_20px_rgba(250,204,21,0.4)]">
                                Find a Table
                            </button>
                        </div>
                    </form>
                </div>

                <div className="mt-16 grid md:grid-cols-2 gap-8 w-full max-w-4xl text-center md:text-left">
                    <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
                        <h3 className="text-xl font-bold font-heading mb-3">Large Parties</h3>
                        <p className="text-sm text-gray-600 mb-4">For parties of 7 or more, please contact the restaurant directly so we can accommodate your group appropriately.</p>
                        <a href="tel:5551234567" className="text-primary font-bold hover:underline">Call (555) 123-4567</a>
                    </div>
                    <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
                        <h3 className="text-xl font-bold font-heading mb-3">Reservation Policy</h3>
                        <p className="text-sm text-gray-600 mb-4">We hold reservations for 15 minutes past the booked time. Please let us know if you expect to arrive late.</p>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}
