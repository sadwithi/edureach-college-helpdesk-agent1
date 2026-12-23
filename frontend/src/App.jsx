import { useState } from "react";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import HeroSection from "./components/sections/HeroSection";
import ChatSection from "./components/sections/ChatSection";
import CoursesSection from "./components/sections/CoursesSection";
import AdmissionsSection from "./components/sections/AdmissionsSection";
import PlacementSection from "./components/sections/PlacementSection";

export default function App() {
  const [chatOpen, setChatOpen] = useState(false);
  const [request, setRequest] = useState(null);

  function ask(text) {
    setChatOpen(true);
    setRequest({ id: crypto.randomUUID(), text });
  }

  return (
    <>
      <Navbar onOpenChat={() => setChatOpen(true)} onSearch={ask} />
      <main>
        <HeroSection />
        <ChatSection open={chatOpen} onOpenChange={setChatOpen} request={request} />
        <CoursesSection onLearnMore={ask} />
        <AdmissionsSection />
        <PlacementSection />
      </main>
      <Footer />
    </>
  );
}
