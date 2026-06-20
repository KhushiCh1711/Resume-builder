import React from 'react';

export default function ClassicTemplate({ personalInfo, experience, education, projects, skills }) {
  // Join non-empty contact info with bullets
  const contactDetails = [
    personalInfo.phone,
    personalInfo.email,
    personalInfo.location,
    personalInfo.website,
    personalInfo.github,
    personalInfo.linkedin
  ].filter(Boolean);

  return (
    <div className="classic-template">
      {/* Centered Header */}
      <div className="classic-header">
        {personalInfo.fullName && <h1>{personalInfo.fullName}</h1>}
        {personalInfo.title && <div className="classic-title">{personalInfo.title}</div>}
        
        {contactDetails.length > 0 && (
          <div className="classic-contacts">
            {contactDetails.map((detail, index) => (
              <React.Fragment key={index}>
                <span>{detail.replace(/^https?:\/\//, '')}</span>
                {index < contactDetails.length - 1 && <span style={{ color: 'var(--resume-primary)' }}>•</span>}
              </React.Fragment>
            ))}
          </div>
        )}
      </div>

      <div className="classic-divider" />

      {/* Summary */}
      {personalInfo.summary && (
        <div className="resume-section">
          <p className="classic-desc" style={{ textAlign: 'justify' }}>{personalInfo.summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience && experience.length > 0 && (
        <div className="resume-section">
          <h3 className="resume-section-title classic-section-title">Professional Experience</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {experience.map((item) => (
              <div key={item.id} className="classic-item">
                <div className="classic-item-header">
                  <span>{item.position}</span>
                  <span>{item.startDate} – {item.endDate || 'Present'}</span>
                </div>
                <div className="classic-item-subheader">
                  <span>{item.company}</span>
                  {item.location && <span>{item.location}</span>}
                </div>
                {item.description && <p className="classic-desc">{item.description}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {projects && projects.length > 0 && (
        <div className="resume-section">
          <h3 className="resume-section-title classic-section-title">Projects</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {projects.map((item) => (
              <div key={item.id} className="classic-item">
                <div className="classic-item-header">
                  <span>
                    {item.name}
                    {item.technologies && (
                      <span style={{ fontWeight: 'normal', fontSize: '0.8rem', color: '#64748b', marginLeft: '0.5rem' }}>
                        ({item.technologies})
                      </span>
                    )}
                  </span>
                  {item.link && (
                    <span style={{ fontSize: '0.8rem', fontWeight: 'normal' }}>
                      {item.link.replace(/^https?:\/\//, '')}
                    </span>
                  )}
                </div>
                {item.description && <p className="classic-desc" style={{ marginTop: '0.15rem' }}>{item.description}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {education && education.length > 0 && (
        <div className="resume-section">
          <h3 className="resume-section-title classic-section-title">Education</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {education.map((item) => (
              <div key={item.id} className="classic-item">
                <div className="classic-item-header">
                  <span>{item.degree} {item.fieldOfStudy ? `in ${item.fieldOfStudy}` : ''}</span>
                  <span>{item.startDate} – {item.endDate || 'Present'}</span>
                </div>
                <div className="classic-item-subheader">
                  <span>{item.school}</span>
                  {item.location && <span>{item.location}</span>}
                </div>
                {item.description && <p className="classic-desc">{item.description}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {skills && skills.length > 0 && (
        <div className="resume-section">
          <h3 className="resume-section-title classic-section-title">Core Skills</h3>
          <div className="classic-skills">
            {skills.map((skill) => (
              <span key={skill.id} className="classic-skill-tag">
                {skill.name} {skill.level ? `(${skill.level}%)` : ''}
              </span>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
