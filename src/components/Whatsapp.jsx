import { FaWhatsapp } from "react-icons/fa";
import { INTERNAL_CONTACT_NUMBER } from "@/utils/data";

const Whatsapp = () => {
  // wa.me requires full number without '+' or spaces
  const whatsappNumber = INTERNAL_CONTACT_NUMBER;

  const patientMessage =
    "Hello! I would like to know more about hospital services, doctor availability, or appointment booking.";

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    patientMessage
  )}`;

  return (
    <div className="fixed bottom-6 right-10 z-50">
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with hospital on WhatsApp"
        className="relative flex items-center group"
      >
        {/* Label */}
        <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-primaryBlue text-white text-sm px-4 py-2 rounded-full shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition">
          Chat with Hospital
          <span className="absolute -right-1 top-1/2 -translate-y-1/2 h-2 w-2 rotate-45 bg-primaryBlue" />
        </span>

        {/* Button */}
        <div className="bg-green-500 hover:bg-emerald-600 text-white p-4 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-105">
          <FaWhatsapp size={28} />
        </div>
      </a>
    </div>
  );
};

export default Whatsapp;
