import React from 'react';
import { Card } from './Card';

export interface ProjectCardAction {
  label: string;
  url: string;
  variant: 'primary' | 'outline';
}

export interface ProjectCardProps {
  title: string;
  number: string;
  status: string;
  description: string;
  tags: string[];
  actions: ProjectCardAction[];
  className?: string;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  title,
  number,
  status,
  description,
  tags,
  actions,
  className = '',
}) => {
  return (
    <article className={`project-card-item ${className}`}>
      <Card className="project-card glass-panel">
        <div className="project-card-visual" aria-hidden="true">
          <span>{number}</span>
        </div>
        <div className="project-card-content">
          <p className="project-card-status">{status}</p>
          <h3 className="project-card-title">{title}</h3>
          <p className="project-card-description">{description}</p>
          
          {tags.length > 0 && (
            <div className="project-card-tags">
              {tags.map((tag) => (
                <span key={tag} className="project-tag">
                  {tag}
                </span>
              ))}
            </div>
          )}

          <div className="project-card-actions">
            {actions.map((action) => (
              <a
                key={action.url}
                className={`btn btn-${action.variant} project-card-btn`}
                href={action.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${action.label} for ${title} (opens in a new tab)`}
              >
                {action.label}
              </a>
            ))}
          </div>
        </div>
      </Card>
    </article>
  );
};
export default ProjectCard;
