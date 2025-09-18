import { useState, useEffect } from "react";
import { Navigation } from "./components/Navigation";
import { CustomCursor } from "./components/CustomCursor";
import { PageTransition } from "./components/PageTransition";
import { HomePage } from "./components/pages/HomePage";
import { AboutPage } from "./components/pages/AboutPage";
import { MenuPage } from "./components/pages/MenuPage";
import { ReservationsPage } from "./components/pages/ReservationsPage";
import { GalleryPage } from "./components/pages/GalleryPage";
import { ContactPage } from "./components/pages/ContactPage";

type PageType = "home" | "about" | "menu" | "reservations" | "gallery" | "contact";

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>("home");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage />;
      case "about":
        return <AboutPage />;
      case "menu":
        return <MenuPage />;
      case "reservations":
        return <ReservationsPage />;
      case "gallery":
        return <GalleryPage />;
      case "contact":
        return <ContactPage />;
      default:
        return <HomePage />;
    }
  };

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-[#0D0D0D] flex items-center justify-center z-50">
        <div className="text-center">
          <div className="font-luxury-heading text-4xl text-[#C5A572] mb-4 animate-pulse">
            Maison Étoile
          </div>
          <div className="w-32 h-0.5 bg-[#C5A572] mx-auto animate-pulse" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-[#FAFAF8] overflow-x-hidden">
      <CustomCursor />
      <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />
      
      <PageTransition pageKey={currentPage}>
        {renderPage()}
      </PageTransition>
    </div>
  );
}