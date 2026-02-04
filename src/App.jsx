import { useState, useEffect } from 'react';
import './App.css';
import Form from './components/Form';
import Preview from './components/Preview';
import ThemeToggle from './components/ThemeToggle';
import { 
  enhanceBio, 
  enhanceProjectDescription, 
  enhanceSkills,
  enhanceRole 
} from './utils/aiEnhancer';
import { 
  generateHTMLExport, 
  downloadHTML, 
  generateReactComponent,
  copyToClipboard 
} from './utils/exportUtils';

/**
 * Main App Component
 * Manages state and orchestrates the portfolio generator
 */
function App() {
  // Theme state
  const [theme, setTheme] = useState('light');
  
  // Form data state
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    bio: '',
    skills: '',
    projects: [
      { title: '', description: '', techStack: '' }
    ],
    education: [
      { degree: '', institution: '', year: '' }
    ],
    email: '',
    phone: '',
    github: '',
    linkedin: ''
  });

  // Apply theme to document
  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  /**
   * Toggle between light and dark theme
   */
  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  /**
   * Handle input changes for basic fields
   */
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  /**
   * Handle project field changes
   */
  const handleProjectChange = (index, field, value) => {
    const updatedProjects = [...formData.projects];
    updatedProjects[index][field] = value;
    setFormData(prev => ({
      ...prev,
      projects: updatedProjects
    }));
  };

  /**
   * Add a new project
   */
  const addProject = () => {
    setFormData(prev => ({
      ...prev,
      projects: [...prev.projects, { title: '', description: '', techStack: '' }]
    }));
  };

  /**
   * Remove a project
   */
  const removeProject = (index) => {
    const updatedProjects = formData.projects.filter((_, i) => i !== index);
    setFormData(prev => ({
      ...prev,
      projects: updatedProjects
    }));
  };

  /**
   * Handle education field changes
   */
  const handleEducationChange = (index, field, value) => {
    const updatedEducation = [...formData.education];
    updatedEducation[index][field] = value;
    setFormData(prev => ({
      ...prev,
      education: updatedEducation
    }));
  };

  /**
   * Add a new education entry
   */
  const addEducation = () => {
    setFormData(prev => ({
      ...prev,
      education: [...prev.education, { degree: '', institution: '', year: '' }]
    }));
  };

  /**
   * Remove an education entry
   */
  const removeEducation = (index) => {
    const updatedEducation = formData.education.filter((_, i) => i !== index);
    setFormData(prev => ({
      ...prev,
      education: updatedEducation
    }));
  };

  /**
   * Enhance content using mock AI
   */
  const enhanceContent = (type, index = null) => {
    if (type === 'bio') {
      const enhanced = enhanceBio(formData.bio);
      setFormData(prev => ({ ...prev, bio: enhanced }));
      alert('✨ Bio enhanced!');
    } 
    else if (type === 'project' && index !== null) {
      const enhanced = enhanceProjectDescription(formData.projects[index].description);
      const updatedProjects = [...formData.projects];
      updatedProjects[index].description = enhanced;
      setFormData(prev => ({ ...prev, projects: updatedProjects }));
      alert('✨ Project description enhanced!');
    }
    else if (type === 'skills') {
      const enhancedSkills = enhanceSkills(formData.skills);
      setFormData(prev => ({ 
        ...prev, 
        skills: enhancedSkills.join(', ') 
      }));
      alert('✨ Skills formatted!');
    }
  };

  /**
   * Export portfolio as HTML file
   */
  const handleExportHTML = () => {
    // Prepare data with parsed skills
    const exportData = {
      ...formData,
      skills: Array.isArray(formData.skills) 
        ? formData.skills 
        : formData.skills.split(',').map(s => s.trim()).filter(s => s)
    };
    
    const htmlContent = generateHTMLExport(exportData, theme);
    const filename = formData.name 
      ? `${formData.name.replace(/\s+/g, '_')}_portfolio.html`
      : 'portfolio.html';
    
    downloadHTML(htmlContent, filename);
    alert('✅ Portfolio exported as HTML!');
  };

  /**
   * Export portfolio as React component
   */
  const handleExportReact = () => {
    // Prepare data with parsed skills
    const exportData = {
      ...formData,
      skills: Array.isArray(formData.skills) 
        ? formData.skills 
        : formData.skills.split(',').map(s => s.trim()).filter(s => s)
    };
    
    const reactCode = generateReactComponent(exportData);
    copyToClipboard(reactCode);
  };

  return (
    <div className={`app ${theme}`}>
      {/* Header */}
      <header className="app-header">
        <h1>🎨 AI Portfolio Generator</h1>
        <p className="tagline">Create your professional portfolio in minutes</p>
        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
      </header>

      {/* Main Content */}
      <div className="main-content">
        {/* Form Section */}
        <div className="form-wrapper">
          <Form 
            formData={formData}
            handleInputChange={handleInputChange}
            handleProjectChange={handleProjectChange}
            addProject={addProject}
            removeProject={removeProject}
            handleEducationChange={handleEducationChange}
            addEducation={addEducation}
            removeEducation={removeEducation}
            enhanceContent={enhanceContent}
          />
        </div>

        {/* Preview Section */}
        <div className="preview-wrapper">
          <Preview formData={formData} theme={theme} />
          
          {/* Export Buttons */}
          <div className="export-buttons">
            <button 
              className="export-btn html-export"
              onClick={handleExportHTML}
              disabled={!formData.name}
            >
              📥 Export as HTML
            </button>
            <button 
              className="export-btn react-export"
              onClick={handleExportReact}
              disabled={!formData.name}
            >
              ⚛️ Copy React Component
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="app-footer">
        <p>Built with React & ❤️ | AI-Enhanced Portfolio Generator</p>
      </footer>
    </div>
  );
}

export default App;
