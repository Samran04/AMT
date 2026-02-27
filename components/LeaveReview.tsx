"use client";

import { submitTestimonial } from "@/app/admin/actions";
import { useState } from "react";
import { Star } from "lucide-react";

export function LeaveReview() {
    const [rating, setRating] = useState(5);
    const [hover, setHover] = useState(0);
    const [submitted, setSubmitted] = useState(false);

    async function handleSubmit(formData: FormData) {
        formData.set("rating", String(rating));
        await submitTestimonial(formData);
        setSubmitted(true);
    }

    return (
        <section className="py-16 bg-transparent">
            <div className="container mx-auto px-4 max-w-xl">
                <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
                    {submitted ? (
                        <div className="text-center py-8">
                            <div className="w-16 h-16 rounded-full bg-yellow-400 flex items-center justify-center mx-auto mb-4">
                                <span className="text-2xl">🎉</span>
                            </div>
                            <h3 className="text-xl font-bold font-heading text-gray-900 mb-2">Thank You!</h3>
                            <p className="text-gray-600 text-sm">
                                Your review has been submitted and is awaiting approval. We appreciate your feedback!
                            </p>
                        </div>
                    ) : (
                        <>
                            <h2 className="text-2xl font-bold font-heading text-gray-900 mb-1">Leave a Review</h2>
                            <p className="text-gray-500 text-sm mb-6">Share your experience with us!</p>

                            <form action={handleSubmit} className="space-y-5">
                                {/* Star Rating */}
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">Your Rating</label>
                                    <div className="flex gap-2">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <button
                                                key={star}
                                                type="button"
                                                onClick={() => setRating(star)}
                                                onMouseEnter={() => setHover(star)}
                                                onMouseLeave={() => setHover(0)}
                                                className="focus:outline-none"
                                            >
                                                <Star
                                                    size={28}
                                                    className={`transition-colors ${star <= (hover || rating)
                                                            ? "text-yellow-400 fill-yellow-400"
                                                            : "text-gray-300"
                                                        }`}
                                                />
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Name */}
                                <div className="space-y-1">
                                    <label className="text-sm font-medium text-gray-700">Your Name</label>
                                    <input
                                        name="name"
                                        type="text"
                                        required
                                        placeholder="e.g. Ahmed Khan"
                                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent text-sm"
                                    />
                                </div>

                                {/* Review Text */}
                                <div className="space-y-1">
                                    <label className="text-sm font-medium text-gray-700">Your Review</label>
                                    <textarea
                                        name="text"
                                        required
                                        rows={4}
                                        placeholder="Tell us about your experience..."
                                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent text-sm resize-none"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-yellow-400 hover:bg-yellow-300 text-black font-semibold py-3 rounded-xl transition-colors"
                                >
                                    Submit Review
                                </button>
                            </form>
                        </>
                    )}
                </div>
            </div>
        </section>
    );
}
