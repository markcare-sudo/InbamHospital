import { FEATURES_IMAGES } from "@/constants/branding";
import { motion } from "framer-motion";

const services = [
  {
    title: "Emergency & Trauma Care",
    img: "https://images.unsplash.com/photo-1579684385127-1ef15d508118",
    desc: "24/7 emergency and trauma services with rapid response and critical care.",
  },
  {
    title: "General Medicine",
    img: "https://images.unsplash.com/photo-1584515933487-779824d29309",
    desc: "Comprehensive medical care for diagnosis, treatment, and prevention.",
  },
  {
    title: "Surgery & ICU",
    img: FEATURES_IMAGES.surgicalICU,
    desc: "Advanced surgical procedures supported by modern ICU facilities.",
  },
];

/* Animation Variants */
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const card = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function Services() {
  return (
    <section className="bg-green-600 py-10 md:py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-xl md:text-3xl md:text-4xl font-bold text-yellow-500">
            OUR MEDICAL SERVICES
          </h2>
          <p className="mt-4 text-gray-900 max-w-2xl mx-auto">
            Delivering compassionate, reliable, and advanced healthcare services
            for patients of all ages.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8"
        >
          {services.map((s) => (
            <motion.div
              key={s.title}
              variants={card}
              whileHover={{ y: -6 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition"
            >
              {/* Image */}
              <div className="h-56 overflow-hidden">
                <img
                  src={s.img}
                  alt={s.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="p-6 text-center">
                <h3 className="text-xl font-semibold text-primaryGreen">
                  {s.title}
                </h3>
                <p className="text-sm text-gray-600 mt-3 leading-relaxed">
                  {s.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
