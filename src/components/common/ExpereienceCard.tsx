import Image from "next/image";
import type { Experience } from "@/types/experience";

type Props = {
  experience: Experience;
};

export default function ExperienceCard({ experience }: Props) {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow hover:shadow-lg transition-shadow duration-300">
      {experience.image && (
        <div className="mb-4 flex justify-center">
          <Image
            src={experience.image}
            alt={experience.company}
            width={500}
            height={50}
            className="object-contain rounded-md"
          />
        </div>
      )}

      <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
        {experience.role}
      </h3>
      <p className="text-gray-500 dark:text-gray-400">
        {experience.company} • {experience.start} -{" "}
        {experience.end ?? "Present"}
      </p>

      {experience.location && (
        <p className="text-gray-400 dark:text-gray-500 mt-1">
          {experience.location}
        </p>
      )}

      {experience.bullets.length > 0 && (
        <ul className="list-disc list-inside mt-3 text-gray-700 dark:text-gray-300 space-y-1">
          {experience.bullets.map((bullet, idx) => (
            <li key={idx}>{bullet}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
