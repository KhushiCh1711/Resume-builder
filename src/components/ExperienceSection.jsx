import React from 'react';
import { useResume } from '../context/ResumeContext';
import { Briefcase, Plus, Trash2 } from 'lucide-react';
import InputGroup from './InputGroup';

export default function ExperienceSection({ isOpen, onToggle }) {
  const { experience, addExperience, updateExperience, removeExperience } = useResume();

  return (
    <InputGroup title="Work Experience" icon={Briefcase} isOpen={isOpen} onToggle={onToggle}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {experience.map((item, index) => (
          <div key={item.id} className="subitem-card animate-fade-in">
            <div className="subitem-header">
              <span className="subitem-title">Position #{index + 1}: {item.position || 'Untitled'}</span>
              <button
                type="button"
                className="btn-remove-item"
                onClick={() => removeExperience(item.id)}
                title="Delete Experience"
              >
                <Trash2 size={16} />
              </button>
            </div>

            <div className="input-grid">
              <div className="input-container">
                <label className="input-label" htmlFor={`exp-company-${item.id}`}>Company Name</label>
                <input
                  id={`exp-company-${item.id}`}
                  type="text"
                  className="input-field"
                  placeholder="e.g. Google Inc."
                  value={item.company}
                  onChange={(e) => updateExperience(item.id, 'company', e.target.value)}
                />
              </div>

              <div className="input-container">
                <label className="input-label" htmlFor={`exp-pos-${item.id}`}>Job Title / Position</label>
                <input
                  id={`exp-pos-${item.id}`}
                  type="text"
                  className="input-field"
                  placeholder="e.g. Senior Product Designer"
                  value={item.position}
                  onChange={(e) => updateExperience(item.id, 'position', e.target.value)}
                />
              </div>

              <div className="input-container">
                <label className="input-label" htmlFor={`exp-loc-${item.id}`}>Location</label>
                <input
                  id={`exp-loc-${item.id}`}
                  type="text"
                  className="input-field"
                  placeholder="e.g. London, UK or Remote"
                  value={item.location}
                  onChange={(e) => updateExperience(item.id, 'location', e.target.value)}
                />
              </div>

              <div className="input-container">
                <label className="input-label" htmlFor={`exp-start-${item.id}`}>Start Date</label>
                <input
                  id={`exp-start-${item.id}`}
                  type="month"
                  className="input-field"
                  value={item.startDate}
                  onChange={(e) => updateExperience(item.id, 'startDate', e.target.value)}
                />
              </div>

              <div className="input-container">
                <label className="input-label" htmlFor={`exp-end-${item.id}`}>End Date</label>
                <input
                  id={`exp-end-${item.id}`}
                  type="month"
                  className="input-field"
                  value={item.endDate}
                  onChange={(e) => updateExperience(item.id, 'endDate', e.target.value)}
                  disabled={item.current}
                />
              </div>

              <div className="input-container" style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '0.5rem', marginTop: '1.5rem' }}>
                <input
                  id={`exp-curr-${item.id}`}
                  type="checkbox"
                  checked={item.current || false}
                  onChange={(e) => {
                    const checked = e.target.checked;
                    updateExperience(item.id, 'current', checked);
                    if (checked) {
                      updateExperience(item.id, 'endDate', 'Present');
                    } else {
                      updateExperience(item.id, 'endDate', '');
                    }
                  }}
                  style={{ width: '16px', height: '16px', cursor: 'pointer' }}
                />
                <label htmlFor={`exp-curr-${item.id}`} className="input-label" style={{ cursor: 'pointer', marginBottom: 0 }}>
                  I currently work here
                </label>
              </div>

              <div className="input-container input-full">
                <label className="input-label" htmlFor={`exp-desc-${item.id}`}>
                  Responsibilities & Achievements
                </label>
                <textarea
                  id={`exp-desc-${item.id}`}
                  className="input-field"
                  placeholder="• Built React features...&#10;• Reduced load times by 20%...&#10;• Led team of 3 developers..."
                  value={item.current && item.endDate !== 'Present' ? (updateExperience(item.id, 'endDate', 'Present'), item.description) : item.description}
                  onChange={(e) => updateExperience(item.id, 'description', e.target.value)}
                />
                <span className="input-label" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                  Tip: Use bullet points (•) for readability.
                </span>
              </div>
            </div>
          </div>
        ))}

        <button type="button" className="btn-secondary" onClick={addExperience} style={{ alignSelf: 'flex-start' }}>
          <Plus size={16} /> Add Position
        </button>
      </div>
    </InputGroup>
  );
}
