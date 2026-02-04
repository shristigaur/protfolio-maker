import React from 'react';

/**
 * ProjectCard Component
 * Displays individual project information in a card format
 */
const ProjectCard = ({ project }) => {
  return (
    <div className="project-card">
      <h3>{project.title || 'Untitled Project'}</h3>
      <p className="project-description">
        {project.description || 'No description provided'}
      </p>
      {project.techStack && (
        <p className="tech-stack">
          <strong>Tech Stack:</strong> {project.techStack}
        </p>
      )}
    </div>
  );
};

export default ProjectCard;
