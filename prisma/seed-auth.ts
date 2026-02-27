import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
    // Seed admin user
    const hashed = await bcrypt.hash('Admin123', 12)

    await prisma.adminUser.upsert({
        where: { username: 'Samran' },
        update: { password: hashed },
        create: {
            username: 'Samran',
            email: 'muhammadsamran04@gmail.com',
            password: hashed,
        },
    })

    console.log('✅ Admin user seeded: Samran / Admin123')

    // Seed some approved testimonials (existing hardcoded ones)
    const existing = await prisma.testimonial.count()
    if (existing === 0) {
        await prisma.testimonial.createMany({
            data: [
                { name: 'Sarah Jenkins', text: "The best Halal food I've had in the city! The chicken bowl is basically a hug in a bowl.", rating: 5, status: 'approved' },
                { name: 'Ahmed Khan', text: 'Finally, a place that serves authentic flavors. The lamb wraps are incredible.', rating: 5, status: 'approved' },
                { name: 'Emily Chen', text: 'Great vibe, amazing food, and super friendly staff. Highly recommend for lunch!', rating: 5, status: 'approved' },
                { name: 'Michael Ross', text: 'The portions are huge for the price. Quality is top-notch every single time.', rating: 5, status: 'approved' },
                { name: 'Layla Hassan', text: "Love the atmosphere. It's clean, modern, and the food presentation is beautiful.", rating: 5, status: 'approved' },
            ],
        })
        console.log('✅ Seeded 5 approved testimonials')
    }

    console.log('🎉 Auth seed complete!')
}

main()
    .catch(console.error)
    .finally(() => prisma.$disconnect())
