/**
 * Export Utilities
 * Functions to export portfolio as HTML or React component
 */

/**
 * Generate HTML file content from portfolio data
 * @param {Object} data - Portfolio data
 * @param {string} theme - Current theme (light/dark)
 * @returns {string} - Complete HTML document
 */
export const generateHTMLExport = (data, theme) => {
  const isDark = theme === 'dark';
  
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${data.name || 'Portfolio'} - ${data.role || 'Professional'}</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: ${isDark ? '#e4e4e7' : '#333'};
            background-color: ${isDark ? '#18181b' : '#ffffff'};
        }
        
        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 20px;
        }
        
        .hero {
            text-align: center;
            padding: 60px 20px;
            background: ${isDark ? 'linear-gradient(135deg, #1e40af 0%, #7c3aed 100%)' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'};
            color: white;
            border-radius: 10px;
            margin-bottom: 40px;
        }
        
        .hero h1 {
            font-size: 3rem;
            margin-bottom: 10px;
        }
        
        .hero h2 {
            font-size: 1.5rem;
            font-weight: 300;
            opacity: 0.9;
        }
        
        section {
            margin-bottom: 50px;
        }
        
        h2 {
            font-size: 2rem;
            margin-bottom: 20px;
            color: ${isDark ? '#a78bfa' : '#667eea'};
        }
        
        .about {
            font-size: 1.1rem;
            line-height: 1.8;
        }
        
        .skills {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
        }
        
        .skill-tag {
            background: ${isDark ? '#3f3f46' : '#f3f4f6'};
            color: ${isDark ? '#e4e4e7' : '#374151'};
            padding: 8px 16px;
            border-radius: 20px;
            font-size: 0.9rem;
        }
        
        .projects {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 20px;
        }
        
        .project-card {
            background: ${isDark ? '#27272a' : '#f9fafb'};
            border: 1px solid ${isDark ? '#3f3f46' : '#e5e7eb'};
            border-radius: 10px;
            padding: 20px;
            transition: transform 0.3s;
        }
        
        .project-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 20px rgba(0,0,0,0.1);
        }
        
        .project-card h3 {
            color: ${isDark ? '#a78bfa' : '#667eea'};
            margin-bottom: 10px;
        }
        
        .tech-stack {
            color: ${isDark ? '#9ca3af' : '#6b7280'};
            font-size: 0.85rem;
            margin-top: 10px;
            font-style: italic;
        }
        
        .education-item {
            background: ${isDark ? '#27272a' : '#f9fafb'};
            padding: 15px;
            border-radius: 8px;
            margin-bottom: 15px;
        }
        
        .contact {
            text-align: center;
        }
        
        .contact a {
            color: ${isDark ? '#a78bfa' : '#667eea'};
            text-decoration: none;
            margin: 0 15px;
            font-size: 1.1rem;
        }
        
        .social-links {
            margin-top: 20px;
        }
        
        .social-links a {
            display: inline-block;
            margin: 0 10px;
            padding: 10px 20px;
            background: ${isDark ? '#3f3f46' : '#667eea'};
            color: white;
            text-decoration: none;
            border-radius: 5px;
            transition: opacity 0.3s;
        }
        
        .social-links a:hover {
            opacity: 0.8;
        }
        
        @media (max-width: 768px) {
            .hero h1 {
                font-size: 2rem;
            }
            
            .hero h2 {
                font-size: 1.2rem;
            }
            
            .projects {
                grid-template-columns: 1fr;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <!-- Hero Section -->
        <section class="hero">
            <h1>${data.name || 'Your Name'}</h1>
            <h2>${data.role || 'Your Role'}</h2>
        </section>
        
        <!-- About Section -->
        ${data.bio ? `
        <section class="about-section">
            <h2>About Me</h2>
            <p class="about">${data.bio}</p>
        </section>
        ` : ''}
        
        <!-- Skills Section -->
        ${data.skills && data.skills.length > 0 ? `
        <section>
            <h2>Skills</h2>
            <div class="skills">
                ${data.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
            </div>
        </section>
        ` : ''}
        
        <!-- Projects Section -->
        ${data.projects && data.projects.length > 0 ? `
        <section>
            <h2>Projects</h2>
            <div class="projects">
                ${data.projects.map(project => `
                <div class="project-card">
                    <h3>${project.title || 'Project Title'}</h3>
                    <p>${project.description || ''}</p>
                    ${project.techStack ? `<p class="tech-stack">Tech Stack: ${project.techStack}</p>` : ''}
                </div>
                `).join('')}
            </div>
        </section>
        ` : ''}
        
        <!-- Education Section -->
        ${data.education && data.education.length > 0 ? `
        <section>
            <h2>Education</h2>
            ${data.education.map(edu => `
            <div class="education-item">
                <h3>${edu.degree || ''}</h3>
                <p>${edu.institution || ''}</p>
                ${edu.year ? `<p><em>${edu.year}</em></p>` : ''}
            </div>
            `).join('')}
        </section>
        ` : ''}
        
        <!-- Contact Section -->
        <section class="contact">
            <h2>Contact</h2>
            ${data.email ? `<p><a href="mailto:${data.email}">${data.email}</a></p>` : ''}
            ${data.phone ? `<p><a href="tel:${data.phone}">${data.phone}</a></p>` : ''}
            
            ${(data.github || data.linkedin) ? `
            <div class="social-links">
                ${data.github ? `<a href="${data.github}" target="_blank">GitHub</a>` : ''}
                ${data.linkedin ? `<a href="${data.linkedin}" target="_blank">LinkedIn</a>` : ''}
            </div>
            ` : ''}
        </section>
    </div>
</body>
</html>`;

  return html;
};

/**
 * Download HTML file
 * @param {string} htmlContent - HTML string
 * @param {string} filename - File name
 */
export const downloadHTML = (htmlContent, filename = 'portfolio.html') => {
  const blob = new Blob([htmlContent], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

/**
 * Generate React component code from portfolio data
 * @param {Object} data - Portfolio data
 * @returns {string} - React component code
 */
export const generateReactComponent = (data) => {
  return `import React from 'react';

const Portfolio = () => {
  const portfolioData = ${JSON.stringify(data, null, 2)};

  return (
    <div className="portfolio-container">
      {/* Hero Section */}
      <section className="hero">
        <h1>{portfolioData.name}</h1>
        <h2>{portfolioData.role}</h2>
      </section>

      {/* About Section */}
      {portfolioData.bio && (
        <section className="about">
          <h2>About Me</h2>
          <p>{portfolioData.bio}</p>
        </section>
      )}

      {/* Skills Section */}
      {portfolioData.skills && portfolioData.skills.length > 0 && (
        <section className="skills-section">
          <h2>Skills</h2>
          <div className="skills">
            {portfolioData.skills.map((skill, index) => (
              <span key={index} className="skill-tag">{skill}</span>
            ))}
          </div>
        </section>
      )}

      {/* Projects Section */}
      {portfolioData.projects && portfolioData.projects.length > 0 && (
        <section className="projects-section">
          <h2>Projects</h2>
          <div className="projects">
            {portfolioData.projects.map((project, index) => (
              <div key={index} className="project-card">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                {project.techStack && (
                  <p className="tech-stack">Tech Stack: {project.techStack}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education Section */}
      {portfolioData.education && portfolioData.education.length > 0 && (
        <section className="education-section">
          <h2>Education</h2>
          {portfolioData.education.map((edu, index) => (
            <div key={index} className="education-item">
              <h3>{edu.degree}</h3>
              <p>{edu.institution}</p>
              {edu.year && <p><em>{edu.year}</em></p>}
            </div>
          ))}
        </section>
      )}

      {/* Contact Section */}
      <section className="contact">
        <h2>Contact</h2>
        {portfolioData.email && (
          <p><a href={\`mailto:\${portfolioData.email}\`}>{portfolioData.email}</a></p>
        )}
        {portfolioData.phone && (
          <p><a href={\`tel:\${portfolioData.phone}\`}>{portfolioData.phone}</a></p>
        )}
        
        <div className="social-links">
          {portfolioData.github && (
            <a href={portfolioData.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          )}
          {portfolioData.linkedin && (
            <a href={portfolioData.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          )}
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
`;
};

/**
 * Copy text to clipboard
 * @param {string} text - Text to copy
 */
export const copyToClipboard = (text) => {
  navigator.clipboard.writeText(text).then(() => {
    alert('React component copied to clipboard!');
  }).catch(err => {
    console.error('Failed to copy:', err);
  });
};
