import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';

const GROUPS = [
  { title: 'Frontend', items: ['React', 'Vite', 'Framer Motion', 'HTML', 'CSS', 'Tailwind'] },
  { title: 'Backend & data', items: ['Node.js', 'Express', 'REST APIs', 'MongoDB', 'Atlas'] },
  {
    title: 'Mobile, 3D & AI',
    items: ['Android (Kotlin)', 'Python', 'Three.js', 'MediaPipe', 'Blender'],
  },
  {
    title: 'Tools & creative',
    items: ['Git', 'GitHub', 'DigitalOcean', 'Cloudinary', 'Google Flow AI videos'],
  },
];

export default function Stack() {
  return (
    <section className="section" id="stack">
      <div className="container">
        <SectionHeading label="03 · Toolkit">What I work with</SectionHeading>
        <div className="grid grid-4">
          {GROUPS.map((group, i) => (
            <Reveal key={group.title} className="card stack-card" delay={i * 0.08} lift>
              <h3>{group.title}</h3>
              <ul className="chips chips-left">
                {group.items.map((item) => (
                  <li key={item} className="chip chip-small">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
