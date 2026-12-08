import { Code2, ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/profile';

const Footer = () => (
  <footer className="bg-primary-900 text-primary-200 py-12">
    <div className="container-custom flex flex-col md:flex-row justify-between items-center gap-8">
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Code2 className="h-6 w-6 text-accent" />
          <span className="font-medium text-white text-xl">{profile.name}</span>
        </div>
        <p className="text-primary-400 max-w-xs">Aspiring Full Stack Developer passionate about building elegant and functional web applications.</p>
        <div className="flex gap-4 mt-4 text-primary-300">
          <a href={profile.contact.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-white"><Github size={20} /></a>
          <a href={profile.contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-white"><Linkedin size={20} /></a>
          <a href={`mailto:${profile.contact.email}`} aria-label="Email" className="hover:text-white"><Mail size={20} /></a>
        </div>
      </div>
      <div className="flex flex-col items-end">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center justify-center h-12 w-12 mb-6 rounded-full bg-primary-800 hover:bg-primary-700 text-white transition-colors"
          aria-label="Scroll to top"
        >
          <ArrowUp size={20} />
        </button>
        <p className="text-primary-500 text-sm">&copy; {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
