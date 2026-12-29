import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Button from './Button.jsx';
import Caret from './Caret.jsx';
import { links } from '../data/links.js';

const ROLES = [
  'full stack web apps',
  'AR try-on experiences',
  'hospital systems',
  'Android chatbots',
];

const nameVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.2 } },
};
const letterVariants = {
  hidden: { opacity: 0, y: '0.45em', filter: 'blur(14px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

function Letters({ text }) {
  return [...text].map((char, i) => (
    <motion.span key={i} className="letter" variants={letterVariants}>
      {char}
    </motion.span>
  ));
}

function Orbs() {
  const reduce = useReducedMotion();
  const drift = (x, y, duration) =>
    reduce
      ? {}
      : {
          animate: { x: [0, x, 0], y: [0, y, 0] },
          transition: { duration, repeat: Infinity, ease: 'easeInOut' },
        };

  return (
    <div className="orbs" aria-hidden="true">
      <motion.div className="orb orb-1" {...drift(90, 50, 16)} />
      <motion.div className="orb orb-2" {...drift(-80, -60, 19)} />
    </div>
  );
}

function SpinBadge() {
  const reduce = useReducedMotion();

  return (
    <div className="spin-badge" aria-hidden="true">
      <motion.svg
        viewBox="0 0 120 120"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
      >
        <path id="badge-circle" d="M60 60 m-46 0 a46 46 0 1 1 92 0 a46 46 0 1 1 -92 0" fill="none" />
        <text>
          <textPath href="#badge-circle" textLength="286">
            OPEN TO WORK · OPEN TO WORK ·
          </textPath>
        </text>
      </motion.svg>
      <span className="spin-badge-center">rz</span>
    </div>
  );
}

function RotatingRole() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setIndex((i) => (i + 1) % ROLES.length), 2400);
    return () => window.clearInterval(id);
  }, []);

  return (
    <p className="hero-role">
      I build{' '}
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={ROLES[index]}
          className="hero-role-text"
          initial={{ opacity: 0, y: reduce ? 0 : 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: reduce ? 0 : -10 }}
          transition={{ duration: 0.25 }}
        >
          {ROLES[index]}
        </motion.span>
      </AnimatePresence>
      <Caret />
    </p>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="hero" id="top">
      <Orbs />
      <div className="container hero-inner">
        <SpinBadge />

        <div className="chips">
          <span className="chip">
            <span className="green-dot" aria-hidden="true" />
            Open to work
          </span>
          <span className="chip">Karachi, Pakistan</span>
        </div>

        <p className="mono hero-hello">hello, I'm</p>

        <motion.h1
          className="hero-name"
          aria-label="Rimsha Zia."
          variants={nameVariants}
          initial={reduce ? false : 'hidden'}
          animate="show"
        >
          <span className="word" aria-hidden="true">
            <Letters text="Rimsha" />
          </span>{' '}
          <em className="word" aria-hidden="true">
            <Letters text="Zia." />
          </em>
        </motion.h1>

        <RotatingRole />

        <p className="hero-text">
          Full Stack Developer (MERN) who turns ideas into polished, working products, from an
          eyewear store with AR try-on to a hospital system for eye clinics.
        </p>

        <div className="button-row center">
          <Button variant="accent" className="btn-glow" href="#work">
            See my work
          </Button>
          <Button href={links.cv} target="_blank" rel="noreferrer">
            View CV
          </Button>
        </div>

        <a href="#about" className="scroll-cue">
          SCROLL
          <motion.span
            aria-hidden="true"
            animate={reduce ? undefined : { y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          >
            ↓
          </motion.span>
        </a>
      </div>
    </section>
  );
}
