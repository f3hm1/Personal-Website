"use client";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";

export default function HeroView() {
  return (
    <div className="bg-gray-100 dark:bg-gray-800 py-16">
      <section className="max-w-6xl mx-auto px-6 py-24 flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1 text-center md:text-left">
          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold mb-4"
          >
            Hi, I’m <span className="text-primary">Fahmi Reyhan Ramadhani</span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-2xl mb-4 text-gray-600 dark:text-gray-300"
          >
            GIS (Geographic Information System) Software Engineer
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-gray-700 dark:text-gray-300 mb-6"
          >
            Web Developer
          </motion.p>

          <div className="flex justify-center md:justify-start gap-4">
            <Button asChild>
              <Link href="#portfolio">View Portfolio</Link>
            </Button>
            <Button asChild variant="secondary">
              <Link href="#contact">Contact Me</Link>
            </Button>
          </div>
        </div>

        <div className="flex-1 flex justify-center">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <Image
              className="rounded-full object-cover shadow-xl border-4 border-primary transition-transform duration-300 hover:scale-105"
              src="/profile.png"
              width={400}
              height={150}
              alt="profile"
            />
          </motion.div>
        </div>
      </section>
    </div>
  );
}
