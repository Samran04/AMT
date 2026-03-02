import { Plus } from "lucide-react";
import FoodAttractionsClient from "./FoodAttractionsClient";
import { SignatureDish } from "@prisma/client";

export function FoodAttractions({ dishes }: { dishes: SignatureDish[] }) {
    return <FoodAttractionsClient dishes={dishes} />;
}
