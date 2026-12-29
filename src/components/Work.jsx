import { useState } from 'react';
import Button from './Button.jsx';
import ChatMockup from './ChatMockup.jsx';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import { projects, moreProjects } from '../data/projects.js';

function Screenshot({ src, title, mockup }) {
  const [missing, setMissing] = useState(false);

  return (
    <div className="shot">
      {missing && mockup === 'chat' ? (
        <ChatMockup />
      ) : missing ? (
        <div className="shot-placeholder">
          <span>{title}</span>
          <small>screenshot coming soon</small>
        </div>
      ) : (
        <img
          src={src}
          alt={`${title} screenshot`}
          loading="lazy"
          onError={() => setMissing(true)}
        />
      )}
    </div>
  );
}

function ProjectCard({ project, delay }) {
  const { title, badge, description, chips, link, note, image, mockup } = project;

  return (
    <Reveal as="article" className="card project-card" delay={delay} lift>
      <Screenshot src={image} title={title} mockup={mockup} />
      <div className="project-body">
        <div className="project-title">
          <h3>{title}</h3>
          {badge && <span className="badge">{badge}</span>}
        </div>
        <p className="muted">{description}</p>
        <ul className="chips chips-left">
          {chips.map((chip) => (
            <li key={chip} className="chip chip-small">
              {chip}
            </li>
          ))}
        </ul>
        <div className="project-footer">
          {link ? (
            <Button variant="accent" className="btn-small" href={link.href} target="_blank" rel="noreferrer">
              {link.label}
            </Button>
          ) : (
            <span className="mono muted">{note}</span>
          )}
        </div>
      </div>
    </Reveal>
  );
}

export default function Work() {
  return (
    <section className="section" id="work">
      <div className="container">
        <SectionHeading label="01 · Selected work">Projects I've built</SectionHeading>

        <div className="grid grid-3">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} delay={i * 0.1} />
          ))}
        </div>

        <Reveal>
          <h3 className="subheading">More things I've made</h3>
        </Reveal>
        <div className="grid grid-3">
          {moreProjects.map((item, i) => (
            <Reveal as="article" key={item.title} className="card small-card" delay={i * 0.1} lift>
              <h4>{item.title}</h4>
              <p className="muted">{item.description}</p>
              <a className="text-link" href={item.href} target="_blank" rel="noreferrer">
                View on GitHub ↗
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
