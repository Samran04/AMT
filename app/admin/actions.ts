"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { signOut as nextAuthSignOut } from "@/lib/auth";

// ─── Helper ────────────────────────────────────────────────────────
function revalidateAll() {
    revalidatePath("/");
    revalidatePath("/admin");
}

// ─── General (Hero / About) ────────────────────────────────────────
export async function updateHomePage(formData: FormData) {
    const heroTitle = formData.get("heroTitle") as string;
    const heroSubtext = formData.get("heroSubtext") as string;
    const aboutText = formData.get("aboutText") as string;

    await prisma.homePageContext.upsert({
        where: { id: 1 },
        update: { heroTitle, heroSubtext, aboutText: aboutText || "" },
        create: { id: 1, heroTitle, heroSubtext, aboutText: aboutText || "" },
    });
    revalidateAll();
}

// ─── Menu Items ─────────────────────────────────────────────────────
export async function createMenuItem(formData: FormData) {
    await prisma.menuItem.create({
        data: {
            category: formData.get("category") as string,
            name: formData.get("name") as string,
            price: formData.get("price") as string,
            desc: formData.get("desc") as string,
            image: formData.get("image") as string,
        },
    });
    revalidateAll();
}

export async function updateMenuItem(formData: FormData) {
    const id = parseInt(formData.get("id") as string);
    await prisma.menuItem.update({
        where: { id },
        data: {
            name: formData.get("name") as string,
            price: formData.get("price") as string,
            desc: formData.get("desc") as string,
            image: formData.get("image") as string,
        },
    });
    revalidateAll();
}

export async function deleteMenuItem(formData: FormData) {
    const id = parseInt(formData.get("id") as string);
    await prisma.menuItem.delete({ where: { id } });
    revalidateAll();
}

// ─── Chef Specials ──────────────────────────────────────────────────
export async function createChefSpecial(formData: FormData) {
    await prisma.chefSpecial.create({
        data: {
            name: formData.get("name") as string,
            desc: formData.get("desc") as string,
            image: formData.get("image") as string,
        },
    });
    revalidateAll();
}

export async function updateChefSpecial(formData: FormData) {
    const id = parseInt(formData.get("id") as string);
    await prisma.chefSpecial.update({
        where: { id },
        data: {
            name: formData.get("name") as string,
            desc: formData.get("desc") as string,
            image: formData.get("image") as string,
        },
    });
    revalidateAll();
}

export async function deleteChefSpecial(formData: FormData) {
    const id = parseInt(formData.get("id") as string);
    await prisma.chefSpecial.delete({ where: { id } });
    revalidateAll();
}

// ─── Events ─────────────────────────────────────────────────────────
export async function createEvent(formData: FormData) {
    await prisma.event.create({
        data: {
            title: formData.get("title") as string,
            badge: formData.get("badge") as string,
            desc: formData.get("desc") as string,
            icon: formData.get("icon") as string,
            ctaLabel: formData.get("ctaLabel") as string,
        },
    });
    revalidateAll();
}

export async function updateEvent(formData: FormData) {
    const id = parseInt(formData.get("id") as string);
    await prisma.event.update({
        where: { id },
        data: {
            title: formData.get("title") as string,
            badge: formData.get("badge") as string,
            desc: formData.get("desc") as string,
            icon: formData.get("icon") as string,
            ctaLabel: formData.get("ctaLabel") as string,
        },
    });
    revalidateAll();
}

export async function deleteEvent(formData: FormData) {
    const id = parseInt(formData.get("id") as string);
    await prisma.event.delete({ where: { id } });
    revalidateAll();
}

// ─── Testimonials ───────────────────────────────────────────────────
export async function submitTestimonial(formData: FormData) {
    const name = formData.get("name") as string;
    const text = formData.get("text") as string;
    const rating = parseInt(formData.get("rating") as string) || 5;

    if (!name || !text) return;

    await prisma.testimonial.create({
        data: { name, text, rating, status: "pending" },
    });
    revalidatePath("/");
}

export async function approveTestimonial(formData: FormData) {
    const id = parseInt(formData.get("id") as string);
    await prisma.testimonial.update({ where: { id }, data: { status: "approved" } });
    revalidateAll();
}

export async function deleteTestimonial(formData: FormData) {
    const id = parseInt(formData.get("id") as string);
    await prisma.testimonial.delete({ where: { id } });
    revalidateAll();
}

// ─── Signature Dishes ───────────────────────────────────────────────
export async function createSignatureDish(formData: FormData) {
    await prisma.signatureDish.create({
        data: {
            name: formData.get("name") as string,
            price: formData.get("price") as string,
            description: formData.get("description") as string,
            image: formData.get("image") as string,
            isBestSeller: formData.get("isBestSeller") === "on",
        },
    });
    revalidateAll();
}

export async function updateSignatureDish(formData: FormData) {
    const id = parseInt(formData.get("id") as string);
    await prisma.signatureDish.update({
        where: { id },
        data: {
            name: formData.get("name") as string,
            price: formData.get("price") as string,
            description: formData.get("description") as string,
            image: formData.get("image") as string,
            isBestSeller: formData.get("isBestSeller") === "on",
        },
    });
    revalidateAll();
}

export async function deleteSignatureDish(formData: FormData) {
    const id = parseInt(formData.get("id") as string);
    await prisma.signatureDish.delete({ where: { id } });
    revalidateAll();
}

// ─── Blog Posts ─────────────────────────────────────────────────────
export async function createBlogPost(formData: FormData) {
    await prisma.blogPost.create({
        data: {
            title: formData.get("title") as string,
            excerpt: formData.get("excerpt") as string,
            date: formData.get("date") as string,
            image: formData.get("image") as string,
        },
    });
    revalidateAll();
}

export async function updateBlogPost(formData: FormData) {
    const id = parseInt(formData.get("id") as string);
    await prisma.blogPost.update({
        where: { id },
        data: {
            title: formData.get("title") as string,
            excerpt: formData.get("excerpt") as string,
            date: formData.get("date") as string,
            image: formData.get("image") as string,
        },
    });
    revalidateAll();
}

export async function deleteBlogPost(formData: FormData) {
    const id = parseInt(formData.get("id") as string);
    await prisma.blogPost.delete({ where: { id } });
    revalidateAll();
}

// ─── Auth ───────────────────────────────────────────────────────────
export async function adminSignOut() {
    await nextAuthSignOut({ redirectTo: "/login" });
}
