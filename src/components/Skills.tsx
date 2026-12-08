import { motion } from 'framer-motion';
import SectionHeading from './common/SectionHeading';
import Stagger from './common/Stagger';
import { item } from './common/variants';
import { skills } from '../data/skills';

const categories = skills.reduce<Record<string, typeof skills>>((acc, s) => {
  (acc[s.category] ||= []).push(s);
  return acc;
}, {});

const Skills = () => (
  <section id="skills" className="section bg-gradient-to-b from-surface to-primary-50">
    <div className="container-custom">
      <SectionHeading title="Skills" subtitle="Technologies I work with" />
      <Stagger gap={0.1} className="space-y-10">
        {Object.entries(categories).map(([category, list]) => (
          <div key={category}>
            <h3 className="text-xl font-medium text-primary-800 mb-6">{category}</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
              {list.map((s) => (
                <motion.div key={s.name} variants={item} className="card hover:shadow-md flex flex-col items-center text-center p-6">
                  <div className="w-16 h-16 mb-4 flex items-center justify-center rounded-full bg-accent/5">
                    <img
                      src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${s.icon}.svg`}
                      alt=""
                      loading="lazy"
                      className="w-8 h-8"
                    />
                  </div>
                  <h4 className="text-primary-900 font-medium">{s.name}</h4>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </Stagger>
    </div>
  </section>
);

export default Skills;
