import { prisma } from "@/lib/prisma";
import { Plus } from "lucide-react";
import FoodAttractionsClient from "./FoodAttractionsClient";

export async function FoodAttractions() {
    const dishes = await prisma.signatureDish.findMany({ orderBy: { order: "asc" } });
    return <FoodAttractionsClient dishes={dishes} />;
}
