/**
 * Mock AI Enhancement Logic
 * Simulates AI-powered text improvements without a backend
 */

// Professional phrases to enhance text
const professionalPhrases = {
  prefixes: [
    "Experienced",
    "Passionate",
    "Innovative",
    "Results-driven",
    "Detail-oriented",
    "Creative",
    "Dedicated"
  ],
  skills: {
    "javascript": "JavaScript (ES6+)",
    "react": "React.js",
    "node": "Node.js",
    "css": "CSS3 & Modern Styling",
    "html": "HTML5",
    "python": "Python",
    "java": "Java"
  }
};

/**
 * Enhance bio text with professional language
 * @param {string} bio - Original bio text
 * @returns {string} - Enhanced bio
 */
export const enhanceBio = (bio) => {
  if (!bio || bio.trim().length === 0) {
    return bio;
  }

  let enhanced = bio.trim();

  // Fix basic grammar issues
  enhanced = enhanced.charAt(0).toUpperCase() + enhanced.slice(1);
  
  // Add period at the end if missing
  if (!/[.!?]$/.test(enhanced)) {
    enhanced += '.';
  }

  // Replace informal words with professional alternatives
  const replacements = {
    'i am': 'I am',
    'i\'m': 'I am',
    'wanna': 'want to',
    'gonna': 'going to',
    'kinda': 'kind of',
    'lots of': 'extensive',
    'really good': 'proficient',
    'pretty good': 'skilled',
    'love': 'passionate about',
    'like': 'enjoy'
  };

  Object.keys(replacements).forEach(key => {
    const regex = new RegExp(`\\b${key}\\b`, 'gi');
    enhanced = enhanced.replace(regex, replacements[key]);
  });

  return enhanced;
};

/**
 * Enhance project description with technical and professional language
 * @param {string} description - Original description
 * @returns {string} - Enhanced description
 */
export const enhanceProjectDescription = (description) => {
  if (!description || description.trim().length === 0) {
    return description;
  }

  let enhanced = description.trim();

  // Capitalize first letter
  enhanced = enhanced.charAt(0).toUpperCase() + enhanced.slice(1);

  // Add period if missing
  if (!/[.!?]$/.test(enhanced)) {
    enhanced += '.';
  }

  // Replace informal phrases
  const replacements = {
    'made': 'developed',
    'built': 'engineered',
    'created': 'designed and implemented',
    'did': 'executed',
    'works with': 'integrates with',
    'uses': 'leverages',
    'simple': 'streamlined',
    'easy to use': 'user-friendly',
    'cool': 'innovative',
    'nice': 'elegant',
    'helps': 'enables',
    'lets users': 'empowers users to',
    'app': 'application'
  };

  Object.keys(replacements).forEach(key => {
    const regex = new RegExp(`\\b${key}\\b`, 'gi');
    enhanced = enhanced.replace(regex, replacements[key]);
  });

  return enhanced;
};

/**
 * Format and enhance skills list
 * @param {string} skills - Comma-separated skills
 * @returns {string[]} - Array of enhanced skills
 */
export const enhanceSkills = (skills) => {
  if (!skills || skills.trim().length === 0) {
    return [];
  }

  const skillArray = skills.split(',').map(skill => skill.trim()).filter(s => s);
  
  return skillArray.map(skill => {
    const lowerSkill = skill.toLowerCase();
    
    // Check if we have an enhanced version
    for (const [key, value] of Object.entries(professionalPhrases.skills)) {
      if (lowerSkill.includes(key)) {
        return value;
      }
    }
    
    // Capitalize properly
    return skill.charAt(0).toUpperCase() + skill.slice(1);
  });
};

/**
 * Generate a professional title based on role
 * @param {string} role - User's role
 * @returns {string} - Enhanced role
 */
export const enhanceRole = (role) => {
  if (!role || role.trim().length === 0) {
    return role;
  }

  let enhanced = role.trim();
  
  // Capitalize each word
  enhanced = enhanced.split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');

  return enhanced;
};

/**
 * Generate a professional summary prefix
 * @returns {string} - Random professional prefix
 */
export const getRandomPrefix = () => {
  const randomIndex = Math.floor(Math.random() * professionalPhrases.prefixes.length);
  return professionalPhrases.prefixes[randomIndex];
};
