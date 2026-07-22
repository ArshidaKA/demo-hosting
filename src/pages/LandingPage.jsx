import React, { useState } from "react";
import { PopupContext } from "../context/PopupContext";
import Header from "../components/Header";
import ManualPopup from "../popups/ManualPopup";
import EnquiryPopup from "../popups/EnquiryPopup";
import Hero from "../components/sections/Hero";
import Lifestyle from "../components/sections/Lifestyle";
import Amenities from "../components/sections/Amenities";
import Pricing from "../components/sections/Pricing";
import FloorPlans from "../components/sections/FloorPlans";
import Location from "../components/sections/Location";
import OtherProjects from "../components/sections/OtherProjects";
import FinalCTA from "../components/sections/FinalCTA";
import Footer from "../components/Footer";
import StickyMobileBar from "../components/StickyMobileBar";
import StickyDesktopRail from "../components/StickyDesktopRail";

const LandingPage = () => {
  const [popupOpen, setPopupOpenState] = useState(false);
  const openPopupManually = () => setPopupOpenState(true);

  return (
    <PopupContext.Provider value={openPopupManually}>
      <div className="min-h-screen">
        <Header />
        <ManualPopup open={popupOpen} onClose={() => setPopupOpenState(false)} />
        <EnquiryPopup />

        <main>
          <Hero />
          <Lifestyle />
          <Amenities />
          <Pricing />
          <FloorPlans />
          <Location />
          <OtherProjects />
          <FinalCTA />
        </main>

        <Footer />
        <StickyMobileBar />
        <StickyDesktopRail />
        <div className="h-20 lg:hidden" />
      </div>
    </PopupContext.Provider>
  );
};

export default LandingPage;
