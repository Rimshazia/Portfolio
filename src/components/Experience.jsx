import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';

const ITEMS = [
  {
    title: 'Software Engineer Intern · PCSIR',
    date: 'Nov 2026 – Present',
    text: 'Pakistan Council of Scientific & Industrial Research. Building an Android chatbot app with Kotlin and Python.',
  },
  {
    title: 'Software Development Intern · Hashmanis',
    date: 'Jan 2026 – Mar 2026',
    text: 'Helped build an ophthalmology EMR system: patient registration, prescription forms and React data-entry modules used by clinical staff.',
  },
  {
    title: 'BS Software Engineering · Virtual University of Pakistan',
    date: 'Graduated 2026',
    text: 'Now also learning with DigiSkills: Full Stack Web Development and Artificial Intelligence with Python (in progress).',
  },
];

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <SectionHeading label="02 · Journey">Experience &amp; education</SectionHeading>
        <ol className="timeline">
          {ITEMS.map((item, i) => (
            <Reveal as="li" key={item.title} className="timeline-item" delay={i * 0.1}>
              <div className="card timeline-card">
                <p className="label">{item.date}</p>
                <h3>{item.title}</h3>
                <p className="muted">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
