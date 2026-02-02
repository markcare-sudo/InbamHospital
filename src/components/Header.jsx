import React from "react";
import { Mail, Menu, Phone, PhoneCall, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { LOGOS } from "@/constants/branding";
import { INTERNAL_CONTACT_NUMBER } from "@/utils/data";

const Header = ({ open, setOpen }) => {
  const { pathname } = useLocation();

  return (
    <>
      {/* Top Info Bar */}
      <div className="bg-green-600 text-white text-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2 px-4 py-2">
          
          {/* Phone Numbers */}
          <div className="flex items-center gap-3">
            <Phone className="w-4 h-4" />
            <a href={`tel:${INTERNAL_CONTACT_NUMBER}`} className="hover:underline">
              {INTERNAL_CONTACT_NUMBER}
            </a>
          </div>

          {/* Email */}
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4" />
            <a
              href="mailto:inbamhospitals@inbamhospitals.com"
              className="hover:underline"
            >
              inbamhospitals@inbamhospitals.com
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-slate-200">
        <nav className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <img
              src={LOGOS.logo}
              alt="INBAM Multispeciality Hospital Logo"
              className="w-20 md:w-34 h-auto object-contain"
            />
            <div className="leading-tight hidden sm:block">
              <div className="text-2xl font-bold text-slate-900">
                INBAM MULTISPECIALITY HOSPITAL
              </div>
              <div className="text-lg text-slate-500">
                Your Health, Our Priority
              </div>
            </div>
          </Link>

          {/* CTA + Mobile Menu */}
          <div className="flex items-center gap-4">
            {/* Call CTA */}
            <a
              href={`tel:${INTERNAL_CONTACT_NUMBER}`}
              aria-label="Call hospital emergency number"
              className="hidden md:inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold shadow-md transition hover:shadow-lg"
              style={{
                backgroundColor: "#0B5ED7",
                color: "#FFFFFF",
              }}
            >
              <PhoneCall size={18} color="#FFFFFF" />
              Call Now
            </a>

            {/* Mobile Toggle */}
            <button
              className="md:hidden p-2 rounded-md text-slate-700 hover:bg-gray-100"
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
            >
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>
      </header>
    </>
  );
};

export default Header;
