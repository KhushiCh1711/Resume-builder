import React, { useState } from 'react';
import { useResume } from '../context/ResumeContext';
import { FileText, Save, RefreshCw, Trash } from 'lucide-react';
import Customizer from './Customizer';
import PersonalForm from './PersonalForm';
import ExperienceSection from './ExperienceSection';
import EducationSection from './EducationSection';
import ProjectSection from './ProjectSection';
import SkillSection from './SkillSection';

export default function FormPanel({ isActive }) {
  const { isSaved, loadSampleData, clearAllData } = useResume();
  const [openSection, setOpenSection] = useState('personal'); // 'styling', 'personal', 'experience', 'education', 'projects', 'skills'

  const handleToggle = (section) => {
    setOpenSection(openSection === section ? null : section);
  };

  return (
    <div className={`editor-panel ${isActive ? 'active' : ''}`}>
      {/* Editor Header */}
      <div className="editor-header">
        <div className="editor-logo">
          <FileText size={22} className="text-primary" style={{ color: '#818cf8' }} />
          <h1>ProResume</h1>
        </div>
        
        <div className={`save-badge ${!isSaved ? 'saving' : ''}`}>
          <Save size={12} />
          <span>{isSaved ? 'Saved' : 'Saving...'}</span>
        </div>
      </div>

      {/* Editor Sections Scrollable Container */}
      <div className="editor-scroll">
        
        {/* Style & Template Customization Section */}
        <Customizer
          isOpen={openSection === 'styling'}
          onToggle={() => handleToggle('styling')}
        />

        {/* Personal Details Section */}
        <PersonalForm
          isOpen={openSection === 'personal'}
          onToggle={() => handleToggle('personal')}
        />

        {/* Experience Section */}
        <ExperienceSection
          isOpen={openSection === 'experience'}
          onToggle={() => handleToggle('experience')}
        />

        {/* Education Section */}
        <EducationSection
          isOpen={openSection === 'education'}
          onToggle={() => handleToggle('education')}
        />

        {/* Projects Section */}
        <ProjectSection
          isOpen={openSection === 'projects'}
          onToggle={() => handleToggle('projects')}
        />

        {/* Skills Section */}
        <SkillSection
          isOpen={openSection === 'skills'}
          onToggle={() => handleToggle('skills')}
        />

        {/* Reset / Load Sample Controls */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '1rem',
          marginTop: '1rem',
          paddingBottom: '2rem'
        }}>
          <button
            type="button"
            className="btn-secondary"
            onClick={loadSampleData}
            title="Load standard dummy data to preview layout"
          >
            <RefreshCw size={16} /> Load Sample
          </button>
          
          <button
            type="button"
            className="btn-danger"
            onClick={clearAllData}
            title="Wipe out all inputs"
          >
            <Trash size={16} /> Clear All
          </button>
        </div>

      </div>
    </div>
  );
}
