import SectionTitle from "@/components/ui/SectionTitle";
import ContactForm from "@/components/contact/ContactForm";
import { FiMail, FiLinkedin, FiGithub, FiInstagram } from "react-icons/fi";

export default function ContactView() {
  return (
    <section id="contact" className="bg-gray-200 dark:bg-gray-800 py-16">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <SectionTitle>Contact Me</SectionTitle>

        <ContactForm />
        <div className="mt-6 flex flex-wrap justify-center gap-6 items-center">
          <a
            href="mailto:fahmireyhanramadhani@gmail.com"
            className="flex items-center gap-2 text-primary hover:underline"
          >
            <FiMail className="w-4 h-4" />
            Email
          </a>

          <a
            href="https://www.linkedin.com/in/fahmi-reyhan-ramadhani"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-primary hover:underline"
          >
            <FiLinkedin className="w-4 h-4" />
            LinkedIn
          </a>

          <a
            href="https://github.com/f3hm1?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-primary hover:underline"
          >
            <FiGithub className="w-4 h-4" />
            GitHub
          </a>

          <a
            href="https://instagram.com/fahmireyhan10"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-primary hover:underline"
          >
            <FiInstagram className="w-4 h-4" />
            Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
