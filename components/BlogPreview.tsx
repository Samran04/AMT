"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

type BlogPost = {
    id: number;
    title: string;
    excerpt: string;
    date: string;
    image: string;
    createdAt?: Date;
    updatedAt?: Date;
};

export const BlogPreview = ({ blogs }: { blogs: BlogPost[] }) => {
    return (
        <section className="py-20 bg-transparent">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <span className="text-primary font-bold tracking-wider uppercase text-xs sm:text-sm">Our Blog</span>
                    <h2 className="text-3xl sm:text-4xl font-bold font-heading mt-2 text-black">
                        Stories from the <span className="text-primary text-gradient">Kitchen</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
                    {blogs.map((post, idx) => (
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

                <button className="mx-auto mt-8 w-full md:w-auto px-8 py-3 border border-gray-300 text-black rounded-xl font-bold hover:bg-gray-50 flex items-center justify-center gap-2">
                    Read More Blogs <ArrowRight size={20} />
                </button>
            </div>
        </section>
    );
};
