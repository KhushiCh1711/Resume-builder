import React from 'react';
import { useResume } from '../context/ResumeContext';
import { FolderGit2, Plus, Trash2 } from 'lucide-react';
import InputGroup from './InputGroup';

export default function ProjectSection({ isOpen, onToggle }) {
  const { projects, addProject, updateProject, removeProject } = useResume();

  return (
    <InputGroup title="Projects" icon={FolderGit2} isOpen={isOpen} onToggle={onToggle}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {projects.map((item, index) => (
          <div key={item.id} className="subitem-card animate-fade-in">
            <div className="subitem-header">
              <span className="subitem-title">Project #{index + 1}: {item.name || 'Untitled'}</span>
              <button
                type="button"
                className="btn-remove-item"
                onClick={() => removeProject(item.id)}
                title="Delete Project"
              >
                <Trash2 size={16} />
              </button>
            </div>

            <div className="input-grid">
              <div className="input-container">
                <label className="input-label" htmlFor={`proj-name-${item.id}`}>Project Name</label>
                <input
                  id={`proj-name-${item.id}`}
                  type="text"
                  className="input-field"
                  placeholder="e.g. Chat App"
                  value={item.name}
                  onChange={(e) => updateProject(item.id, 'name', e.target.value)}
                />
              </div>

              <div className="input-container">
                <label className="input-label" htmlFor={`proj-link-${item.id}`}>Project Link (URL)</label>
                <input
                  id={`proj-link-${item.id}`}
                  type="url"
                  className="input-field"
                  placeholder="e.g. github.com/username/chat-app"
                  value={item.link}
                  onChange={(e) => updateProject(item.id, 'link', e.target.value)}
                />
              </div>

              <div className="input-container input-full">
                <label className="input-label" htmlFor={`proj-tech-${item.id}`}>Technologies Used (comma separated)</label>
                <input
                  id={`proj-tech-${item.id}`}
                  type="text"
                  className="input-field"
                  placeholder="e.g. React, WebSockets, Node.js"
                  value={item.technologies}
                  onChange={(e) => updateProject(item.id, 'technologies', e.target.value)}
                />
              </div>

              <div className="input-container input-full">
                <label className="input-label" htmlFor={`proj-desc-${item.id}`}>Description</label>
                <textarea
                  id={`proj-desc-${item.id}`}
                  className="input-field"
                  placeholder="Explain what the project does, key features and your individual contributions..."
                  value={item.description}
                  onChange={(e) => updateProject(item.id, 'description', e.target.value)}
                />
              </div>
            </div>
          </div>
        ))}

        <button type="button" className="btn-secondary" onClick={addProject} style={{ alignSelf: 'flex-start' }}>
          <Plus size={16} /> Add Project
        </button>
      </div>
    </InputGroup>
  );
}
