import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import type { ReactNode } from 'react';

// Fades children in one after another when scrolled into view.
const Stagger = ({ children, className, gap = 0.15 }: { children: ReactNode; className?: string; gap?: number }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: gap } } }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
export default Stagger;
