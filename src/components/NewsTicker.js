"use client";

import { motion } from "framer-motion";

const NewsTicker = () => {
  const newsItems = [
    "Admissions Open for Session 2026-27! Register Now.",
    "IOE students secure top positions in AJK Board Exams 2025.",
    "Annual Sports Gala scheduled for next month.",
    "New STEM Lab inaugurated by the Chairperson.",
    "Parent-Teacher Meeting (PTM) this Saturday.",
  ];

  return (
    <div className="bg-primary py-2 overflow-hidden border-y border-blue-100">
      <div className="max-w-7xl mx-auto flex items-center">
        <span className="bg-secondary text-white px-4 py-1 text-xs font-bold uppercase tracking-wider shrink-0 z-10">
          Latest News
        </span>
        <div className="flex-1 overflow-hidden relative">
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: "-100%" }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
            className="whitespace-nowrap flex gap-12 text-secondary font-medium"
          >
            {newsItems.map((item, index) => (
              <span key={index} className="inline-block">
                • {item}
              </span>
            ))}
            {/* Duplicate for seamless loop */}
            {newsItems.map((item, index) => (
              <span key={`dup-${index}`} className="inline-block">
                • {item}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default NewsTicker;
