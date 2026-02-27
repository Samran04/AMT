import { prisma } from "@/lib/prisma";
import MenuPreviewClient from "./MenuPreviewClient";

export const MenuPreview = async () => {
    const menuItems = await prisma.menuItem.findMany({ orderBy: { order: "asc" } });

    // Get unique categories and group items
    const categories = [...new Set(menuItems.map((i) => i.category))];
    const grouped = categories.reduce((acc, cat) => {
        acc[cat] = menuItems.filter((i) => i.category === cat);
        return acc;
    }, {} as Record<string, typeof menuItems>);

    return <MenuPreviewClient categories={categories} menuItems={grouped} />;
};
