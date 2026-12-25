import { HomeClient } from "@/components/home/HomeClient";
import { getHomeData } from "@/lib/home-data";
import { Suspense } from "react";

async function HomeContent() {
    const initialData = await getHomeData();
    return <HomeClient initialData={initialData} />;
}

export default function HomePage() {
    return (
        <Suspense fallback={<HomeClient />}>
            <HomeContent />
        </Suspense>
    );
}
