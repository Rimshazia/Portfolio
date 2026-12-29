import { motion, useReducedMotion } from 'framer-motion';

export default function Caret() {
  const reduce = useReducedMotion();

  return (
    <motion.span
      className="caret"
      aria-hidden="true"
      animate={reduce ? undefined : { opacity: [1, 1, 0, 0] }}
      transition={{ duration: 1, repeat: Infinity, times: [0, 0.5, 0.5, 1], ease: 'linear' }}
    />
  );
}
