import React from 'react';
import ProjectCard from './ProjectCard';

/**
 * Preview Component
 * Live preview of the generated portfolio
 */
const Preview = ({ formData, theme }) => {
  // Parse skills if it's a string
  const skillsArray = Array.isArray(formData.skills) 
    ? formData.skills 
    : formData.skills.split(',').map(s => s.trim()).filter(s => s);

  return (
    <div className={`preview-container ${theme}`}>
      <h2>👁️ Live Preview</h2>
      
      <div className="portfolio-preview">
        {/* Hero Section */}
        <section className="preview-hero">
          <h1>{formData.name || 'Your Name'}</h1>
          <h2>{formData.role || 'Your Role'}</h2>
        </section>
        
        {/* About Section */}
        {formData.bio && (
          <section className="preview-section">
            <h3 className="section-title">About Me</h3>
            <p className="about-text">{formData.bio}</p>
          </section>
        )}
        
        {/* Skills Section */}
        {skillsArray.length > 0 && (
          <section className="preview-section">
            <h3 className="section-title">Skills</h3>
            <div className="skills-container">
              {skillsArray.map((skill, index) => (
                <span key={index} className="skill-tag">
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}
        
        {/* Projects Section */}
        {formData.projects && formData.projects.length > 0 && 
         formData.projects.some(p => p.title || p.description) && (
          <section className="preview-section">
            <h3 className="section-title">Projects</h3>
            <div className="projects-grid">
              {formData.projects
                .filter(project => project.title || project.description)
                .map((project, index) => (
                  <ProjectCard key={index} project={project} />
                ))}
            </div>
          </section>
        )}
        
        {/* Education Section */}
        {formData.education && formData.education.length > 0 && 
         formData.education.some(e => e.degree || e.institution) && (
          <section className="preview-section">
            <h3 className="section-title">Education</h3>
            {formData.education
              .filter(edu => edu.degree || edu.institution)
              .map((edu, index) => (
                <div key={index} className="education-item">
                  {edu.degree && <h4>{edu.degree}</h4>}
                  {edu.institution && <p className="institution">{edu.institution}</p>}
                  {edu.year && <p className="year"><em>{edu.year}</em></p>}
                </div>
              ))}
          </section>
        )}
        
        {/* Contact Section */}
        {(formData.email || formData.phone || formData.github || formData.linkedin) && (
          <section className="preview-section contact-section">
            <h3 className="section-title">Contact</h3>
            <div className="contact-info">
              {formData.email && (
                <p>
                  <strong>Email:</strong>{' '}
                  <a href={`mailto:${formData.email}`}>{formData.email}</a>
                </p>
              )}
              {formData.phone && (
                <p>
                  <strong>Phone:</strong>{' '}
                  <a href={`tel:${formData.phone}`}>{formData.phone}</a>
                </p>
              )}
            </div>
            
            {(formData.github || formData.linkedin) && (
              <div className="social-links">
                {formData.github && (
                  <a 
                    href={formData.github} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="social-link"
                  >
                    GitHub
                  </a>
                )}
                {formData.linkedin && (
                  <a 
                    href={formData.linkedin} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="social-link"
                  >
                    LinkedIn
                  </a>
                )}
              </div>
            )}
          </section>
        )}
        
        {/* Empty State */}
        {!formData.name && !formData.role && !formData.bio && (
          <div className="empty-state">
            <p>👈 Fill out the form to see your portfolio preview</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Preview;
