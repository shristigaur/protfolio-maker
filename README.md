# 🎨 AI-Based Portfolio Generator

A modern, responsive web application that allows students and professionals to generate a complete portfolio website without writing any code. Built with React and JavaScript, featuring AI-powered content enhancement and multiple export options.

![Portfolio Generator](https://img.shields.io/badge/React-v19-blue) ![License](https://img.shields.io/badge/license-MIT-green)

## ✨ Features

### 📝 Comprehensive Input Form
- **Personal Information**: Name, role/title, bio
- **Skills Management**: Add and format technical skills
- **Project Showcase**: Multiple projects with descriptions and tech stacks
- **Education Details**: Academic background and qualifications
- **Contact Information**: Email, phone, and social links (GitHub, LinkedIn)

### 🤖 AI Content Enhancement
Mock AI-powered text improvements that:
- Enhance bio grammar and tone
- Convert simple text into professional portfolio language
- Format skills with proper capitalization
- Improve project descriptions with technical terminology
- All processing happens client-side (no backend required)

### 👁️ Live Preview
- Real-time portfolio preview as you type
- See changes instantly
- Preview includes:
  - Hero section with name and title
  - About section with enhanced bio
  - Skills section with formatted tags
  - Projects section with card layout
  - Education timeline
  - Contact information and social links

### 🎨 Theme Support
- **Light Mode**: Clean, professional appearance
- **Dark Mode**: Modern, eye-friendly design
- Smooth theme transitions
- Theme persists across preview and export

### 💾 Export Options
Two export formats:
1. **HTML File**: Download a standalone, responsive HTML portfolio
   - Includes inline CSS
   - Ready to deploy
   - No dependencies required

2. **React Component**: Copy React code to clipboard
   - Ready-to-use component
   - Includes portfolio data as JSON
   - Easy to integrate into existing React projects

### 📱 Fully Responsive
- Mobile-first design
- Tablet and desktop optimized
- Touch-friendly interface
- Smooth animations and transitions

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd "profilio maker"
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:5173
```

## 📁 Project Structure

```
profilio maker/
├── public/
├── src/
│   ├── components/
│   │   ├── Form.jsx              # User input form
│   │   ├── Preview.jsx           # Live portfolio preview
│   │   ├── ProjectCard.jsx       # Individual project card
│   │   └── ThemeToggle.jsx       # Theme switcher
│   ├── utils/
│   │   ├── aiEnhancer.js         # Mock AI enhancement logic
│   │   └── exportUtils.js        # HTML/React export utilities
│   ├── App.jsx                   # Main application component
│   ├── App.css                   # Application styles
│   ├── index.css                 # Global styles
│   └── main.jsx                  # Application entry point
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🛠️ Technology Stack

- **Frontend Framework**: React 19.2
- **Build Tool**: Vite 7.x
- **Styling**: CSS3 with CSS Variables
- **Language**: JavaScript (ES6+)
- **State Management**: React Hooks (useState, useEffect)

## 📖 How to Use

### 1. Fill Out Your Information
Start by entering your basic information in the form on the left side:
- Name and professional role
- A brief bio about yourself
- Your technical skills (comma-separated)

### 2. Add Projects
Click "Add Another Project" to showcase your work:
- Project title
- Description of what you built
- Technologies used

### 3. Add Education
Include your academic background:
- Degree or certification
- Institution name
- Year or duration

### 4. Enhance with AI
Use the "✨ Enhance with AI" buttons to:
- Improve your bio with professional language
- Polish project descriptions
- Format skills properly

### 5. Preview Your Portfolio
Watch the live preview update as you type. Switch between light and dark themes to see how your portfolio looks.

### 6. Export Your Portfolio
When you're satisfied:
- Click "📥 Export as HTML" to download a standalone website
- Click "⚛️ Copy React Component" to get React code

## 🎨 Customization

### Modifying Themes
Edit the CSS variables in `src/App.css`:

```css
/* Light Theme */
body.light {
  --bg-primary: #ffffff;
  --accent-primary: #667eea;
  /* ... more variables */
}

/* Dark Theme */
body.dark {
  --bg-primary: #18181b;
  --accent-primary: #818cf8;
  /* ... more variables */
}
```

### Enhancing AI Logic
Improve the mock AI in `src/utils/aiEnhancer.js`:
- Add more professional phrases
- Implement additional text transformations
- Customize skill formatting

### Adding New Sections
To add new portfolio sections:
1. Update form state in `App.jsx`
2. Add input fields in `Form.jsx`
3. Display new section in `Preview.jsx`
4. Update export utilities to include new data

## 🚀 Deployment

### Building for Production

```bash
npm run build
```

This creates an optimized build in the `dist/` folder.

### Deploy to Netlify/Vercel

1. Connect your repository
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Deploy!

### Deploy to GitHub Pages

```bash
npm run build
# Then deploy the dist folder to gh-pages branch
```

## 🤝 Contributing

Contributions are welcome! Here are some ideas:
- Add more AI enhancement algorithms
- Implement additional export formats (PDF, JSON)
- Create more theme options
- Add animation presets
- Implement drag-and-drop project reordering

## 📝 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- React team for the amazing framework
- Vite for the blazing-fast build tool
- The open-source community

## 📧 Contact

For questions or feedback, please open an issue on GitHub.

---

**Built with ❤️ using React and JavaScript**

*Generate your professional portfolio in minutes, not hours!*

