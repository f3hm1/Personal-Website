"use client";

import { motion } from "framer-motion";
import { testimonials } from "@/data/testimonialsData";
import SectionTitle from "@/components/ui/SectionTitle";

export default function TestimonialsView() {
  return (
    <section
      id="testimonials"
      className="py-20 bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-900"
    >
      <div className="max-w-6xl mx-auto px-6 text-center">
        <SectionTitle>Testimonials</SectionTitle>

        <motion.div
          className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {testimonials.map((t, index) => (
            <motion.div
              key={t.id}
              className="p-6 bg-white dark:bg-gray-700 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-600 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
            >
              <motion.div
                className="text-5xl text-indigo-400 mb-4"
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.2 }}
              >
                “
              </motion.div>
              <p className="text-gray-700 dark:text-gray-200 text-lg leading-relaxed mb-6 italic">
                {t.quote}
              </p>
              <div className="border-t border-gray-300 dark:border-gray-500 pt-4">
                <h4 className="font-semibold text-indigo-600 dark:text-indigo-400">
                  {t.author}
                </h4>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {t.role}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
