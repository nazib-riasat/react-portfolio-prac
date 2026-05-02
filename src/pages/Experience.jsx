import { useState } from 'react';
import Badge from '../components/Badge';
import Button from '../components/Button';
import './Experience.css';

const SKILLS = [
  { name: 'Python', level: 90, color: '#3b82f6' },
  { name: 'JavaScript / React', level: 80, color: '#f59e0b' },
  { name: 'Machine Learning', level: 78, color: '#8b5cf6' },
  { name: 'Full-Stack Dev', level: 82, color: '#10b981' },
  { name: 'Unity / AR/VR', level: 65, color: '#ef4444' },
];

const EXPERIENCE = [
  {
    role: 'Teaching Assistant – AI/ML',
    company: 'Ostad.ltd',
    period: '2024 – Present',
    desc: 'Facilitated hands-on AI/ML learning sessions, reinforced key concepts, supported debugging, and updated module content including exercises and assessments.',
    badges: ['AI/ML', 'Teaching', 'Python'],
    current: true,
  },
 
  {
    role: 'CSE Student',
    company: 'North South University',
    period: '2022 – Present',
    desc: 'Pursuing BSc in Computer Science and Engineering, exploring full-stack development and machine learning.',
    badges: ['CSE', 'Student'],
    current: true,
  },
];

function SkillBar({ skill, animate }) {
  return (
    <div className="skill-item">
      <div className="skill-meta">
        <span className="skill-name">{skill.name}</span>
        <span className="skill-pct">{skill.level}%</span>
      </div>
      <div className="skill-track">
        <div
          className="skill-fill"
          style={{
            width: animate ? `${skill.level}%` : '0%',
            background: skill.color,
          }}
        />
      </div>
    </div>
  );
}

export default function Experience() {
  const [skillsVisible, setSkillsVisible] = useState(false);
  const [expanded, setExpanded] = useState(null);

  return (
    <div className="experience-page">
      <div className="exp-header">
        <div className="container">
          <h1 className="section-title animate-fade-in-up">Experience & Skills</h1>
          <p className="section-subtitle animate-fade-in-up delay-1">My professional journey and technical expertise</p>
        </div>
      </div>

      <div className="container exp-body">
        {/* Timeline */}
        <section className="exp-section">
          <h2 className="exp-section-title">Work & Academic Experience</h2>
          <div className="timeline">
            {EXPERIENCE.map((exp, i) => (
              <div key={i} className={`timeline-item animate-fade-in-up delay-${i + 1}`}>
                <div className="timeline-dot" />
                <div className="timeline-card card" onClick={() => setExpanded(expanded === i ? null : i)}>
                  <div className="timeline-header">
                    <div>
                      <h3 className="timeline-role">{exp.role}</h3>
                      <div className="timeline-meta">
                        <span className="timeline-company">{exp.company}</span>
                        <span className="timeline-period">{exp.period}</span>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexShrink: 0 }}>
                      {exp.current && <Badge color="green">Active</Badge>}
                      <span className="expand-icon">{expanded === i ? '▲' : '▼'}</span>
                    </div>
                  </div>
                  {expanded === i && (
                    <div className="timeline-body animate-fade-in-up">
                      <p>{exp.desc}</p>
                      <div className="timeline-badges">
                        {exp.badges.map(b => <Badge key={b} color="blue">{b}</Badge>)}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section className="exp-section">
          <div className="skills-header">
            <h2 className="exp-section-title">Technical Skills</h2>
            <Button variant="outline" size="sm" onClick={() => setSkillsVisible(!skillsVisible)}>
              {skillsVisible ? 'Hide Skills' : 'Show Skills'}
            </Button>
          </div>
          {skillsVisible && (
            <div className="skills-grid animate-fade-in-up">
              {SKILLS.map((skill, i) => (
                <SkillBar key={skill.name} skill={skill} animate={true} />
              ))}
            </div>
          )}
          {!skillsVisible && (
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Click "Show Skills" to reveal technical proficiencies.
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
