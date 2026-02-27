import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    // Clear existing and re-seed
    await prisma.signatureDish.deleteMany()

    await prisma.signatureDish.createMany({
        data: [
            {
                name: 'Brisket (1/2 lbs) with Gravy',
                price: '$19.99',
                image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80',
                description: 'Served with Gravy & Country Mashed Potatoes.',
                isBestSeller: true,
                order: 1,
            },
            {
                name: 'Fried Chicken',
                price: '$9.99',
                image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=800&q=80',
                description: 'Crispy fried chicken served with Fries.',
                isBestSeller: true,
                order: 2,
            },
            {
                name: "Surf 'n Turf Pasta Alfredo",
                price: '$19.99',
                image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&q=80',
                description: 'Grilled Chicken & Shrimp served with Garlic-Basil Bread.',
                isBestSeller: true,
                order: 3,
            },
            {
                name: 'Nasi Goreng',
                price: '$12.99',
                image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800&q=80',
                description: 'Traditional fried rice. Chicken +$3, Beef +$4, Shrimp +$4.',
                isBestSeller: true,
                order: 4,
            },
        ],
    })

    console.log('✅ Seeded 4 signature dishes successfully!')
}

main()
    .catch(console.error)
    .finally(() => prisma.$disconnect())
