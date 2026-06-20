import React from 'react';
import { useResume } from '../context/ResumeContext';
import { GraduationCap, Plus, Trash2 } from 'lucide-react';
import InputGroup from './InputGroup';

export default function EducationSection({ isOpen, onToggle }) {
  const { education, addEducation, updateEducation, removeEducation } = useResume();

  return (
    <InputGroup title="Education" icon={GraduationCap} isOpen={isOpen} onToggle={onToggle}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {education.map((item, index) => (
          <div key={item.id} className="subitem-card animate-fade-in">
            <div className="subitem-header">
              <span className="subitem-title">Education #{index + 1}: {item.school || 'Untitled'}</span>
              <button
                type="button"
                className="btn-remove-item"
                onClick={() => removeEducation(item.id)}
                title="Delete Education"
              >
                <Trash2 size={16} />
              </button>
            </div>

            <div className="input-grid">
              <div className="input-container">
                <label className="input-label" htmlFor={`edu-school-${item.id}`}>School / University</label>
                <input
                  id={`edu-school-${item.id}`}
                  type="text"
                  className="input-field"
                  placeholder="e.g. Stanford University"
                  value={item.school}
                  onChange={(e) => updateEducation(item.id, 'school', e.target.value)}
                />
              </div>

              <div className="input-container">
                <label className="input-label" htmlFor={`edu-degree-${item.id}`}>Degree</label>
                <input
                  id={`edu-degree-${item.id}`}
                  type="text"
                  className="input-field"
                  placeholder="e.g. Master of Science"
                  value={item.degree}
                  onChange={(e) => updateEducation(item.id, 'degree', e.target.value)}
                />
              </div>

              <div className="input-container">
                <label className="input-label" htmlFor={`edu-field-${item.id}`}>Field of Study</label>
                <input
                  id={`edu-field-${item.id}`}
                  type="text"
                  className="input-field"
                  placeholder="e.g. Computer Science"
                  value={item.fieldOfStudy}
                  onChange={(e) => updateEducation(item.id, 'fieldOfStudy', e.target.value)}
                />
              </div>

              <div className="input-container">
                <label className="input-label" htmlFor={`edu-loc-${item.id}`}>Location</label>
                <input
                  id={`edu-loc-${item.id}`}
                  type="text"
                  className="input-field"
                  placeholder="e.g. Stanford, CA"
                  value={item.location}
                  onChange={(e) => updateEducation(item.id, 'location', e.target.value)}
                />
              </div>

              <div className="input-container">
                <label className="input-label" htmlFor={`edu-start-${item.id}`}>Start Date</label>
                <input
                  id={`edu-start-${item.id}`}
                  type="month"
                  className="input-field"
                  value={item.startDate}
                  onChange={(e) => updateEducation(item.id, 'startDate', e.target.value)}
                />
              </div>

              <div className="input-container">
                <label className="input-label" htmlFor={`edu-end-${item.id}`}>End Date (or Expected)</label>
                <input
                  id={`edu-end-${item.id}`}
                  type="month"
                  className="input-field"
                  value={item.endDate}
                  onChange={(e) => updateEducation(item.id, 'endDate', e.target.value)}
                  disabled={item.current}
                />
              </div>

              <div className="input-container" style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '0.5rem', marginTop: '1.5rem' }}>
                <input
                  id={`edu-curr-${item.id}`}
                  type="checkbox"
                  checked={item.current || false}
                  onChange={(e) => {
                    const checked = e.target.checked;
                    updateEducation(item.id, 'current', checked);
                    if (checked) {
                      updateEducation(item.id, 'endDate', 'Present');
                    } else {
                      updateEducation(item.id, 'endDate', '');
                    }
                  }}
                  style={{ width: '16px', height: '16px', cursor: 'pointer' }}
                />
                <label htmlFor={`edu-curr-${item.id}`} className="input-label" style={{ cursor: 'pointer', marginBottom: 0 }}>
                  I currently study here
                </label>
              </div>

              <div className="input-container input-full">
                <label className="input-label" htmlFor={`edu-desc-${item.id}`}>
                  Description / Honors / GPA / Core courses
                </label>
                <textarea
                  id={`edu-desc-${item.id}`}
                  className="input-field"
                  placeholder="Graduated with GPA 3.9. Core courses in Software Architectures..."
                  value={item.current && item.endDate !== 'Present' ? (updateEducation(item.id, 'endDate', 'Present'), item.description) : item.description}
                  onChange={(e) => updateEducation(item.id, 'description', e.target.value)}
                />
              </div>
            </div>
          </div>
        ))}

        <button type="button" className="btn-secondary" onClick={addEducation} style={{ alignSelf: 'flex-start' }}>
          <Plus size={16} /> Add Education
        </button>
      </div>
    </InputGroup>
  );
}
