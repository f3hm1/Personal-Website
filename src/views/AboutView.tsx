"use client";

import SectionTitle from "@/components/ui/SectionTitle";
import { motion, Variants, cubicBezier } from "framer-motion";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const easeCustom = cubicBezier(0.25, 0.1, 0.25, 1);

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: easeCustom,
    },
  },
};

export default function AboutView() {
  return (
    <div className="flex flex-col bg-gray-200 dark:bg-gray-700">
      <section className="max-w-6xl mx-auto px-6 py-16 ">
        <SectionTitle>About Me</SectionTitle>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-gray-700 dark:text-gray-300 space-y-6"
        >
          <motion.p variants={itemVariants}>
            My name is{" "}
            <span className="font-semibold text-primary">
              Fahmi Reyhan Ramadhani
            </span>
            , a bachelor degree holder from the Geography Information Science
            program at the Indonesia University of Education, graduating in
            2023. I am interested in IT, particularly full-stack web
            development, front-end development, and back-end development. I have
            expertise in Geographic Information Systems, remote sensing,
            cartography, photogrammetry, hydrology, and terrestrial surveying.
          </motion.p>

          <motion.p variants={itemVariants}>
            I also have work experience in Geographic Information Systems,
            spatial data analysis, remote sensing, and hydrology.
          </motion.p>

          <motion.h3
            variants={itemVariants}
            className="font-semibold text-lg mt-6 text-primary"
          >
            Core Skills
          </motion.h3>

          <motion.ul
            variants={itemVariants}
            className="list-disc ml-6 space-y-2"
          >
            <li>
              <strong>Front-End:</strong> 
              HTML, CSS, Tailwind CSS, JavaScript,
              TypeScript, React.js, Next.js
            </li>
            <li>
              <strong>Back-End:</strong> 
              Node.js, Express, PostgreSQL
            </li>
            <li>
              <strong>GIS Skills:</strong> 
              ArcGIS, QGIS, Global Mapper, ENVI,
              JOSM, Agisoft Metashape, Google Earth Engine, HEC-RAS
            </li>
            <li>
              <strong>Technical:</strong> 
              Electronic Total Station (ETS),
              Waterpass, Theodolite, GNSS, UAV Drone
            </li>
          </motion.ul>

          <motion.h3
            variants={itemVariants}
            className="font-semibold text-lg mt-6 text-primary"
          >
            Key Values
          </motion.h3>

          <motion.p variants={itemVariants}>
            Analytical Thinking, Critical Thinking, Logical Thinking, Teamwork,
            and high accuracy in workmanship.
          </motion.p>
        </motion.div>
      </section>
    </div>
  );
}
