import { motion, useReducedMotion } from 'framer-motion';

// Fades its content up once when scrolled into view; `lift` adds a hover lift.
export default function Reveal({ as = 'div', delay = 0, lift = false, children, ...props }) {
  const reduce = useReducedMotion();
  const Tag = motion[as];

  return (
    <Tag
      initial={{ opacity: 0, y: reduce ? 0 : 28 }}
      whileInView={{
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
      }}
      viewport={{ once: true, amount: 0.15 }}
      whileHover={lift && !reduce ? { y: -8, transition: { duration: 0.25 } } : undefined}
      {...props}
    >
      {children}
    </Tag>
  );
}
