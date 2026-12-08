import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import SectionHeading from './common/SectionHeading';
import Stagger from './common/Stagger';
import { item } from './common/variants';
import { experience } from '../data/experience';

const Experience = () => (
  <section id="experience" className="section bg-surface">
    <div className="container-custom max-w-3xl">
      <SectionHeading title="Experience" subtitle="Internships & training" />
      <Stagger className="relative border-l-2 border-primary-200 ml-4 space-y-10">
        {experience.map((e) => (
          <motion.div key={e.role + e.org} variants={item} className="relative pl-8">
            <span className="absolute -left-[17px] top-0 h-8 w-8 rounded-full bg-accent text-white flex items-center justify-center">
              <Briefcase size={16} />
            </span>
            <p className="text-sm text-accent font-medium">{e.period}</p>
            <h3 className="text-xl font-medium text-primary-900 mt-1">{e.role}</h3>
            <p className="text-primary-600">{e.org}</p>
            {e.points && e.points.length > 0 && (
              <ul className="mt-3 list-disc list-inside text-primary-700 space-y-1">
                {e.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            )}
          </motion.div>
        ))}
      </Stagger>
    </div>
  </section>
);

export default Experience;
