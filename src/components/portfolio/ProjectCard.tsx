import Image from 'next/image';
import { motion } from 'framer-motion';
import type { Project } from '@/types/project';

export default function ProjectCard({ project }: { project: Project }){
  return (
    <motion.article initial={{ opacity:0, y:8 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ duration:0.5 }} className='bg-white dark:bg-gray-800 rounded-xl shadow p-4'>
      <div className='rounded-lg overflow-hidden'>
        <Image src={project.image} alt={project.title} width={1200} height={700} className='w-full h-auto' />
      </div>
      <h3 className='font-semibold mt-4'>{project.title}</h3>
      <p className='text-gray-600 dark:text-gray-300 text-sm mt-2'>{project.summary}</p>
      <div className='mt-3 flex flex-wrap gap-2 text-xs'>
        {project.tech.map(t=>(<span key={t} className='bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded'>{t}</span>))}
      </div>
    </motion.article>
  );
}
