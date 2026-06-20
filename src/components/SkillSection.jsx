import React from 'react';
import { useResume } from '../context/ResumeContext';
import { Award, Plus, Trash2 } from 'lucide-react';
import InputGroup from './InputGroup';

export default function SkillSection({ isOpen, onToggle }) {
  const { skills, addSkill, updateSkill, removeSkill } = useResume();

  return (
    <InputGroup title="Skills" icon={Award} isOpen={isOpen} onToggle={onToggle}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        
        {skills.map((skill) => (
          <div key={skill.id} className="skill-row animate-fade-in" style={{
            border: '1px solid var(--border-color)',
            padding: '0.5rem 0.75rem',
            borderRadius: '0.375rem',
            backgroundColor: 'rgba(15, 23, 42, 0.2)'
          }}>
            <input
              type="text"
              className="input-field"
              placeholder="e.g. React / TypeScript"
              value={skill.name}
              onChange={(e) => updateSkill(skill.id, 'name', e.target.value)}
              style={{ padding: '0.375rem 0.5rem', fontSize: '0.85rem' }}
            />
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <input
                type="range"
                min="10"
                max="100"
                step="5"
                value={skill.level || 80}
                onChange={(e) => updateSkill(skill.id, 'level', parseInt(e.target.value, 10))}
                style={{ width: '80px', cursor: 'pointer' }}
              />
              <span className="input-label" style={{ minWidth: '2rem', textAlign: 'right', fontSize: '0.8rem' }}>
                {skill.level || 80}%
              </span>
            </div>

            <button
              type="button"
              className="btn-remove-item"
              onClick={() => removeSkill(skill.id)}
              style={{ padding: '0.25rem' }}
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}

        <button type="button" className="btn-secondary" onClick={addSkill} style={{ alignSelf: 'flex-start', marginTop: '0.25rem' }}>
          <Plus size={16} /> Add Skill
        </button>
      </div>
    </InputGroup>
  );
}
