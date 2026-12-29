import Button from './Button.jsx';
import Reveal from './Reveal.jsx';
import { links } from '../data/links.js';

export default function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="container">
        <Reveal>
          <p className="label">05 · Say hello</p>
          <h2 className="contact-title">
            Let's build something <em>lovely</em> together.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="lead">
            Open to full-time, remote and freelance work. Email is the best way to reach me.
          </p>
          <div className="button-row center">
            <Button variant="accent" className="btn-glow" href={links.email}>
              rimshazia746@gmail.com
            </Button>
            <Button href={links.github} target="_blank" rel="noreferrer">
              GitHub
            </Button>
            <Button href={links.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
