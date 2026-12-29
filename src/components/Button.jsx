import { motion, useReducedMotion } from 'framer-motion';

export default function Button({ variant = 'ghost', className = '', children, ...props }) {
  const reduce = useReducedMotion();
  const Tag = props.href ? motion.a : motion.button;

  return (
    <Tag
      className={`btn btn-${variant} ${className}`}
      whileHover={reduce ? undefined : { scale: 1.05 }}
      whileTap={reduce ? undefined : { scale: 0.97 }}
      {...props}
    >
      {children}
    </Tag>
  );
}
