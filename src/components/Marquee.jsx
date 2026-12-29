import { motion, useReducedMotion } from 'framer-motion';

const SKILLS = [
  'React',
  'Node.js',
  'MongoDB',
  'Three.js',
  'Kotlin',
  'Python',
  'Blender',
  'Framer Motion',
];

// Each half repeats the list so it stays wider than large screens.
const HALF = [...SKILLS, ...SKILLS];

export default function Marquee() {
  const reduce = useReducedMotion();

  return (
    <div className="marquee" role="group" aria-label={`Skills: ${SKILLS.join(', ')}`}>
      <motion.div
        className="marquee-track"
        aria-hidden="true"
        animate={reduce ? undefined : { x: ['0%', '-50%'] }}
        transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
      >
        {[...HALF, ...HALF].map((skill, i) => (
          <span key={i} className="marquee-item">
            {skill}
            <span className="marquee-star">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
