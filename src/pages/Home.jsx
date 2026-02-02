import React from "react";
import { INTERNAL_CONTACT_NUMBER } from "@/utils/data";
import Banner from "@/components/Banner";
import Services from "@/components/Services";
import Features from "@/components/Features";
import CTA from "@/components/CTA";



export default function InbamLanding() {

  return (
    <div className="bg-[#0f0f0f] text-black min-h-screen font-sans">

      {/* ================= HERO SECTION ================= */}
      <Banner />
      <Services />
      <Features />
      <CTA />
    </div>
  );
}
