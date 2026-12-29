import { motion, useReducedMotion } from 'framer-motion';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import Caret from './Caret.jsx';

const K = ({ children }) => <span className="tk-keyword">{children}</span>;
const P = ({ children }) => <span className="tk-key">{children}</span>;
const S = ({ children }) => <span className="tk-string">{children}</span>;

function CodeCard() {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className="code-card"
      animate={reduce ? undefined : { y: [0, -12, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
    >
      <div className="code-bar">
        <span className="code-dot" />
        <span className="code-dot" />
        <span className="code-dot" />
        <span className="code-file">rimsha.js</span>
      </div>
      <pre>
        <code>
          <K>const</K> rimsha = {'{\n'}
          {'  '}<P>role</P>: <S>'Full Stack Developer'</S>,{'\n'}
          {'  '}<P>stack</P>: [<S>'React'</S>,<S>'Node'</S>,<S>'MongoDB'</S>],{'\n'}
          {'  '}<P>now</P>: <S>'Android chatbot @ PCSIR'</S>,{'\n'}
          {'  '}<P>loves</P>: [<S>'3D'</S>,<S>'painting'</S>,<S>'badminton'</S>]{'\n'}
          {'};\n'}
          <span className="tk-comment">// building something lovely</span>
          <Caret />
        </code>
      </pre>
    </motion.div>
  );
}

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container about-grid">
        <div>
          <SectionHeading label="00 · About">
            Clean code, <em>thoughtful</em> design.
          </SectionHeading>
          <Reveal as="p" className="lead" delay={0.1}>
            Software Engineering graduate and Software Engineer Intern at PCSIR. I've built and
            deployed real full-stack apps, care about security and responsive, friendly interfaces,
            and love adding a bit of 3D and motion to the web.
          </Reveal>
        </div>
        <Reveal delay={0.15}>
          <CodeCard />
        </Reveal>
      </div>
    </section>
  );
}
