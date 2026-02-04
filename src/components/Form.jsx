import React from 'react';

/**
 * Form Component
 * Input form for collecting portfolio information from users
 */
const Form = ({ formData, handleInputChange, handleProjectChange, addProject, removeProject, handleEducationChange, addEducation, removeEducation, enhanceContent }) => {
  
  return (
    <div className="form-container">
      <h2>📝 Create Your Portfolio</h2>
      
      {/* Basic Information */}
      <div className="form-section">
        <h3>Basic Information</h3>
        
        <div className="form-group">
          <label htmlFor="name">Full Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="John Doe"
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="role">Role / Title *</label>
          <input
            type="text"
            id="role"
            name="role"
            value={formData.role}
            onChange={handleInputChange}
            placeholder="Frontend Developer"
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="bio">About / Bio</label>
          <textarea
            id="bio"
            name="bio"
            value={formData.bio}
            onChange={handleInputChange}
            placeholder="Tell us about yourself..."
            rows="4"
          />
          <button 
            type="button" 
            className="enhance-btn"
            onClick={() => enhanceContent('bio')}
          >
            ✨ Enhance with AI
          </button>
        </div>
      </div>
      
      {/* Skills */}
      <div className="form-section">
        <h3>Skills</h3>
        <div className="form-group">
          <label htmlFor="skills">Skills (comma-separated)</label>
          <input
            type="text"
            id="skills"
            name="skills"
            value={formData.skills}
            onChange={handleInputChange}
            placeholder="JavaScript, React, Node.js, CSS"
          />
          <button 
            type="button" 
            className="enhance-btn"
            onClick={() => enhanceContent('skills')}
          >
            ✨ Format Skills
          </button>
        </div>
      </div>
      
      {/* Projects */}
      <div className="form-section">
        <h3>Projects</h3>
        {formData.projects.map((project, index) => (
          <div key={index} className="project-input-group">
            <div className="project-header">
              <h4>Project {index + 1}</h4>
              {formData.projects.length > 1 && (
                <button
                  type="button"
                  className="remove-btn"
                  onClick={() => removeProject(index)}
                >
                  Remove
                </button>
              )}
            </div>
            
            <div className="form-group">
              <label htmlFor={`project-title-${index}`}>Project Title</label>
              <input
                type="text"
                id={`project-title-${index}`}
                value={project.title}
                onChange={(e) => handleProjectChange(index, 'title', e.target.value)}
                placeholder="Project Name"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor={`project-description-${index}`}>Description</label>
              <textarea
                id={`project-description-${index}`}
                value={project.description}
                onChange={(e) => handleProjectChange(index, 'description', e.target.value)}
                placeholder="Describe your project..."
                rows="3"
              />
              <button 
                type="button" 
                className="enhance-btn"
                onClick={() => enhanceContent('project', index)}
              >
                ✨ Enhance Description
              </button>
            </div>
            
            <div className="form-group">
              <label htmlFor={`project-tech-${index}`}>Tech Stack</label>
              <input
                type="text"
                id={`project-tech-${index}`}
                value={project.techStack}
                onChange={(e) => handleProjectChange(index, 'techStack', e.target.value)}
                placeholder="React, Node.js, MongoDB"
              />
            </div>
          </div>
        ))}
        
        <button 
          type="button" 
          className="add-btn"
          onClick={addProject}
        >
          + Add Another Project
        </button>
      </div>
      
      {/* Education */}
      <div className="form-section">
        <h3>Education</h3>
        {formData.education.map((edu, index) => (
          <div key={index} className="education-input-group">
            <div className="project-header">
              <h4>Education {index + 1}</h4>
              {formData.education.length > 1 && (
                <button
                  type="button"
                  className="remove-btn"
                  onClick={() => removeEducation(index)}
                >
                  Remove
                </button>
              )}
            </div>
            
            <div className="form-group">
              <label htmlFor={`edu-degree-${index}`}>Degree</label>
              <input
                type="text"
                id={`edu-degree-${index}`}
                value={edu.degree}
                onChange={(e) => handleEducationChange(index, 'degree', e.target.value)}
                placeholder="B.S. Computer Science"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor={`edu-institution-${index}`}>Institution</label>
              <input
                type="text"
                id={`edu-institution-${index}`}
                value={edu.institution}
                onChange={(e) => handleEducationChange(index, 'institution', e.target.value)}
                placeholder="University Name"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor={`edu-year-${index}`}>Year</label>
              <input
                type="text"
                id={`edu-year-${index}`}
                value={edu.year}
                onChange={(e) => handleEducationChange(index, 'year', e.target.value)}
                placeholder="2020 - 2024"
              />
            </div>
          </div>
        ))}
        
        <button 
          type="button" 
          className="add-btn"
          onClick={addEducation}
        >
          + Add Another Education
        </button>
      </div>
      
      {/* Contact Information */}
      <div className="form-section">
        <h3>Contact Information</h3>
        
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="your.email@example.com"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="phone">Phone</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            placeholder="+1 (555) 123-4567"
          />
        </div>
      </div>
      
      {/* Social Links */}
      <div className="form-section">
        <h3>Social Links</h3>
        
        <div className="form-group">
          <label htmlFor="github">GitHub URL</label>
          <input
            type="url"
            id="github"
            name="github"
            value={formData.github}
            onChange={handleInputChange}
            placeholder="https://github.com/yourusername"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="linkedin">LinkedIn URL</label>
          <input
            type="url"
            id="linkedin"
            name="linkedin"
            value={formData.linkedin}
            onChange={handleInputChange}
            placeholder="https://linkedin.com/in/yourusername"
          />
        </div>
      </div>
    </div>
  );
};

export default Form;
