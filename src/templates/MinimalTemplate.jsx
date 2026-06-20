import React from 'react';

export default function MinimalTemplate({ personalInfo, experience, education, projects, skills }) {
  return (
    <div className="minimalist-template">
      {/* Split Header */}
      <div className="minimal-header">
        <div className="minimal-header-left">
          {personalInfo.fullName && <h1>{personalInfo.fullName}</h1>}
          {personalInfo.title && <h2>{personalInfo.title}</h2>}
        </div>
        
        <div className="minimal-contacts">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
          {personalInfo.website && <span>{personalInfo.website.replace(/^https?:\/\//, '')}</span>}
          {personalInfo.github && <span>{personalInfo.github}</span>}
          {personalInfo.linkedin && <span>{personalInfo.linkedin}</span>}
        </div>
      </div>

      {/* Summary */}
      {personalInfo.summary && (
        <div className="resume-section">
          <p className="minimal-desc">{personalInfo.summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience && experience.length > 0 && (
        <div className="resume-section">
          <h3 className="resume-section-title minimal-section-title">Experience</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '0.5rem' }}>
            {experience.map((item) => (
              <div key={item.id} className="minimal-item">
                <div className="minimal-item-header">
                  <span style={{ color: '#0f172a' }}>{item.position}</span>
                  <span style={{ fontSize: '0.8rem', fontWeight: '500', color: '#64748b' }}>
                    {item.startDate} – {item.endDate || 'Present'}
                  </span>
                </div>
                <div className="minimal-item-subheader">
                  <span>{item.company}</span>
                  {item.location && <span>{item.location}</span>}
                </div>
                {item.description && <p className="minimal-desc">{item.description}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {projects && projects.length > 0 && (
        <div className="resume-section">
          <h3 className="resume-section-title minimal-section-title">Projects</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '0.5rem' }}>
            {projects.map((item) => (
              <div key={item.id} className="minimal-item">
                <div className="minimal-item-header">
                  <span style={{ color: '#0f172a' }}>
                    {item.name}
                    {item.technologies && (
                      <span style={{ fontWeight: 'normal', fontSize: '0.75rem', color: 'var(--resume-primary)', marginLeft: '0.5rem' }}>
                        [{item.technologies}]
                      </span>
                    )}
                  </span>
                  {item.link && (
                    <span style={{ fontSize: '0.75rem', fontWeight: 'normal' }}>
                      {item.link.replace(/^https?:\/\//, '')}
                    </span>
                  )}
                </div>
                {item.description && <p className="minimal-desc" style={{ marginTop: '0.15rem' }}>{item.description}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {education && education.length > 0 && (
        <div className="resume-section">
          <h3 className="resume-section-title minimal-section-title">Education</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '0.5rem' }}>
            {education.map((item) => (
              <div key={item.id} className="minimal-item">
                <div className="minimal-item-header">
                  <span style={{ color: '#0f172a' }}>{item.degree} {item.fieldOfStudy ? `in ${item.fieldOfStudy}` : ''}</span>
                  <span style={{ fontSize: '0.8rem', fontWeight: '500', color: '#64748b' }}>
                    {item.startDate} – {item.endDate || 'Present'}
                  </span>
                </div>
                <div className="minimal-item-subheader">
                  <span>{item.school}</span>
                  {item.location && <span>{item.location}</span>}
                </div>
                {item.description && <p className="minimal-desc">{item.description}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {skills && skills.length > 0 && (
        <div className="resume-section">
          <h3 className="resume-section-title minimal-section-title">Skills</h3>
          <div className="minimal-skills-container" style={{ marginTop: '0.5rem' }}>
            {skills.map((skill) => (
              <span key={skill.id} className="minimal-skill-item">
                {skill.name}
              </span>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
