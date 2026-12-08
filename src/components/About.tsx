import { GraduationCap, Zap, Briefcase, ArrowRight } from 'lucide-react';
import SectionHeading from './common/SectionHeading';
import Stagger from './common/Stagger';
import { item } from './common/variants';
import { motion } from 'framer-motion';
import { profile } from '../data/profile';
import { asset } from '../lib/asset';

const facts = [
  { icon: GraduationCap, title: 'Education', text: profile.education },
  { icon: Zap, title: 'Passion', text: profile.passion },
  { icon: Briefcase, title: 'Career Goals', text: profile.goals },
];

const About = () => (
  <section id="about" className="section bg-surface">
    <div className="container-custom">
      <SectionHeading title="About Me" subtitle="Get to know me better" />
      <Stagger gap={0.1} className="grid md:grid-cols-2 gap-12 items-center">
        <motion.div variants={item} className="relative mx-auto max-w-sm">
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-accent/10 to-accent/5 rotate-3"></div>
          <div className="relative overflow-hidden rounded-2xl bg-gray-100 dark:bg-neutral-800">
            <img src={asset(profile.photo)} alt={profile.name} loading="lazy" className="w-full h-[500px] object-cover object-top" />
          </div>
        </motion.div>

        <motion.div variants={item}>
          <h3 className="text-primary-900 text-2xl font-medium mb-4">{profile.aboutTitle}</h3>
          <p className="text-primary-700 mb-6">{profile.about}</p>
          <div className="space-y-4">
            {facts.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex items-start">
                <div className="flex-shrink-0 h-8 w-8 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                  <Icon size={18} />
                </div>
                <div className="ml-4">
                  <h4 className="text-primary-900 font-medium text-lg">{title}</h4>
                  <p className="text-primary-600">{text}</p>
                </div>
              </div>
            ))}
          </div>
          <a href="#contact" className="btn btn-primary mt-8 inline-flex items-center">
            Let's Connect <ArrowRight size={20} className="ml-2" />
          </a>
        </motion.div>
      </Stagger>
    </div>
  </section>
);

export default About;
