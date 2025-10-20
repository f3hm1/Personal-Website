import SectionTitle from "@/components/ui/SectionTitle";
import { experiences } from "@/data/experienceData";
import ExperienceCard from "@/components/common/ExpereienceCard";

export default function ExperienceView() {
  return (
    <section id="experience" className="bg-gray-200 dark:bg-gray-900 py-16">
      <div className="max-w-screen-xl mx-auto px-6">
        <SectionTitle>Experience</SectionTitle>
        <div className="grid md:grid-cols-2 gap-6">
          {experiences.map((exp) => (
            <ExperienceCard key={exp.company + exp.start} experience={exp} />
          ))}
        </div>
      </div>
    </section>
  );
}
