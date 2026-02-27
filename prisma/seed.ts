import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    console.log('⏳ Seeding database...')

    // ─── Menu Items ────────────────────────────────────────────────
    await prisma.menuItem.deleteMany()

    const menuData: { category: string; name: string; price: string; desc: string; image: string; order: number }[] = [
        // Chicken
        { category: 'Chicken', name: 'Fried Chicken served with Fries', price: '$9.99', desc: 'Crispy fried chicken with golden fries.', image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=400&q=80', order: 1 },
        { category: 'Chicken', name: 'Grilled BBQ Chicken', price: '$12.99', desc: 'With Gravy & Country Mashed Potatoes.', image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=400&q=80', order: 2 },
        { category: 'Chicken', name: 'Grilled Chicken Wrap', price: '$12.99', desc: 'Lettuce, Tomato, Cucumber, Garlic Sauce, loaded with Fries.', image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&q=80', order: 3 },
        { category: 'Chicken', name: 'Grilled Chicken Sub', price: '$12.99', desc: 'Lettuce, Tomato, Cucumber, Garlic Sauce served with Fries.', image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&q=80', order: 4 },
        { category: 'Chicken', name: 'Pasta Alfredo with Grilled Chicken', price: '$14.99', desc: 'Served with Garlic-basil bread.', image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=400&q=80', order: 5 },
        // Beef
        { category: 'Beef', name: 'Brisket (1/2 lbs)', price: '$19.99', desc: 'With Gravy & Country Mashed Potatoes.', image: 'https://images.unsplash.com/photo-1558030006-450675393462?w=400&q=80', order: 1 },
        { category: 'Beef', name: 'Brisket Wrap', price: '$14.99', desc: 'Lettuce, Tomato, Cucumber, Garlic Sauce with Fries.', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80', order: 2 },
        { category: 'Beef', name: 'Brisket Sub', price: '$14.99', desc: 'Lettuce, Tomato, Cucumber, Garlic Sauce with Fries.', image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&q=80', order: 3 },
        // Fish
        { category: 'Fish', name: "Classic Fish 'n Chip", price: '$14.99', desc: 'With Homemade Tartar Sauce & Fries.', image: 'https://images.unsplash.com/photo-1580959375944-0b7b9e9d9d6f?w=400&q=80', order: 1 },
        { category: 'Fish', name: 'Fish Sub', price: '$14.99', desc: 'With Homemade Tartar Sauce served with Fries.', image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&q=80', order: 2 },
        { category: 'Fish', name: "Surf 'n Turf Pasta Alfredo", price: '$19.99', desc: 'Grilled Chicken & Shrimp. Served with Garlic-Basil Bread.', image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=400&q=80', order: 3 },
        // Salad
        { category: 'Salad', name: 'Pasta Salad with Grilled Chicken', price: '$12.99', desc: 'Fresh made pasta salad topped with grilled chicken.', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80', order: 1 },
        { category: 'Salad', name: 'Caesar Salad with Grilled Chicken', price: '$12.99', desc: 'Crisp romaine, parmesan, croutons, and grilled chicken.', image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=400&q=80', order: 2 },
        // Sides
        { category: 'Sides', name: 'Fries with homemade Spices', price: '$4.99', desc: 'Golden fries tossed in our secret spice blend.', image: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?w=400&q=80', order: 1 },
        { category: 'Sides', name: 'Country Mashed Potatoes', price: '$4.99', desc: 'Creamy homemade mashed potatoes.', image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&q=80', order: 2 },
        { category: 'Sides', name: 'Mac & Cheese', price: '$6.99', desc: 'Rich and creamy macaroni and cheese.', image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&q=80', order: 3 },
        { category: 'Sides', name: 'Coleslaw', price: '$5.99', desc: 'Fresh crunchy slaw.', image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&q=80', order: 4 },
        { category: 'Sides', name: 'Baked Beans', price: '$5.99', desc: 'Sweet and savory baked beans.', image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&q=80', order: 5 },
        { category: 'Sides', name: 'Rice Pilaf', price: '$5.99', desc: 'Seasoned rice side dish.', image: 'https://images.unsplash.com/photo-1516684732162-798a0062be99?w=400&q=80', order: 6 },
        { category: 'Sides', name: 'Caesar Salad', price: '$6.99', desc: 'Small side Caesar salad.', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80', order: 7 },
        { category: 'Sides', name: 'House Salad', price: '$6.99', desc: 'Fresh mixed greens garden salad.', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80', order: 8 },
        // Drinks
        { category: 'Drinks', name: 'Bottled Water', price: '$1.99', desc: 'Chilled bottled water.', image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&q=80', order: 1 },
        { category: 'Drinks', name: 'Bottled Soda', price: '$2.79', desc: 'Assorted soda flavors.', image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&q=80', order: 2 },
        // Specials
        { category: 'Specials', name: 'Nasi Goreng', price: '$12.99', desc: 'Fri-Sat Only. Chicken +$3, Beef +$4, Shrimp +$4.', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&q=80', order: 1 },
        { category: 'Specials', name: 'Dejon Crusted Lamb Racks', price: '$26.99', desc: 'Fri-Sat Only. Tender crusted lamb racks.', image: 'https://images.unsplash.com/photo-1574672280600-4accfa5b6f98?w=400&q=80', order: 2 },
        { category: 'Specials', name: 'Ribs Sub', price: '$26.99', desc: 'Fri-Sat Only. With Toppings, Garlic Sauce served with Fries.', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80', order: 3 },
        { category: 'Specials', name: 'Braised Beef Ribs with Gravy', price: '$26.99', desc: 'Fri-Sat Only. Served with Country Mashed Potatoes.', image: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=400&q=80', order: 4 },
    ]

    await prisma.menuItem.createMany({ data: menuData })
    console.log(`✅ Seeded ${menuData.length} menu items`)

    // ─── Chef Specials ─────────────────────────────────────────────
    await prisma.chefSpecial.deleteMany()
    await prisma.chefSpecial.createMany({
        data: [
            { name: 'Nasi Goreng', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800&q=80', desc: 'Fri-Sat Only. $12.99', order: 1 },
            { name: 'Dejon Crusted Lamb Racks', image: 'https://images.unsplash.com/photo-1574672280600-4accfa5b6f98?w=800&q=80', desc: 'Fri-Sat Only. $26.99', order: 2 },
            { name: 'Ribs Sub', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80', desc: 'Fri-Sat Only. $26.99', order: 3 },
            { name: 'Braised Beef Ribs', image: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=800&q=80', desc: 'Fri-Sat Only. $26.99', order: 4 },
        ]
    })
    console.log('✅ Seeded 4 chef specials')

    // ─── Events ────────────────────────────────────────────────────
    await prisma.event.deleteMany()
    await prisma.event.createMany({
        data: [
            { title: 'Live Oud Music Night', badge: 'Every Friday', desc: 'Enjoy traditional tunes while you dine. Reserve your table early!', icon: 'music', ctaLabel: 'Reserve Table', order: 1 },
            { title: 'Ramadan Special Buffet', badge: 'Limited Time', desc: 'All-you-can-eat Iftar menu with dates, soup, and grills.', icon: 'calendar', ctaLabel: 'View Menu', order: 2 },
        ]
    })
    console.log('✅ Seeded 2 events')

    console.log('🎉 Seeding complete!')
}

main()
    .catch(console.error)
    .finally(() => prisma.$disconnect())
