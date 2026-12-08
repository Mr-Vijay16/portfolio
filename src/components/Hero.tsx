import { motion } from 'framer-motion';
import { ChevronDown, Github, Linkedin, Mail, Download } from 'lucide-react';
import { profile } from '../data/profile';
import { asset } from '../lib/asset';

const Hero = () => (
  <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20">
    <div className="absolute inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-primary-100/80 to-primary-50/30"></div>
      <div className="absolute w-[500px] h-[500px] rounded-full bg-accent/5 blur-3xl -top-64 -right-64"></div>
      <div className="absolute w-[500px] h-[500px] rounded-full bg-primary-200/20 blur-3xl -bottom-64 -left-64"></div>
    </div>

    <div className="container-custom relative z-10">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="mb-8">
          {profile.openToWork && (
            <span className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300 text-sm font-medium">
              <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
              Open to work
            </span>
          )}
          <p className="text-accent text-sm md:text-base tracking-widest uppercase mb-2">Hello, I'm</p>
          <h1 className="text-primary-900 mb-4">{profile.name}</h1>
          <p className="text-primary-600 text-xl md:text-2xl">{profile.tagline}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col items-center gap-6"
        >
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <a href="#projects" className="btn btn-primary">View My Work</a>
            <a href={asset(profile.resume)} download className="btn btn-outline">
              <Download size={18} className="mr-2" /> Download Resume
            </a>
            <a href="#contact" className="btn btn-outline">Get in Touch</a>
          </div>
          <div className="flex gap-5 text-primary-600">
            <a href={profile.contact.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-accent transition-colors"><Github /></a>
            <a href={profile.contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-accent transition-colors"><Linkedin /></a>
            <a href={`mailto:${profile.contact.email}`} aria-label="Email" className="hover:text-accent transition-colors"><Mail /></a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
        >
          <ChevronDown className="w-5 h-5 text-primary-400 animate-bounce" />
        </motion.div>
      </div>
    </div>
  </section>
);

export default Hero;
