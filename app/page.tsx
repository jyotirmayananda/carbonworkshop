import CinematicHome from "@/components/CinematicHome";
import RegisterPopup from "@/components/RegisterPopup";
import { RegisterProvider } from "@/components/RegisterProvider";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

export default function Home() {
  return (
    <RegisterProvider>
      <div className="cine-shell">
        <SiteHeader />
        <main>
          <CinematicHome />
        </main>
        <SiteFooter />
        <RegisterPopup />
      </div>
    </RegisterProvider>
  );
}
