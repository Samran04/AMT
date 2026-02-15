"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const posts = [
    {
        id: 1,
        title: "The Art of Spicing: Our Secret Blend",
        excerpt: "Discover the history behind the spices that make our bowls unforgettable.",
        date: "Feb 10, 2026",
        image: "https://images.unsplash.com/photo-1596567181373-c5aa70c99df1?q=80&w=800&auto=format&fit=crop",
    },
    {
        id: 2,
        title: "Why Halal Matters: Quality & Ethics",
        excerpt: "Understanding the importance of Zabiha Halal sourcing for better taste and health.",
        date: "Feb 05, 2026",
        image: "https://images.unsplash.com/photo-1606787366850-de6330128bfc?q=80&w=800&auto=format&fit=crop",
    },
    {
        id: 3,
        title: "Top 5 Pairings for Your Rice Bowl",
        excerpt: "From drinks to sides, here are the best ways to complete your meal.",
        date: "Jan 28, 2026",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=800&auto=format&fit=crop",
    },
];

export const BlogPreview = () => {
    return (
        <section className="py-20 bg-transparent">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                    <div>
                        <span className="text-primary font-bold tracking-wider uppercase text-sm">Our Blog</span>
                        <h2 className="text-4xl font-bold font-heading mt-2 text-black">
                            Stories from the <span className="text-primary text-gradient">Kitchen</span>
                        </h2>
                    </div>
                    <button className="hidden md:flex items-center gap-2 text-black font-bold hover:text-primary transition-colors group">
                        Read More Blogs <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {posts.map((post, idx) => (
                        <motion.div
                            key={post.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            viewport={{ once: true }}
                            className="group cursor-pointer bg-white p-4 rounded-3xl hover:shadow-xl transition-all border border-gray-100"
                        >
                            <div className="rounded-2xl overflow-hidden mb-6 h-56 shadow-sm">
                                <div
                                    className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                                    style={{ backgroundImage: `url(${post.image})` }}
                                />
                            </div>
                            <span className="text-gray-500 text-sm">{post.date}</span>
                            <h3 className="text-xl font-bold font-heading mt-2 mb-3 text-gray-900 group-hover:text-primary transition-colors">{post.title}</h3>
                            <p className="text-gray-600 line-clamp-2">{post.excerpt}</p>
                            <span className="inline-flex items-center gap-1 text-primary font-bold mt-4 text-sm">
                                Read Article <ArrowRight size={16} />
                            </span>
                        </motion.div>
                    ))}
                </div>

                <button className="md:hidden mt-8 w-full py-3 border border-gray-300 text-black rounded-xl font-bold hover:bg-gray-50">
                    Read More Blogs
                </button>
            </div>
        </section>
    );
};
