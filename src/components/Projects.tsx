import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import SectionHeading from './common/SectionHeading';
import Stagger from './common/Stagger';
import { item } from './common/variants';
import { projects } from '../data/projects';
import { asset } from '../lib/asset';

const filters = ['All', ...Array.from(new Set(projects.flatMap((p) => p.tags)))];

const Projects = () => {
  const [filter, setFilter] = useState('All');
  const shown = projects.filter((p) => filter === 'All' || p.tags.includes(filter));

  return (
    <section id="projects" className="section bg-primary-50">
      <div className="container-custom">
        <SectionHeading title="Projects" subtitle="My recent work" />

        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                filter === f ? 'bg-accent text-white border-accent' : 'border-primary-300 text-primary-700 hover:bg-primary-100'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <Stagger key={filter} gap={0.2} className="space-y-12">
          {shown.map((p) => (
            <motion.div key={p.title} variants={item} className="bg-surface rounded-2xl overflow-hidden shadow-md transition-all hover:shadow-xl">
              <div className="md:grid md:grid-cols-2">
                <div className="relative h-64 md:h-full overflow-hidden">
                  <img src={asset(p.image)} alt={p.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" />
                  <div className="absolute top-4 left-4 flex gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="px-3 py-1 text-xs font-medium bg-surface/80 backdrop-blur-sm text-primary-900 rounded-full">{t}</span>
                    ))}
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-medium text-primary-900 mb-3">{p.title}</h3>
                  <p className="text-primary-700 mb-4">{p.description}</p>
                  {p.tech && p.tech.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-6">
                      {p.tech.map((t) => (
                        <span key={t} className="px-2.5 py-1 text-xs rounded-md bg-accent/10 text-accent font-medium">{t}</span>
                      ))}
                    </div>
                  )}
                  <div className="flex gap-4">
                    {p.liveLink && (
                      <a href={p.liveLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary py-2 px-4">
                        <ExternalLink size={18} className="mr-2" /> Live Demo
                      </a>
                    )}
                    {p.githubLink && (
                      <a href={p.githubLink} target="_blank" rel="noopener noreferrer" className="btn btn-outline py-2 px-4">
                        <Github size={18} className="mr-2" /> Source Code
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </Stagger>
      </div>
    </section>
  );
};

export default Projects;
