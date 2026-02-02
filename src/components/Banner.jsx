import { BANNER } from "@/constants/branding";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const SLIDE_DURATION = 5000;

const slides = [
  {
    title: "24/7 Emergency & Trauma Care",
    img: BANNER.carousel,
  },
  {
    title: "Advanced Operation Theatre",
    img: BANNER.carousel2,
  },
  {
    title: "Medical ICU & Critical Care",
    img: BANNER.carousel3,
  },
  {
    title: "24/7 Ambulance Service",
    img: BANNER.carousel4,
  },
];

export default function FullImageCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, SLIDE_DURATION);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="w-full">
      {/* Aspect Ratio Wrapper */}
      <div className="relative w-full aspect-[16/6] sm:aspect-[21/9] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <img
              src={slides[index].img}
              alt={slides[index].title}
              className="w-full h-full object-cover"
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
