import { Suspense } from "react";
import { connection } from "next/server";
import CinematicHome from "@/components/CinematicHome";
import RegisterPopup from "@/components/RegisterPopup";
import { RegisterProvider } from "@/components/RegisterProvider";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { listStoryViews } from "@/lib/db";
import { emptyStoryViews } from "@/lib/stories";

async function HomeContent() {
  // Watch counts come from SQLite or Supabase on each request.
  await connection();
  const storyViews = await listStoryViews().catch(() => emptyStoryViews());

  return (
    <RegisterProvider>
      <div className="cine-shell">
        <SiteHeader />
        <main>
          <CinematicHome storyViews={storyViews} />
        </main>
        <SiteFooter />
        <RegisterPopup />
      </div>
    </RegisterProvider>
  );
}

export default function Home() {
  return (
    <Suspense>
      <HomeContent />
    </Suspense>
  );
}
