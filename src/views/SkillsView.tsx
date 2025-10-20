"use client";

import SectionTitle from "@/components/ui/SectionTitle";
import { skills } from "@/data/skillsData";
import { motion } from "framer-motion";

export default function SkillsView() {
  return (
    <section id="skills" className="bg-gray-100 dark:bg-gray-800 py-16">
      <div className="max-w-6xl mx-auto px-6">
        <SectionTitle>Skills</SectionTitle>

        <motion.div
          className="grid md:grid-cols-3 gap-6"
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {Object.entries(skills).map(([category, list]) => (
            <motion.div
              key={category}
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="bg-white dark:bg-gray-700 p-6 rounded-xl shadow hover:shadow-lg"
            >
              <h3 className="font-semibold capitalize mb-4 text-center text-lg text-gray-900 dark:text-gray-100">
                {category}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {list.map((item) => (
                  <motion.div
                    key={`${category}-${item}`}
                    whileHover={{
                      scale: 1.05,
                      backgroundColor: "rgba(59,130,246,0.1)",
                    }}
                    className="px-3 py-2 rounded-lg text-center bg-gray-50 dark:bg-gray-600 text-gray-800 dark:text-gray-200 cursor-default transition"
                  >
                    {item}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
