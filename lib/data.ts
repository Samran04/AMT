export const signatureItems = [
    {
        id: 1,
        name: "Brisket (1/2 lbs) with Gravy",
        price: "$19.99",
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80",
        description: "Served with Gravy & Country Mashed Potatoes.",
        isBestSeller: true,
    },
    {
        id: 2,
        name: "Fried Chicken",
        price: "$9.99",
        image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=800&q=80",
        description: "Crispy fried chicken served with Fries.",
        isBestSeller: true,
    },
    {
        id: 3,
        name: "Surf 'n Turf Pasta Alfredo",
        price: "$19.99",
        image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&q=80",
        description: "Grilled Chicken & Shrimp served with Garlic-Basil Bread.",
        isBestSeller: true,
    },
    {
        id: 4,
        name: "Nasi Goreng",
        price: "$12.99",
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800&q=80",
        description: "Traditional fried rice. Chicken +$3, Beef +$4, Shrimp +$4.",
        isBestSeller: true,
    },
];

export const menuCategories = ["Chicken", "Beef", "Fish", "Salad", "Sides", "Drinks", "Specials"];

export const menuItems = {
    Chicken: [
        { name: "Fried Chicken served with Fries", price: "$9.99", desc: "Crispy fried chicken with golden fries.", image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400&q=80" },
        { name: "Grilled BBQ Chicken", price: "$12.99", desc: "With Gravy & Country Mashed Potatoes.", image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400&q=80" },
        { name: "Grilled Chicken Wrap", price: "$12.99", desc: "Lettuce, Tomato, Cucumber, Garlic Sauce, loaded with Fries.", image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&q=80" },
        { name: "Grilled Chicken Sub", price: "$12.99", desc: "Lettuce, Tomato, Cucumber, Garlic Sauce served with Fries.", image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&q=80" },
        { name: "Pasta Alfredo with Grilled Chicken", price: "$14.99", desc: "Served with Garlic-basil bread.", image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=400&q=80" },
    ],
    Beef: [
        { name: "Brisket (1/2 lbs)", price: "$19.99", desc: "With Gravy & Country Mashed Potatoes.", image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80" },
        { name: "Brisket Wrap", price: "$14.99", desc: "Lettuce, Tomato, Cucumber, Garlic Sauce with Fries.", image: "https://images.unsplash.com/photo-1623341214825-9f4f963727da?w=400&q=80" },
        { name: "Brisket Sub", price: "$14.99", desc: "Lettuce, Tomato, Cucumber, Garlic Sauce with Fries.", image: "https://images.unsplash.com/photo-1509722747041-616f39b57569?w=400&q=80" },
    ],
    Fish: [
        { name: "Classic Fish 'n Chip", price: "$14.99", desc: "With Homemade Tartar Sauce & Fries.", image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&q=80" },
        { name: "Fish Sub", price: "$14.99", desc: "With Homemade Tartar Sauce served with Fries.", image: "https://images.unsplash.com/photo-1625943553852-781c6dd46faa?w=400&q=80" },
        { name: "Surf 'n Turf Pasta Alfredo", price: "$19.99", desc: "Grilled Chicken & Shrimp. Served with Garlic-Basil Bread.", image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&q=80" },
    ],
    Salad: [
        { name: "Pasta Salad with Grilled Chicken", price: "$12.99", desc: "Fresh made pasta salad topped with grilled chicken.", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80" },
        { name: "Caesar Salad with Grilled Chicken", price: "$12.99", desc: "Crisp romaine, parmesan, croutons, and grilled chicken.", image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=400&q=80" },
    ],
    Sides: [
        { name: "Fries with homemade Spices", price: "$4.99", desc: "Golden fries tossed in our secret spice blend.", image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&q=80" },
        { name: "Country Mashed Potatoes", price: "$4.99", desc: "Creamy homemade mashed potatoes.", image: "https://images.unsplash.com/photo-1585505008861-a3f8c8e1f6e0?w=400&q=80" },
        { name: "Mac & Cheese", price: "$6.99", desc: "Rich and creamy macaroni and cheese.", image: "https://images.unsplash.com/photo-1543339494-b4cd4f7ba686?w=400&q=80" },
        { name: "Coleslaw", price: "$5.99", desc: "Fresh crunchy slaw.", image: "https://images.unsplash.com/photo-1625938145312-c3d5c1f4e45f?w=400&q=80" },
        { name: "Baked Beans", price: "$5.99", desc: "Sweet and savory baked beans.", image: "https://images.unsplash.com/photo-1589621316382-008455b857cd?w=400&q=80" },
        { name: "Rice Pilaf", price: "$5.99", desc: "Seasoned rice side dish.", image: "https://images.unsplash.com/photo-1516684732162-798a0062be99?w=400&q=80" },
        { name: "Caesar Salad", price: "$6.99", desc: "Small side Caesar salad.", image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&q=80" },
        { name: "House Salad", price: "$6.99", desc: "Fresh mixed greens garden salad.", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80" },
    ],
    Drinks: [
        { name: "Bottled Water", price: "$1.99", desc: "Chilled bottled water.", image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400&q=80" },
        { name: "Bottled Soda", price: "$2.79", desc: "Assorted soda flavors.", image: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=400&q=80" },
    ],
    Specials: [
        { name: "Nasi Goreng", price: "$12.99", desc: "Fri-Sat Only. Chicken +$3, Beef +$4, Shrimp +$4.", image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&q=80" },
        { name: "Dejon Crusted Lamb Racks", price: "$26.99", desc: "Fri-Sat Only. Tender crusted lamb racks.", image: "https://images.unsplash.com/photo-1574672280600-4accfa5b6f98?w=400&q=80" },
        { name: "Ribs Sub", price: "$26.99", desc: "Fri-Sat Only. With Toppings, Garlic Sauce served with Fries.", image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80" },
        { name: "Braised Beef Ribs with Gravy", price: "$26.99", desc: "Fri-Sat Only. Served with Country Mashed Potatoes.", image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=400&q=80" },
    ],
};

export const chefSpecials = [
    {
        id: 1,
        name: "Nasi Goreng",
        image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800&q=80",
        desc: "Fri-Sat Only. $12.99"
    },
    {
        id: 2,
        name: "Dejon Crusted Lamb Racks",
        image: "https://images.unsplash.com/photo-1574672280600-4accfa5b6f98?w=800&q=80",
        desc: "Fri-Sat Only. $26.99"
    },
    {
        id: 3,
        name: "Ribs Sub",
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80",
        desc: "Fri-Sat Only. $26.99"
    },
    {
        id: 4,
        name: "Braised Beef Ribs",
        image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=800&q=80",
        desc: "Fri-Sat Only. $26.99"
    },
];

export const testimonials = [
    {
        id: 1,
        name: "Sarah Jenkins",
        text: "The best Halal food I've had in the city! The chicken bowl is basically a hug in a bowl.",
        rating: 5,
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80",
    },
    {
        id: 2,
        name: "Ahmed Khan",
        text: "Finally, a place that serves authentic flavors. The lamb wraps are incredible.",
        rating: 5,
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80",
    },
    {
        id: 3,
        name: "Emily Chen",
        text: "Great vibe, amazing food, and super friendly staff. Highly recommend for lunch!",
        rating: 5,
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80",
    },
    {
        id: 4,
        name: "Michael Ross",
        text: "The portions are huge for the price. Quality is top-notch every single time.",
        rating: 5,
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&q=80",
    },
    {
        id: 5,
        name: "Layla Hassan",
        text: "Love the atmosphere. It's clean, modern, and the food presentation is beautiful.",
        rating: 5,
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&q=80",
    },
];

export const galleryImages = [
    "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80",
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80",
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80",
    "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80",
];

export const blogPosts = [
    {
        id: 1,
        title: "The Art of Spicing: Our Secret Blend",
        excerpt: "Discover the history behind the spices that make our bowls unforgettable.",
        date: "Feb 10, 2026",
        image: "https://images.unsplash.com/photo-1506368249639-73a05d6f6488?w=800&q=80",
    },
    {
        id: 2,
        title: "Why Halal Matters: Quality & Ethics",
        excerpt: "Understanding the importance of Zabiha Halal sourcing for better taste and health.",
        date: "Feb 05, 2026",
        image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=800&q=80",
    },
    {
        id: 3,
        title: "Top 5 Pairings for Your Rice Bowl",
        excerpt: "From drinks to sides, here are the best ways to complete your meal.",
        date: "Jan 28, 2026",
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80",
    },
];
