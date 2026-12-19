import { motion } from 'motion/react';
import type { ReactNode } from 'react';

/** Content rises a few pixels and fades in once as it scrolls into view. */
export default function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }} /* no bottom margin: on a tall screen the last lines of a page can never scroll past one, and stayed hidden */
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
