import React, { createContext, useContext, useState, useEffect } from 'react';

const ResumeContext = createContext();

const initialPersonalInfo = {
  fullName: '',
  title: '',
  email: '',
  phone: '',
  website: '',
  location: '',
  github: '',
  linkedin: '',
  summary: '',
};

const sampleData = {
  personalInfo: {
    fullName: 'Jonathan Doe',
    title: 'Senior Full Stack Engineer',
    email: 'jonathan.doe@example.com',
    phone: '+1 (555) 019-2834',
    website: 'https://johndoe.dev',
    location: 'San Francisco, CA',
    github: 'github.com/johndoe',
    linkedin: 'linkedin.com/in/johndoe',
    summary: 'Passionate and detail-oriented Full Stack Developer with 5+ years of experience building high-performance web applications. Specialized in React, Node.js, and cloud architecture, with a proven track record of optimizing application performance and leading cross-functional teams.',
  },
  experience: [
    {
      id: 'exp-1',
      company: 'TechCorp Solutions',
      position: 'Senior Software Engineer',
      location: 'San Francisco, CA',
      startDate: '2023-03',
      endDate: 'Present',
      current: true,
      description: '• Spearheaded migration of legacy system to microservices, improving page load speeds by 40%.\n• Designed and built reusable UI component library standardizing frontend systems across 4 product lines.\n• Mentored 5 junior developers and introduced automated testing, decreasing post-release bugs by 25%.',
    },
    {
      id: 'exp-2',
      company: 'Innovate Labs',
      position: 'Software Engineer II',
      location: 'Austin, TX',
      startDate: '2021-06',
      endDate: '2023-02',
      current: false,
      description: '• Designed and integrated RESTful APIs with Node.js and Express, supporting over 100k daily active users.\n• Implemented real-time dashboard analytics using WebSockets, leading to 15% increase in user engagement.\n• Automated CI/CD pipelines with GitHub Actions, reducing deployment time from 30 to 8 minutes.',
    }
  ],
  education: [
    {
      id: 'edu-1',
      school: 'University of California, Berkeley',
      degree: 'Bachelor of Science',
      fieldOfStudy: 'Computer Science',
      location: 'Berkeley, CA',
      startDate: '2017-09',
      endDate: '2021-05',
      current: false,
      description: 'Graduated with Honors. Core focus on Software Engineering, Database Systems, and Distributed Computing.',
    }
  ],
  projects: [
    {
      id: 'proj-1',
      name: 'E-Commerce Cloud Platform',
      description: 'A scalable e-commerce application serving 50k+ products, complete with secure Stripe payment integration, admin dashboard, and Redis-cached catalog searches.',
      technologies: 'React, Node.js, PostgreSQL, Redis, Stripe',
      link: 'https://github.com/johndoe/ecommerce-cloud',
    },
    {
      id: 'proj-2',
      name: 'AI Content Summarizer',
      description: 'A Chrome extension that summarizes web articles in real time using GPT-4 API, saving users an average of 15 minutes of reading time per day.',
      technologies: 'JavaScript, React, Tailwind, OpenAI API',
      link: 'https://github.com/johndoe/ai-summarizer',
    }
  ],
  skills: [
    { id: 'skill-1', name: 'React / Redux / Next.js', level: 95 },
    { id: 'skill-2', name: 'Node.js / Express / NestJS', level: 90 },
    { id: 'skill-3', name: 'TypeScript / JavaScript', level: 95 },
    { id: 'skill-4', name: 'HTML5 / CSS3 / Flexbox', level: 92 },
    { id: 'skill-5', name: 'PostgreSQL / MongoDB / Redis', level: 85 },
    { id: 'skill-6', name: 'AWS (S3, EC2, Lambda)', level: 80 },
    { id: 'skill-7', name: 'Docker / CI/CD / Git', level: 88 },
  ],
  themeSettings: {
    selectedTemplate: 'modern',
    primaryColor: '#6366f1', // Indigo
    fontFamily: 'Inter',
    margins: 'normal', // compact, normal, spacious
    fontSize: 'normal', // small, normal, large
    lineSpacing: 'normal', // compact, normal, spacious
  }
};

export const ResumeProvider = ({ children }) => {
  const [personalInfo, setPersonalInfo] = useState(initialPersonalInfo);
  const [experience, setExperience] = useState([]);
  const [education, setEducation] = useState([]);
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [themeSettings, setThemeSettings] = useState(sampleData.themeSettings);
  const [isSaved, setIsSaved] = useState(true);

  // Load initial data from localStorage or fallback to sample
  useEffect(() => {
    const savedData = localStorage.getItem('resume_builder_data');
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        setPersonalInfo(parsed.personalInfo || initialPersonalInfo);
        setExperience(parsed.experience || []);
        setEducation(parsed.education || []);
        setProjects(parsed.projects || []);
        setSkills(parsed.skills || []);
        setThemeSettings(parsed.themeSettings || sampleData.themeSettings);
      } catch (e) {
        console.error('Failed to parse saved resume data', e);
        loadSampleData();
      }
    } else {
      loadSampleData();
    }
  }, []);

  // Save changes to localStorage on any state modification
  useEffect(() => {
    // Avoid saving empty state on initial render before useEffect loads data
    const isDataEmpty = 
      !personalInfo.fullName && 
      experience.length === 0 && 
      education.length === 0 && 
      projects.length === 0 && 
      skills.length === 0;

    if (!isDataEmpty) {
      setIsSaved(false);
      const timer = setTimeout(() => {
        const dataToSave = {
          personalInfo,
          experience,
          education,
          projects,
          skills,
          themeSettings,
        };
        localStorage.setItem('resume_builder_data', JSON.stringify(dataToSave));
        setIsSaved(true);
      }, 800); // Debounce saves by 800ms
      return () => clearTimeout(timer);
    }
  }, [personalInfo, experience, education, projects, skills, themeSettings]);

  const loadSampleData = () => {
    setPersonalInfo(sampleData.personalInfo);
    setExperience(sampleData.experience);
    setEducation(sampleData.education);
    setProjects(sampleData.projects);
    setSkills(sampleData.skills);
    setThemeSettings(sampleData.themeSettings);
    setIsSaved(true);
  };

  const clearAllData = () => {
    setPersonalInfo(initialPersonalInfo);
    setExperience([]);
    setEducation([]);
    setProjects([]);
    setSkills([]);
    setThemeSettings({
      ...sampleData.themeSettings,
      primaryColor: '#6366f1',
    });
    localStorage.removeItem('resume_builder_data');
    setIsSaved(true);
  };

  // Helper additions/removals
  const addExperience = () => {
    setExperience([
      ...experience,
      {
        id: `exp-${Date.now()}`,
        company: '',
        position: '',
        location: '',
        startDate: '',
        endDate: '',
        current: false,
        description: '',
      },
    ]);
  };

  const updateExperience = (id, field, value) => {
    setExperience(
      experience.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const removeExperience = (id) => {
    setExperience(experience.filter((item) => item.id !== id));
  };

  const addEducation = () => {
    setEducation([
      ...education,
      {
        id: `edu-${Date.now()}`,
        school: '',
        degree: '',
        fieldOfStudy: '',
        location: '',
        startDate: '',
        endDate: '',
        current: false,
        description: '',
      },
    ]);
  };

  const updateEducation = (id, field, value) => {
    setEducation(
      education.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const removeEducation = (id) => {
    setEducation(education.filter((item) => item.id !== id));
  };

  const addProject = () => {
    setProjects([
      ...projects,
      {
        id: `proj-${Date.now()}`,
        name: '',
        description: '',
        technologies: '',
        link: '',
      },
    ]);
  };

  const updateProject = (id, field, value) => {
    setProjects(
      projects.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const removeProject = (id) => {
    setProjects(projects.filter((item) => item.id !== id));
  };

  const addSkill = () => {
    setSkills([...skills, { id: `skill-${Date.now()}`, name: '', level: 80 }]);
  };

  const updateSkill = (id, field, value) => {
    setSkills(
      skills.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const removeSkill = (id) => {
    setSkills(skills.filter((item) => item.id !== id));
  };

  const updateThemeSettings = (field, value) => {
    setThemeSettings({
      ...themeSettings,
      [field]: value,
    });
  };

  return (
    <ResumeContext.Provider
      value={{
        personalInfo,
        setPersonalInfo,
        experience,
        addExperience,
        updateExperience,
        removeExperience,
        education,
        addEducation,
        updateEducation,
        removeEducation,
        projects,
        addProject,
        updateProject,
        removeProject,
        skills,
        addSkill,
        updateSkill,
        removeSkill,
        themeSettings,
        updateThemeSettings,
        loadSampleData,
        clearAllData,
        isSaved,
      }}
    >
      {children}
    </ResumeContext.Provider>
  );
};

export const useResume = () => useContext(ResumeContext);
