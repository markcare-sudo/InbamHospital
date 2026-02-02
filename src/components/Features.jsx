import { FEATURES_IMAGES } from "@/constants/branding";
import { motion } from "framer-motion";

const facilities = [
  {
    title: "Advanced Scan & Diagnostics",
    img: FEATURES_IMAGES.scan,
  },
  {
    title: "Operation Theatre",
    img: FEATURES_IMAGES.operationTheatre,
  },
  {
    title: "Medical ICU",
    img: FEATURES_IMAGES.medicalICU,
  },
  {
    title: "Surgical ICU",
    img: FEATURES_IMAGES.surgicalICU,
  },
  {
    title: "Inpatient Ward",
    img: FEATURES_IMAGES.inpatientWard,
  },
  {
    title: "24/7 Emergency Care",
    img: FEATURES_IMAGES.emergencyDepartment,
  },
  {
    title: "24/7 Pharmacy",
    img: FEATURES_IMAGES.pharmacy,
  },
  {
    title: "24/7 Laboratory",
    img: FEATURES_IMAGES.laboratory,
  },
  {
    title: "24/7 X-Ray",
    img: FEATURES_IMAGES.xray,
  },
//   {
//     title: "24/7 Ambulance",
//     img: "https://images.unsplash.com/photo-1600959907703-125ba1374a12",
//   },
];


const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

export default function Facilities() {
  return (
    <section className="bg-white py-10 md:py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-xl md:text-3xl font-bold text-primaryBlue">
            OUR MEDICAL FACILITIES
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Comprehensive infrastructure and round-the-clock facilities designed
            to deliver safe, reliable, and advanced healthcare.
          </p>
        </div>

        {/* Cards */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8"
        >
          {facilities.map((facility, index) => (
            <motion.div
              key={index}
              variants={item}
              whileHover={{ y: -6 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={facility.img}
                  alt={facility.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>

              <div className="p-5 text-center">
                <h3 className="text-lg font-semibold text-primaryGreen">
                  {facility.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
