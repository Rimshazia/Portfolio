import { GitHubCalendar } from 'react-github-calendar';
import Button from './Button.jsx';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import { links } from '../data/links.js';

const CALENDAR_COLORS = {
  lavender: ['#2A2440', '#4B3B73', '#7D62B8', '#CDB4FF'],
  blush: ['#F1E4E8', '#E3B9CB', '#C47A9F', '#7B3F76'],
};

// GitHub reports 5 activity levels and the palette has 4, so the top two share a color.
const toScale = (colors) => [...colors, colors[colors.length - 1]];

const THEME = {
  dark: toScale(CALENDAR_COLORS.lavender),
  light: toScale(CALENDAR_COLORS.blush),
};

export default function Resume({ theme }) {
  return (
    <section className="section" id="cv">
      <div className="container">
        <SectionHeading label="04 · Résumé">
          On paper <em>and</em> in commits
        </SectionHeading>
        <div className="resume-grid">
          <Reveal className="card cv-card" lift>
            <h3>My CV, one click away</h3>
            <p className="muted">
              One page with my experience, projects and skills. Open it here or save the PDF.
            </p>
            <div className="button-row">
              <Button variant="accent" href={links.cv} download>
                Download CV
              </Button>
              <Button href={links.cv} target="_blank" rel="noreferrer">
                View CV
              </Button>
            </div>
          </Reveal>

          <Reveal className="card github-card" delay={0.1} lift>
            <div className="github-head">
              <h3>GitHub activity</h3>
              <a className="text-link" href={links.github} target="_blank" rel="noreferrer">
                @{links.githubUser}
              </a>
            </div>
            <div className="calendar-scroll">
              <GitHubCalendar
                username={links.githubUser}
                theme={THEME}
                colorScheme={theme === 'blush' ? 'light' : 'dark'}
                blockSize={10}
                blockMargin={3}
                fontSize={12}
                labels={{ totalCount: 'Contributions in the last year: {{count}}' }}
                errorMessage="Couldn't load contributions right now. See them on GitHub."
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
