import Reveal from './Reveal.jsx';

export default function SectionHeading({ label, children }) {
  return (
    <Reveal className="section-heading">
      <p className="label">{label}</p>
      <h2>{children}</h2>
    </Reveal>
  );
}
