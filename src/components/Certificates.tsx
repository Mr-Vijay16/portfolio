import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import SectionHeading from './common/SectionHeading';
import Stagger from './common/Stagger';
import { item } from './common/variants';
import { certificates } from '../data/certificates';
import { asset } from '../lib/asset';

const filters = ['All', 'Certification', 'Internship'] as const;

const Certificates = () => {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All');
  const shown = certificates.filter((c) => filter === 'All' || c.type === filter);

  return (
    <section id="certificates" className="section">
      <div className="container-custom">
        <SectionHeading title="Certificates" subtitle="Professional certifications, internships, and training achievements." />

        <div className="flex justify-center gap-3 mb-10">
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

        <Stagger key={filter} className="grid md:grid-cols-2 gap-6">
          {shown.map((c) => (
            <motion.div key={c.title} variants={item} className="bg-surface rounded-2xl overflow-hidden shadow-md transition-all hover:shadow-xl flex flex-col h-full">
              <div className="w-full h-56 bg-gray-50 dark:bg-neutral-800 flex items-center justify-center p-4">
                <img src={asset(c.image)} alt={c.title} loading="lazy" className="max-w-full max-h-full object-contain rounded-lg" />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <span className="self-start mb-2 px-2.5 py-0.5 text-xs rounded-md bg-accent/10 text-accent font-medium">{c.type}</span>
                <h3 className="text-xl font-medium text-primary-900 mb-2">{c.title}</h3>
                <p className="text-primary-700 font-medium mb-1">{c.organization}</p>
                <p className="text-primary-600 text-sm mb-5">{c.date}</p>
                <a href={asset(c.image)} target="_blank" rel="noopener noreferrer" className="btn btn-primary py-2 px-4 self-start mt-auto">
                  <ExternalLink size={18} className="mr-2" /> View Certificate
                </a>
              </div>
            </motion.div>
          ))}
        </Stagger>
      </div>
    </section>
  );
};

export default Certificates;
