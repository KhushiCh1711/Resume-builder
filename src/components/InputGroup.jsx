import React from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function InputGroup({ title, icon: Icon, isOpen, onToggle, children }) {
  return (
    <div className={`form-group-card ${isOpen ? 'open' : ''}`}>
      <div className="form-group-header" onClick={onToggle}>
        <div className="form-group-title">
          {Icon && <Icon size={18} />}
          <span>{title}</span>
        </div>
        {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
      </div>
      {isOpen && (
        <div className="form-group-content animate-fade-in">
          {children}
        </div>
      )}
    </div>
  );
}
