"use server";

import { revalidateTag } from "next/cache";

export async function revalidateHomeData(): Promise<void> {
    revalidateTag("home-data", "max");
}
