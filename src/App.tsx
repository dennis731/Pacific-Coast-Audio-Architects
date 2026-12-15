/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Concept from "./components/Concept";
import About from "./components/About";
import Services from "./components/Services";
import RefurbishedStandards from "./components/RefurbishedStandards";
import CuratedEquipment from "./components/CuratedEquipment";
import Shop from "./components/Shop";
import DanteEngineering from "./components/DanteEngineering";
import Difference from "./components/Difference";
import Terms from "./components/Terms";
import Brands from "./components/Brands";
import TubsAudio from "./components/TubsAudio";
import MixcloudPlayer from "./components/MixcloudPlayer";
import Footer from "./components/Footer";
import ContactModal from "./components/ContactModal";
import StaffAccessModal from "./components/StaffAccessModal";
import PressReleaseModal from "./components/PressReleaseModal";
import CDPlayerIntro from "./components/CDPlayerIntro";
import EquipmentHire from "./components/EquipmentHire";
import WeddingGuide from "./components/WeddingGuide";

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isStaffModalOpen, setIsStaffModalOpen] = useState(false);
  const [isPressReleaseOpen, setIsPressReleaseOpen] = useState(false);
  const [contactMessage, setContactMessage] = useState("");
  
  // Check if we arrived via the email link with #play
  const [showIntro, setShowIntro] = useState(
    typeof window !== 'undefined' && window.location.hash.includes('play')
  );

  const handleOpenContact = (message: string = "") => {
    setContactMessage(message);
    setIsModalOpen(true);
  };

  return (
    <>
      {showIntro && <CDPlayerIntro onComplete={() => setShowIntro(false)} />}
      
      <div className="min-h-screen bg-zinc-950 font-sans selection:bg-zinc-800 selection:text-zinc-50">
      <Header onContactClick={() => handleOpenContact()} />
      <Hero onContactClick={() => handleOpenContact()} />
      <Concept />
      <Difference />
      <About />
      <Services />
      <RefurbishedStandards />
      <CuratedEquipment onInquire={(msg) => handleOpenContact(msg)} />
      <Shop />
      <DanteEngineering />
      <TubsAudio />
      <EquipmentHire />
      <WeddingGuide />
      <Terms />
      <Brands />
      <MixcloudPlayer />
      <Footer 
        onStaffClick={() => setIsStaffModalOpen(true)} 
        onPressReleaseClick={() => setIsPressReleaseOpen(true)}
      />
      <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} initialMessage={contactMessage} />
      <StaffAccessModal isOpen={isStaffModalOpen} onClose={() => setIsStaffModalOpen(false)} />
      <PressReleaseModal isOpen={isPressReleaseOpen} onClose={() => setIsPressReleaseOpen(false)} />
    </div>
    </>
  );
}

