import { ReactNode } from 'react';
import { motion } from 'framer-motion';

export default function AnimatedCard({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut', delay }}
      className="card"
    >
      {children}
    </motion.div>
  );
}
