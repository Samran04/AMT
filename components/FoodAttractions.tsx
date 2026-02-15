"use client";

import { motion } from "framer-motion";
import { Plus } from "lucide-react";

const signatureItems = [
    {
        id: 1,
        name: "Mediterranean Chicken Bowl",
        price: "$14.99",
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1000&auto=format&fit=crop",
        description: "Grilled chicken, quinoa, hummus, tzatziki, and fresh veggies.",
        isBestSeller: true,
    },
    {
        id: 2,
        name: "Spicy Lamb Wrap",
        price: "$12.99",
        image: "https://images.unsplash.com/photo-1619860860774-1e7e17c0cb09?q=80&w=1000&auto=format&fit=crop",
        description: "Slow-cooked lamb, harissa mayo, pickled onions in soft pita.",
        isBestSeller: true,
    },
    {
        id: 3,
        name: "Indo-Spice Rice Platter",
        price: "$16.50",
        image: "https://images.unsplash.com/photo-1603133872878-684f508d5162?q=80&w=1000&auto=format&fit=crop",
        description: "Basmati rice, tandoori skewers, mint chutney, and salad.",
        isBestSeller: true,
    },
    {
        id: 4,
        name: "Falafel & Hummus Box",
        price: "$11.99",
        image: "https://images.unsplash.com/photo-1593001874117-c99c800e3eb7?q=80&w=1000&auto=format&fit=crop",
        description: "Crispy falafel, creamy hummus, tabouleh, and pita bread.",
        isBestSeller: false,
    },
];

export const FoodAttractions = () => {
    return (
        <section className="py-20 px-4 bg-transparent">
            <div className="container mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4 text-black">
                        Our Signature <span className="text-primary text-gradient">Dishes</span>
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Discover the flavors that define us. Fresh ingredients, authentic spices, and made with love.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {signatureItems.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-200 hover:border-primary/50"
                        >
                            <div className="relative h-64 overflow-hidden">
                                <div
                                    className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                                    style={{ backgroundImage: `url(${item.image})` }}
                                />
                                {item.isBestSeller && (
                                    <span className="absolute top-4 left-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                                        🔥 Best Seller
                                    </span>
                                )}
                                <button className="absolute bottom-4 right-4 bg-white text-black p-3 rounded-full shadow-lg opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-primary hover:text-white">
                                    <Plus size={20} />
                                </button>
                            </div>

                            <div className="p-6">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-xl font-bold font-heading text-gray-900 group-hover:text-primary transition-colors">
                                        {item.name}
                                    </h3>
                                    <span className="text-lg font-bold text-primary">{item.price}</span>
                                </div>
                                <p className="text-gray-600 text-sm line-clamp-2 mb-4">
                                    {item.description}
                                </p>
                                <button className="w-full py-2 rounded-xl border border-gray-200 text-primary font-bold hover:bg-primary hover:text-black transition-colors">
                                    Add to Cart
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
