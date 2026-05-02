import { useState } from 'react';
import Badge from '../components/Badge';
import Button from '../components/Button';
import Alert from '../components/Alert';
import ProjectCard from '../components/ProjectCard';
import './Home.css';

const INITIAL_PROJECTS = [
  {
    id: 1, title: 'HridPindo – Cardiac Rehab PWA',
    description: 'Remote cardiac rehabilitation platform for patients in Bangladesh. Built with Next.js, Supabase, Capacitor.js, and Gemini AI.',
    tags: ['Next.js', 'Supabase', 'AI', 'PWA'], badgeColor: 'red', badgeLabel: 'Healthcare',
    link: 'https://github.com',
  },
  {
    id: 2, title: 'Visual Bug Detection – Video Games',
    description: 'ResNet-18 + BiLSTM model achieving ~85.78% F1 on automated video game visual bug detection. Dataset: 78K labeled clips.',
    tags: ['PyTorch', 'ResNet', 'BiLSTM', 'ML'], badgeColor: 'purple', badgeLabel: 'Research',
    link: 'https://github.com',
  },
  {
    id: 3, title: 'SkillMatch – Job Intelligence',
    description: 'AI-powered Canadian job market intelligence platform targeting multiple roles including SWE, DevOps, and ML.',
    tags: ['React', 'Python', 'NLP'], badgeColor: 'green', badgeLabel: 'Portfolio',
  },
];

let nextId = 4;

export default function Home({ onNavigate }) {
  const [projects, setProjects] = useState(INITIAL_PROJECTS);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newProject, setNewProject] = useState({ title: '', description: '', tags: '' });
  const [addError, setAddError] = useState('');
  const [showBanner, setShowBanner] = useState(true);

  const handleAddProject = () => {
    if (!newProject.title.trim() || !newProject.description.trim()) {
      setAddError('Title and description are required.');
      return;
    }
    const project = {
      id: nextId++,
      title: newProject.title.trim(),
      description: newProject.description.trim(),
      tags: newProject.tags.split(',').map(t => t.trim()).filter(Boolean),
      badgeColor: 'blue',
      badgeLabel: 'New',
    };
    setProjects(prev => [...prev, project]);
    setNewProject({ title: '', description: '', tags: '' });
    setShowAddForm(false);
    setAddError('');
  };

  const handleRemove = (id) => {
    setProjects(prev => prev.filter(p => p.id !== id));
  };

  return (
    <div className="home-page">
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="container hero-content">
          <div className="hero-text animate-fade-in-up">
            <div className="hero-eyebrow">
              <span className="hero-dot" />
              <span>Open for Opportunities</span>
            </div>
            <h1 className="hero-title">
              I'm <span className="hero-name">Nazib Riasat</span>
            </h1>
            <p className="hero-subtitle">
              CSE major at North South University · Aspiring Software Engineer · AI/ML Researcher
            </p>
            <div className="hero-badges animate-fade-in-up delay-1">
              <Badge color="blue">Full-Stack Development</Badge>
              <Badge color="purple">Machine Learning</Badge>
              <Badge color="green">Python</Badge>
              <Badge color="gray">JavaScript</Badge>
            </div>
            <div className="hero-actions animate-fade-in-up delay-2">
              <Button variant="gold" onClick={() => onNavigate('contact')}>Get in Touch</Button>
              <Button variant="outline" onClick={() => onNavigate('experience')}>View Work</Button>
            </div>
          </div>
          <div className="hero-image animate-fade-in-up delay-1">
            <div className="hero-img-wrap">
              <img src="Me.png" alt="Nazib Riasat" className="profile-photo" />
              <div className="hero-img-glow" />
            </div>
          </div>
        </div>
      </section>

      <div className="container home-body">
        {/* Welcome Banner */}
        {showBanner && (
          <Alert type="info" onDismiss={() => setShowBanner(false)}>
            <strong>Welcome!</strong> Explore my projects, travels, and foodie adventures. Feel free to reach out!
          </Alert>
        )}

        {/* Projects Section */}
        <section className="section">
          <div className="section-header">
            <div>
              <h2 className="section-title">Projects</h2>
              <p className="section-subtitle">Things I've built and explored</p>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <Button variant="primary" size="sm" onClick={() => setShowAddForm(!showAddForm)}>
                {showAddForm ? '✕ Cancel' : '+ Add Project'}
              </Button>
            </div>
          </div>

          {/* Add Project Form */}
          {showAddForm && (
            <div className="add-project-form card animate-fade-in-up">
              <h3 style={{ marginBottom: '1rem', fontSize: '1rem', fontFamily: "'DM Sans'" }}>Add New Project</h3>
              {addError && <Alert type="error" dismissible={false}>{addError}</Alert>}
              <div className="form-group">
                <label className="form-label">Project Title *</label>
                <input
                  className="form-input"
                  placeholder="My Awesome Project"
                  value={newProject.title}
                  onChange={e => { setNewProject(p => ({ ...p, title: e.target.value })); setAddError(''); }}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Description *</label>
                <textarea
                  className="form-textarea"
                  rows={3}
                  placeholder="Brief project description..."
                  value={newProject.description}
                  onChange={e => { setNewProject(p => ({ ...p, description: e.target.value })); setAddError(''); }}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Tags (comma-separated)</label>
                <input
                  className="form-input"
                  placeholder="React, Python, ML"
                  value={newProject.tags}
                  onChange={e => setNewProject(p => ({ ...p, tags: e.target.value }))}
                />
              </div>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <Button variant="primary" onClick={handleAddProject}>Add Project</Button>
                <Button variant="ghost" onClick={() => { setShowAddForm(false); setAddError(''); }}>Cancel</Button>
              </div>
            </div>
          )}

          <div className="projects-grid">
            {projects.map((p, i) => (
              <div key={p.id} className={`delay-${i % 4}`}>
                <ProjectCard project={p} onRemove={handleRemove} />
              </div>
            ))}
            {projects.length === 0 && (
              <div className="empty-state">
                <p>No projects yet. Add one above!</p>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
