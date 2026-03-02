import { PrismaClient } from '@prisma/client';
import { blogPosts } from '../lib/data';

const prisma = new PrismaClient();

async function main() {
    console.log('Seeding initial blog posts...');

    for (const post of blogPosts) {
        await prisma.blogPost.create({
            data: {
                title: post.title,
                excerpt: post.excerpt,
                date: post.date,
                image: post.image,
            },
        });
    }

    console.log('Successfully seeded blog posts.');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
