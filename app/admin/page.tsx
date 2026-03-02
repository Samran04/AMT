import { prisma } from "@/lib/prisma";
import {
    updateHomePage,
    createMenuItem, updateMenuItem, deleteMenuItem,
    createChefSpecial, updateChefSpecial, deleteChefSpecial,
    createEvent, updateEvent, deleteEvent,
    approveTestimonial, deleteTestimonial, adminSignOut,
    createSignatureDish, updateSignatureDish, deleteSignatureDish,
    createBlogPost, updateBlogPost, deleteBlogPost,
} from "./actions";

const MENU_CATEGORIES = ["Chicken", "Beef", "Fish", "Salad", "Sides", "Drinks", "Specials"];

export default async function AdminPanel({
    searchParams,
}: {
    searchParams: Promise<{ tab?: string; category?: string }>
}) {
    const params = await searchParams;
    const activeTab = params.tab || "menu";
    const activeCategory = params.category || "Chicken";

    const [content, menuItems, chefSpecials, events, pendingTestimonials, approvedTestimonials, signatureDishes, blogPosts] = await Promise.all([
        prisma.homePageContext.findUnique({ where: { id: 1 } }),
        prisma.menuItem.findMany({ where: { category: activeCategory }, orderBy: { order: "asc" } }),
        prisma.chefSpecial.findMany({ orderBy: { order: "asc" } }),
        prisma.event.findMany({ orderBy: { order: "asc" } }),
        prisma.testimonial.findMany({ where: { status: "pending" }, orderBy: { createdAt: "desc" } }),
        prisma.testimonial.findMany({ where: { status: "approved" }, orderBy: { createdAt: "desc" } }),
        prisma.signatureDish.findMany({ orderBy: { order: "asc" } }),
        prisma.blogPost.findMany({ orderBy: { createdAt: "desc" } }),
    ]);

    return (
        <div className="min-h-screen bg-[#111827] text-white">
            {/* Top bar */}
            <header className="border-b border-white/10 bg-[#0f1623]/80 backdrop-blur-sm sticky top-0 z-10">
                <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-yellow-400 flex items-center justify-center">
                            <span className="text-black font-bold text-sm">A</span>
                        </div>
                        <div>
                            <p className="font-semibold text-white text-sm">Admin Panel</p>
                            <p className="text-xs text-gray-400">Asif&apos;s Melting Pot</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <a href="/" className="text-sm text-gray-400 hover:text-yellow-400 transition-colors">
                            ← View Live Site
                        </a>
                        <form action={adminSignOut}>
                            <button type="submit" className="text-sm bg-white/10 hover:bg-white/20 text-gray-300 px-3 py-1.5 rounded-lg transition-colors">
                                Sign Out
                            </button>
                        </form>
                    </div>
                </div>
            </header>

            {/* Tab Navigation */}
            <div className="border-b border-white/10 bg-[#0f1623]/50">
                <div className="max-w-6xl mx-auto px-6">
                    <nav className="flex gap-1">
                        {[
                            { id: "menu", label: "🍽️ Menu Items" },
                            { id: "signature", label: "⭐ Signature Dishes" },
                            { id: "chefs", label: "👨‍🍳 Chef Specials" },
                            { id: "events", label: "📅 Events" },
                            { id: "blogs", label: "📝 Blog Posts" },
                            { id: "testimonials", label: `❤️ Reviews ${pendingTestimonials.length > 0 ? `(${pendingTestimonials.length})` : ""}` },
                            { id: "general", label: "⚙️ General" },
                        ].map((tab) => (
                            <a
                                key={tab.id}
                                href={`/admin?tab=${tab.id}`}
                                className={`px-5 py-4 text-sm font-medium border-b-2 transition-colors ${activeTab === tab.id
                                    ? "border-yellow-400 text-yellow-400"
                                    : "border-transparent text-gray-400 hover:text-white"
                                    }`}
                            >
                                {tab.label}
                            </a>
                        ))}
                    </nav>
                </div>
            </div>

            <main className="max-w-6xl mx-auto px-6 py-10">

                {/* ── MENU ITEMS TAB ── */}
                {activeTab === "menu" && (
                    <div className="space-y-8">
                        {/* Category Tabs */}
                        <div className="flex flex-wrap gap-2">
                            {MENU_CATEGORIES.map((cat) => (
                                <a
                                    key={cat}
                                    href={`/admin?tab=menu&category=${cat}`}
                                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeCategory === cat
                                        ? "bg-yellow-400 text-black"
                                        : "bg-white/10 text-gray-300 hover:bg-white/20"
                                        }`}
                                >
                                    {cat}
                                </a>
                            ))}
                        </div>

                        {/* Add New Item Form */}
                        <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                            <h2 className="text-lg font-semibold mb-4 text-yellow-400">+ Add {activeCategory} Item</h2>
                            <form action={createMenuItem} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input type="hidden" name="category" value={activeCategory} />
                                <input name="name" placeholder="Item name" required
                                    className="bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder:text-gray-500 focus:outline-none focus:border-yellow-400" />
                                <input name="price" placeholder="Price (e.g. $12.99)" required
                                    className="bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder:text-gray-500 focus:outline-none focus:border-yellow-400" />
                                <textarea name="desc" placeholder="Description" rows={2}
                                    className="bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder:text-gray-500 focus:outline-none focus:border-yellow-400 md:col-span-2" />
                                <input name="image" placeholder="Image URL" required
                                    className="bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder:text-gray-500 focus:outline-none focus:border-yellow-400 md:col-span-2" />
                                <button type="submit"
                                    className="bg-yellow-400 hover:bg-yellow-300 text-black font-semibold px-6 py-2.5 rounded-lg transition-colors w-fit">
                                    Add Item
                                </button>
                            </form>
                        </div>

                        {/* Existing Items */}
                        <div className="space-y-3">
                            <h2 className="text-lg font-semibold text-gray-200">
                                {activeCategory} Items <span className="text-gray-500 text-sm font-normal">({menuItems.length})</span>
                            </h2>
                            {menuItems.length === 0 && (
                                <p className="text-gray-500 text-sm py-4">No items yet. Add one above.</p>
                            )}
                            {menuItems.map((item) => (
                                <div key={item.id} className="bg-white/5 border border-white/10 rounded-xl p-5">
                                    <div className="flex gap-4 items-start">
                                        <img src={item.image} alt={item.name}
                                            className="w-16 h-16 rounded-lg object-cover flex-shrink-0" />
                                        <div className="flex-1 min-w-0">
                                            <form action={updateMenuItem} className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                                <input type="hidden" name="id" value={item.id} />
                                                <input name="name" defaultValue={item.name} required
                                                    className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-yellow-400" />
                                                <input name="price" defaultValue={item.price} required
                                                    className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-yellow-400" />
                                                <textarea name="desc" defaultValue={item.desc} rows={2}
                                                    className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-yellow-400 md:col-span-2" />
                                                <input name="image" defaultValue={item.image}
                                                    className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-yellow-400 md:col-span-2" />
                                                <div className="flex gap-2 md:col-span-2">
                                                    <button type="submit"
                                                        className="bg-yellow-400 hover:bg-yellow-300 text-black text-sm font-semibold px-4 py-2 rounded-lg transition-colors">
                                                        Save
                                                    </button>
                                                </div>
                                            </form>
                                        </div>
                                        <form action={deleteMenuItem}>
                                            <input type="hidden" name="id" value={item.id} />
                                            <button type="submit"
                                                className="text-red-400 hover:text-red-300 text-sm px-3 py-2 rounded-lg hover:bg-red-400/10 transition-colors">
                                                Delete
                                            </button>
                                        </form>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* ── SIGNATURE DISHES TAB ── */}
                {activeTab === "signature" && (
                    <div className="space-y-8">
                        {/* Add Form */}
                        <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                            <h2 className="text-lg font-semibold mb-4 text-yellow-400">+ Add Signature Dish</h2>
                            <form action={createSignatureDish} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input name="name" placeholder="Dish name" required
                                    className="bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder:text-gray-500 focus:outline-none focus:border-yellow-400" />
                                <input name="price" placeholder="Price (e.g. $19.99)" required
                                    className="bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder:text-gray-500 focus:outline-none focus:border-yellow-400" />
                                <textarea name="description" placeholder="Description" rows={2} required
                                    className="bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder:text-gray-500 focus:outline-none focus:border-yellow-400 md:col-span-2" />
                                <input name="image" placeholder="Image URL" required
                                    className="bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder:text-gray-500 focus:outline-none focus:border-yellow-400 md:col-span-2" />
                                <label className="flex items-center gap-2 text-gray-300 text-sm cursor-pointer">
                                    <input type="checkbox" name="isBestSeller" className="w-4 h-4 accent-yellow-400" />
                                    🔥 Mark as Best Seller
                                </label>
                                <button type="submit"
                                    className="bg-yellow-400 hover:bg-yellow-300 text-black font-semibold px-6 py-2.5 rounded-lg transition-colors w-fit">
                                    Add Dish
                                </button>
                            </form>
                        </div>

                        {/* Existing Dishes */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {signatureDishes.map((dish) => (
                                <div key={dish.id} className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
                                    <div className="relative">
                                        <img src={dish.image} alt={dish.name} className="w-full h-40 object-cover" />
                                        {dish.isBestSeller && (
                                            <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                                                🔥 Best Seller
                                            </span>
                                        )}
                                    </div>
                                    <div className="p-4">
                                        <form action={updateSignatureDish} className="space-y-3">
                                            <input type="hidden" name="id" value={dish.id} />
                                            <input name="name" defaultValue={dish.name} required
                                                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-yellow-400" />
                                            <div className="grid grid-cols-2 gap-2">
                                                <input name="price" defaultValue={dish.price} required
                                                    className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-yellow-400" />
                                                <label className="flex items-center gap-2 text-gray-300 text-xs cursor-pointer">
                                                    <input type="checkbox" name="isBestSeller" defaultChecked={dish.isBestSeller} className="w-4 h-4 accent-yellow-400" />
                                                    Best Seller
                                                </label>
                                            </div>
                                            <textarea name="description" defaultValue={dish.description} rows={2}
                                                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-yellow-400" />
                                            <input name="image" defaultValue={dish.image}
                                                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-yellow-400" />
                                            <div className="flex gap-2">
                                                <button type="submit"
                                                    className="bg-yellow-400 hover:bg-yellow-300 text-black text-sm font-semibold px-4 py-2 rounded-lg transition-colors">
                                                    Save
                                                </button>
                                            </div>
                                        </form>
                                        <form action={deleteSignatureDish} className="mt-2">
                                            <input type="hidden" name="id" value={dish.id} />
                                            <button type="submit"
                                                className="text-red-400 hover:text-red-300 text-sm px-3 py-2 rounded-lg hover:bg-red-400/10 transition-colors w-full text-left">
                                                Delete
                                            </button>
                                        </form>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* ── CHEF SPECIALS TAB ── */}
                {activeTab === "chefs" && (
                    <div className="space-y-8">
                        {/* Add Form */}
                        <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                            <h2 className="text-lg font-semibold mb-4 text-yellow-400">+ Add Chef Special</h2>
                            <form action={createChefSpecial} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input name="name" placeholder="Dish name" required
                                    className="bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder:text-gray-500 focus:outline-none focus:border-yellow-400" />
                                <input name="desc" placeholder="Short description / price (e.g. Fri-Sat Only. $26.99)" required
                                    className="bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder:text-gray-500 focus:outline-none focus:border-yellow-400" />
                                <input name="image" placeholder="Image URL" required
                                    className="bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder:text-gray-500 focus:outline-none focus:border-yellow-400 md:col-span-2" />
                                <button type="submit"
                                    className="bg-yellow-400 hover:bg-yellow-300 text-black font-semibold px-6 py-2.5 rounded-lg transition-colors w-fit">
                                    Add Special
                                </button>
                            </form>
                        </div>

                        {/* Existing Chef Specials */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {chefSpecials.map((special) => (
                                <div key={special.id} className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
                                    <img src={special.image} alt={special.name}
                                        className="w-full h-40 object-cover" />
                                    <div className="p-4">
                                        <form action={updateChefSpecial} className="space-y-3">
                                            <input type="hidden" name="id" value={special.id} />
                                            <input name="name" defaultValue={special.name} required
                                                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-yellow-400" />
                                            <input name="desc" defaultValue={special.desc} required
                                                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-yellow-400" />
                                            <input name="image" defaultValue={special.image}
                                                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-yellow-400" />
                                            <div className="flex gap-2">
                                                <button type="submit"
                                                    className="bg-yellow-400 hover:bg-yellow-300 text-black text-sm font-semibold px-4 py-2 rounded-lg transition-colors">
                                                    Save
                                                </button>
                                            </div>
                                        </form>
                                        <form action={deleteChefSpecial} className="mt-2">
                                            <input type="hidden" name="id" value={special.id} />
                                            <button type="submit"
                                                className="text-red-400 hover:text-red-300 text-sm px-3 py-2 rounded-lg hover:bg-red-400/10 transition-colors w-full text-left">
                                                Delete
                                            </button>
                                        </form>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* ── EVENTS TAB ── */}
                {activeTab === "events" && (
                    <div className="space-y-8">
                        {/* Add Form */}
                        <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                            <h2 className="text-lg font-semibold mb-4 text-yellow-400">+ Add Event</h2>
                            <form action={createEvent} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input name="title" placeholder="Event title" required
                                    className="bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder:text-gray-500 focus:outline-none focus:border-yellow-400" />
                                <input name="badge" placeholder='Badge text (e.g. "Every Friday")' required
                                    className="bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder:text-gray-500 focus:outline-none focus:border-yellow-400" />
                                <textarea name="desc" placeholder="Event description" rows={3} required
                                    className="bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder:text-gray-500 focus:outline-none focus:border-yellow-400 md:col-span-2" />
                                <div className="flex gap-4">
                                    <select name="icon"
                                        className="bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-yellow-400">
                                        <option value="calendar">📅 Calendar</option>
                                        <option value="music">🎵 Music</option>
                                    </select>
                                    <input name="ctaLabel" placeholder="Button label (e.g. Reserve Table)" required
                                        className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder:text-gray-500 focus:outline-none focus:border-yellow-400" />
                                </div>
                                <button type="submit"
                                    className="bg-yellow-400 hover:bg-yellow-300 text-black font-semibold px-6 py-2.5 rounded-lg transition-colors w-fit">
                                    Add Event
                                </button>
                            </form>
                        </div>

                        {/* Existing Events */}
                        <div className="space-y-4">
                            {events.map((event) => (
                                <div key={event.id} className="bg-white/5 border border-white/10 rounded-xl p-5">
                                    <form action={updateEvent} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <input type="hidden" name="id" value={event.id} />
                                        <input name="title" defaultValue={event.title} required
                                            className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-yellow-400" />
                                        <input name="badge" defaultValue={event.badge} required
                                            className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-yellow-400" />
                                        <textarea name="desc" defaultValue={event.desc} rows={2} required
                                            className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-yellow-400 md:col-span-2" />
                                        <div className="flex gap-3">
                                            <select name="icon" defaultValue={event.icon}
                                                className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-yellow-400">
                                                <option value="calendar">📅 Calendar</option>
                                                <option value="music">🎵 Music</option>
                                            </select>
                                            <input name="ctaLabel" defaultValue={event.ctaLabel} required
                                                className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-yellow-400" />
                                        </div>
                                        <div className="flex gap-2 md:col-span-2">
                                            <button type="submit"
                                                className="bg-yellow-400 hover:bg-yellow-300 text-black text-sm font-semibold px-4 py-2 rounded-lg transition-colors">
                                                Save Changes
                                            </button>
                                        </div>
                                    </form>
                                    <form action={deleteEvent} className="mt-2">
                                        <input type="hidden" name="id" value={event.id} />
                                        <button type="submit"
                                            className="text-red-400 hover:text-red-300 text-sm px-3 py-2 rounded-lg hover:bg-red-400/10 transition-colors">
                                            Delete Event
                                        </button>
                                    </form>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* ── TESTIMONIALS TAB ── */}
                {activeTab === "testimonials" && (
                    <div className="space-y-8">
                        {/* Pending Reviews */}
                        <div>
                            <h2 className="text-xl font-semibold text-white mb-4">
                                Pending Reviews
                                {pendingTestimonials.length > 0 && (
                                    <span className="ml-2 bg-yellow-400 text-black text-xs font-bold px-2 py-0.5 rounded-full">
                                        {pendingTestimonials.length}
                                    </span>
                                )}
                            </h2>
                            {pendingTestimonials.length === 0 ? (
                                <p className="text-gray-500 text-sm py-4">No pending reviews. ✅</p>
                            ) : (
                                <div className="space-y-3">
                                    {pendingTestimonials.map((review) => (
                                        <div key={review.id} className="bg-yellow-400/5 border border-yellow-400/20 rounded-xl p-5 flex gap-4 items-start">
                                            <div className="w-10 h-10 rounded-full bg-yellow-400 flex items-center justify-center flex-shrink-0">
                                                <span className="font-bold text-black">{review.name.charAt(0)}</span>
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <span className="font-semibold text-white">{review.name}</span>
                                                    <span className="text-yellow-400 text-sm">{"★".repeat(review.rating)}</span>
                                                </div>
                                                <p className="text-gray-300 text-sm">&quot;{review.text}&quot;</p>
                                                <p className="text-gray-600 text-xs mt-1">{new Date(review.createdAt).toLocaleDateString()}</p>
                                            </div>
                                            <div className="flex gap-2 flex-shrink-0">
                                                <form action={approveTestimonial}>
                                                    <input type="hidden" name="id" value={review.id} />
                                                    <button type="submit" className="bg-green-500 hover:bg-green-400 text-white text-sm font-semibold px-3 py-1.5 rounded-lg transition-colors">
                                                        Approve
                                                    </button>
                                                </form>
                                                <form action={deleteTestimonial}>
                                                    <input type="hidden" name="id" value={review.id} />
                                                    <button type="submit" className="text-red-400 hover:text-red-300 text-sm px-3 py-1.5 rounded-lg hover:bg-red-400/10 transition-colors">
                                                        Reject
                                                    </button>
                                                </form>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Approved Reviews */}
                        <div>
                            <h2 className="text-xl font-semibold text-white mb-4">
                                Live Reviews <span className="text-gray-500 text-sm font-normal">({approvedTestimonials.length})</span>
                            </h2>
                            <div className="space-y-3">
                                {approvedTestimonials.map((review) => (
                                    <div key={review.id} className="bg-white/5 border border-white/10 rounded-xl p-5 flex gap-4 items-start">
                                        <div className="w-10 h-10 rounded-full bg-gray-600 flex items-center justify-center flex-shrink-0">
                                            <span className="font-bold text-white">{review.name.charAt(0)}</span>
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className="font-semibold text-white">{review.name}</span>
                                                <span className="text-yellow-400 text-sm">{"★".repeat(review.rating)}</span>
                                            </div>
                                            <p className="text-gray-400 text-sm">&quot;{review.text}&quot;</p>
                                        </div>
                                        <form action={deleteTestimonial}>
                                            <input type="hidden" name="id" value={review.id} />
                                            <button type="submit" className="text-red-400 hover:text-red-300 text-sm px-3 py-1.5 rounded-lg hover:bg-red-400/10 transition-colors">
                                                Remove
                                            </button>
                                        </form>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* ── GENERAL TAB ── */}
                {activeTab === "general" && (
                    <div className="max-w-2xl space-y-6">
                        <div>
                            <h1 className="text-2xl font-bold text-white mb-1">General Settings</h1>
                            <p className="text-gray-400 text-sm">Edit the hero section and about text.</p>
                        </div>

                        <form action={updateHomePage} className="space-y-6">
                            <div className="bg-white/5 border border-white/10 rounded-xl p-6 space-y-4">
                                <h2 className="text-lg font-semibold text-white">Hero Section</h2>
                                <div className="space-y-2">
                                    <label className="text-gray-300 text-sm font-medium block">Hero Title</label>
                                    <input name="heroTitle" defaultValue={content?.heroTitle || "Halal Comfort Food"} required
                                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-yellow-400" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-gray-300 text-sm font-medium block">Hero Subtext</label>
                                    <textarea name="heroSubtext" defaultValue={content?.heroSubtext || ""} rows={3} required
                                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-yellow-400" />
                                </div>
                            </div>
                            <div className="bg-white/5 border border-white/10 rounded-xl p-6 space-y-4">
                                <h2 className="text-lg font-semibold text-white">About Section</h2>
                                <div className="space-y-2">
                                    <label className="text-gray-300 text-sm font-medium block">About Text</label>
                                    <textarea name="aboutText" defaultValue={content?.aboutText || ""} rows={5}
                                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-yellow-400"
                                        placeholder="Write about your restaurant..." />
                                </div>
                            </div>
                            <button type="submit"
                                className="bg-yellow-400 hover:bg-yellow-300 text-black font-semibold px-8 py-3 rounded-lg transition-colors">
                                Save Changes
                            </button>
                        </form>
                    </div>
                )}

                {/* ── BLOG POSTS TAB ── */}
                {activeTab === "blogs" && (
                    <div className="space-y-8">
                        {/* Add Form */}
                        <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                            <h2 className="text-lg font-semibold mb-4 text-yellow-400">+ Add Blog Post</h2>
                            <form action={createBlogPost} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input name="title" placeholder="Blog Title" required
                                    className="bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder:text-gray-500 focus:outline-none focus:border-yellow-400" />
                                <input name="date" placeholder="Date (e.g. Feb 10, 2026)" required
                                    className="bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder:text-gray-500 focus:outline-none focus:border-yellow-400" />
                                <textarea name="excerpt" placeholder="Excerpt / Intro text" rows={2} required
                                    className="bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder:text-gray-500 focus:outline-none focus:border-yellow-400 md:col-span-2" />
                                <input name="image" placeholder="Image URL" required
                                    className="bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder:text-gray-500 focus:outline-none focus:border-yellow-400 md:col-span-2" />
                                <button type="submit"
                                    className="bg-yellow-400 hover:bg-yellow-300 text-black font-semibold px-6 py-2.5 rounded-lg transition-colors w-fit">
                                    Add Blog Post
                                </button>
                            </form>
                        </div>

                        {/* Existing Posts */}
                        <div className="space-y-3">
                            {blogPosts.map((post) => (
                                <div key={post.id} className="bg-white/5 border border-white/10 rounded-xl p-5">
                                    <div className="flex gap-4 items-start">
                                        <img src={post.image} alt={post.title}
                                            className="w-20 h-20 rounded-lg object-cover flex-shrink-0" />
                                        <div className="flex-1 min-w-0">
                                            <form action={updateBlogPost} className="grid grid-cols-1 gap-3">
                                                <input type="hidden" name="id" value={post.id} />
                                                <div className="grid grid-cols-2 gap-2">
                                                    <input name="title" defaultValue={post.title} required
                                                        className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-yellow-400" />
                                                    <input name="date" defaultValue={post.date} required
                                                        className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-yellow-400" />
                                                </div>
                                                <textarea name="excerpt" defaultValue={post.excerpt} rows={2}
                                                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-yellow-400" />
                                                <input name="image" defaultValue={post.image}
                                                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-yellow-400" />
                                                <div className="flex gap-2">
                                                    <button type="submit"
                                                        className="bg-yellow-400 hover:bg-yellow-300 text-black text-sm font-semibold px-4 py-2 rounded-lg transition-colors">
                                                        Save
                                                    </button>
                                                </div>
                                            </form>
                                        </div>
                                        <form action={deleteBlogPost}>
                                            <input type="hidden" name="id" value={post.id} />
                                            <button type="submit"
                                                className="text-red-400 hover:text-red-300 text-sm px-3 py-2 rounded-lg hover:bg-red-400/10 transition-colors">
                                                Delete
                                            </button>
                                        </form>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
