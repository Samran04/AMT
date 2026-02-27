"use client";

import { motion } from "framer-motion";
import { Calendar, Music } from "lucide-react";

type Event = {
    id: number;
    title: string;
    badge: string;
    desc: string;
    icon: string;
    ctaLabel: string;
};

export function Events({ events }: { events: Event[] }) {
    return (
        <section className="py-20 bg-transparent">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl font-bold font-heading mb-4 text-black">
                        Happening <span className="text-primary text-gradient">Now</span>
                    </h2>
                    <p className="text-gray-600 text-sm sm:text-base">Join us for special events and exclusive offers.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto">
                    {events.map((event, index) => (
                        <motion.div
                            key={event.id}
                            whileHover={{ y: -5 }}
                            className={
                                index % 2 === 0
                                    ? "bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4 sm:gap-6 items-center"
                                    : "bg-gradient-to-br from-primary/20 to-transparent rounded-3xl p-8 shadow-sm border border-primary/20 flex flex-col md:flex-row gap-6 items-center"
                            }
                        >
                            <div className={index % 2 === 0 ? "bg-primary/10 p-4 rounded-2xl" : "bg-white p-4 rounded-2xl shadow-sm border border-gray-100"}>
                                {event.icon === "music" ? (
                                    <Music size={40} className="text-primary" />
                                ) : (
                                    <Calendar size={40} className="text-primary" />
                                )}
                            </div>
                            <div>
                                <span className={`text-xs font-bold px-2 py-1 rounded mb-2 inline-block ${index % 2 === 0 ? "bg-black text-white" : "bg-primary text-black"}`}>
                                    {event.badge}
                                </span>
                                <h3 className="text-2xl font-bold font-heading mb-2 text-black">{event.title}</h3>
                                <p className="text-gray-600 mb-4">{event.desc}</p>
                                <button className={`font-bold hover:underline ${index % 2 === 0 ? "text-primary" : "text-black"}`}>
                                    {event.ctaLabel} →
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
