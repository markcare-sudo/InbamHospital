import { PhoneCall } from "lucide-react";
import { INTERNAL_CONTACT_NUMBER } from "@/utils/data";

export default function CTA() {
  return (
    <section
      className="py-16"
      style={{
        background: "linear-gradient(90deg, #0B5ED7 0%, #1AA179 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 text-center text-white">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Need Immediate Medical Assistance?
        </h2>

        <p className="mb-8 text-lg text-white/90">
          Our emergency and medical support team is available 24/7.
        </p>

        {/* Callable Button */}
        <a
          href={`tel:${INTERNAL_CONTACT_NUMBER}`}
          aria-label="Call hospital emergency number"
          className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-semibold shadow-lg transition"
          style={{
            backgroundColor: "#FFFFFF",
            color: "#0B5ED7",
          }}
        >
          <PhoneCall size={22} color="#1AA179" />
          Call Now
        </a>

        <p className="mt-4 text-sm text-white/80">
          📞 24/7 Emergency · OPD · Ambulance Support
        </p>
      </div>
    </section>
  );
}
