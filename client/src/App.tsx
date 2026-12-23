import React from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Values } from "./components/Values";
import { Services } from "./components/Services";
import { Gallery } from "./components/Gallery";
import { GoogleReviews } from "./components/GoogleReviews";
import { CoverageArea } from "./components/CoverageArea";
import { WhatsAppFloating } from "./components/WhatsAppFloating";
import { MobileStickyBar } from "./components/MobileStickyBar";
import { EmergencyModal } from "./components/EmergencyModal";
import { Footer } from "./components/Footer";
import { EmergencyModalProvider } from "./context/EmergencyModalContext";

export const App: React.FC = () => {
  return (
    <EmergencyModalProvider>
      <div className="min-h-screen flex flex-col bg-black text-white font-sans pb-24 overflow-x-hidden w-full">
        <Header />
        <main className="flex-grow">
          <Hero />
          <Values />
          <Services />
          <Gallery />
          <GoogleReviews />
          <CoverageArea />
        </main>
        <Footer />
        <WhatsAppFloating />
        <MobileStickyBar />
        <EmergencyModal />
      </div>
    </EmergencyModalProvider>
  );
};

export default App;
