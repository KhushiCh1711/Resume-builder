import React from 'react';
import { Mail, Phone, MapPin, Globe, Award, Briefcase, GraduationCap, FolderGit2 } from 'lucide-react';

const Github = ({ size = 14 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = ({ size = 14 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function ModernTemplate({ personalInfo, experience, education, projects, skills }) {
  return (
    <div className="modern-template">
      {/* Sidebar (Left) */}
      <div className="modern-sidebar">
        
        {/* Contact Info */}
        <div className="resume-section">
          <h3 className="resume-section-title">Contact</h3>
          <div className="modern-sidebar-contact">
            {personalInfo.phone && (
              <div className="modern-sidebar-contact-item">
                <Phone />
                <span>{personalInfo.phone}</span>
              </div>
            )}
            {personalInfo.email && (
              <div className="modern-sidebar-contact-item">
                <Mail />
                <span>{personalInfo.email}</span>
              </div>
            )}
            {personalInfo.location && (
              <div className="modern-sidebar-contact-item">
                <MapPin />
                <span>{personalInfo.location}</span>
              </div>
            )}
            {personalInfo.website && (
              <div className="modern-sidebar-contact-item">
                <Globe />
                <span>{personalInfo.website.replace(/^https?:\/\//, '')}</span>
              </div>
            )}
            {personalInfo.github && (
              <div className="modern-sidebar-contact-item">
                <Github />
                <span>{personalInfo.github.replace(/^github\.com\//, '')}</span>
              </div>
            )}
            {personalInfo.linkedin && (
              <div className="modern-sidebar-contact-item">
                <Linkedin />
                <span>{personalInfo.linkedin.replace(/^linkedin\.com\/in\//, '')}</span>
              </div>
            )}
          </div>
        </div>

        {/* Skills */}
        {skills && skills.length > 0 && (
          <div className="resume-section">
            <h3 className="resume-section-title" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Award size={14} /> Skills
            </h3>
            <div className="modern-skills-list">
              {skills.map((skill) => (
                <div key={skill.id} className="modern-skill-bar-container">
                  <div className="modern-skill-info">
                    <span>{skill.name}</span>
                  </div>
                  <div className="modern-skill-track">
                    <div
                      className="modern-skill-fill"
                      style={{
                        width: `${skill.level || 80}%`,
                        backgroundColor: 'var(--resume-primary)',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Main Content (Right) */}
      <div className="modern-main">
        {/* Header */}
        <div className="modern-header" style={{ borderBottom: '2px solid var(--resume-primary-light)', paddingBottom: '0.75rem' }}>
          {personalInfo.fullName && <h1>{personalInfo.fullName}</h1>}
          {personalInfo.title && <h2 className="title">{personalInfo.title}</h2>}
          {personalInfo.summary && (
            <p className="modern-desc" style={{ marginTop: '0.5rem', fontStyle: 'normal', color: '#334155' }}>
              {personalInfo.summary}
            </p>
          )}
        </div>

        {/* Experience */}
        {experience && experience.length > 0 && (
          <div className="resume-section">
            <h3 className="resume-section-title modern-section-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Briefcase size={16} style={{ color: 'var(--resume-primary)' }} /> Experience
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {experience.map((item) => (
                <div key={item.id} className="modern-item">
                  <div className="modern-item-header">
                    <h4 className="modern-item-title">{item.position}</h4>
                    <span className="modern-item-meta">
                      {item.startDate} – {item.endDate || 'Present'}
                    </span>
                  </div>
                  <div className="modern-item-header" style={{ marginBottom: '0.25rem' }}>
                    <span className="modern-item-subtitle">{item.company}</span>
                    {item.location && <span className="modern-item-meta" style={{ fontStyle: 'italic', fontWeight: 'normal' }}>{item.location}</span>}
                  </div>
                  {item.description && <p className="modern-desc">{item.description}</p>}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Projects */}
        {projects && projects.length > 0 && (
          <div className="resume-section">
            <h3 className="resume-section-title modern-section-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <FolderGit2 size={16} style={{ color: 'var(--resume-primary)' }} /> Projects
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {projects.map((item) => (
                <div key={item.id} className="modern-item">
                  <div className="modern-item-header">
                    <h4 className="modern-item-title" style={{ color: '#0f172a' }}>{item.name}</h4>
                    {item.link && (
                      <span className="modern-item-meta" style={{ color: 'var(--resume-primary)', textDecoration: 'none', fontSize: '0.75rem' }}>
                        {item.link.replace(/^https?:\/\//, '')}
                      </span>
                    )}
                  </div>
                  {item.technologies && (
                    <div style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--resume-primary)', margin: '0.15rem 0' }}>
                      {item.technologies}
                    </div>
                  )}
                  {item.description && <p className="modern-desc">{item.description}</p>}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {education && education.length > 0 && (
          <div className="resume-section">
            <h3 className="resume-section-title modern-section-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <GraduationCap size={16} style={{ color: 'var(--resume-primary)' }} /> Education
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {education.map((item) => (
                <div key={item.id} className="modern-item">
                  <div className="modern-item-header">
                    <h4 className="modern-item-title">
                      {item.degree} {item.fieldOfStudy ? `in ${item.fieldOfStudy}` : ''}
                    </h4>
                    <span className="modern-item-meta">
                      {item.startDate} – {item.endDate || 'Present'}
                    </span>
                  </div>
                  <div className="modern-item-header" style={{ marginBottom: '0.15rem' }}>
                    <span className="modern-item-subtitle">{item.school}</span>
                    {item.location && <span className="modern-item-meta" style={{ fontStyle: 'italic', fontWeight: 'normal' }}>{item.location}</span>}
                  </div>
                  {item.description && <p className="modern-desc">{item.description}</p>}
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
