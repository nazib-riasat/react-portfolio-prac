import Badge from './Badge';
import Button from './Button';
import './ProjectCard.css';

export default function ProjectCard({ project, onRemove }) {
  const { id, title, description, tags = [], badgeColor = 'blue', badgeLabel, link } = project;

  return (
    <div className="project-card card animate-fade-in-up">
      <div className="project-card-header">
        <h3 className="project-card-title">{title}</h3>
        {badgeLabel && <Badge color={badgeColor}>{badgeLabel}</Badge>}
      </div>
      <p className="project-card-desc">{description}</p>
      <div className="project-card-tags">
        {tags.map(tag => (
          <Badge key={tag} color="gray">{tag}</Badge>
        ))}
      </div>
      <div className="project-card-actions">
        {link && (
          <Button variant="outline" size="sm" onClick={() => window.open(link, '_blank')}>
            View →
          </Button>
        )}
        {onRemove && (
          <Button variant="danger" size="sm" onClick={() => onRemove(id)}>
            Remove
          </Button>
        )}
      </div>
    </div>
  );
}
