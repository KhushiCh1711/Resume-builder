import React from 'react';
import { useResume } from '../context/ResumeContext';
import { Palette, Layout, Type, FileText, Check } from 'lucide-react';
import InputGroup from './InputGroup';

const colorPresets = [
  { name: 'Indigo', value: '#6366f1' },
  { name: 'Emerald', value: '#10b981' },
  { name: 'Teal', value: '#14b8a6' },
  { name: 'Crimson', value: '#e11d48' },
  { name: 'Slate', value: '#475569' },
  { name: 'Amber', value: '#f59e0b' },
  { name: 'Midnight', value: '#0f172a' },
];

const fontPresets = [
  { name: 'Inter (Sleek)', value: 'Inter' },
  { name: 'Outfit (Modern)', value: 'Outfit' },
  { name: 'Roboto (Clean)', value: 'Roboto' },
  { name: 'Georgia (Executive)', value: 'Georgia' },
  { name: 'Lora (Elegant)', value: 'Lora' },
];

export default function Customizer({ isOpen, onToggle }) {
  const { themeSettings, updateThemeSettings } = useResume();

  return (
    <InputGroup title="Template & Styling" icon={Palette} isOpen={isOpen} onToggle={onToggle}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        
        {/* Template Selector */}
        <div className="input-container">
          <label className="input-label" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Layout size={14} /> Choose Template
          </label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem', marginTop: '0.35rem' }}>
            {['modern', 'classic', 'minimalist'].map((template) => (
              <button
                key={template}
                type="button"
                className={`btn-secondary ${themeSettings.selectedTemplate === template ? 'active' : ''}`}
                style={{
                  padding: '0.5rem',
                  fontSize: '0.8rem',
                  borderColor: themeSettings.selectedTemplate === template ? 'var(--accent)' : '',
                  color: themeSettings.selectedTemplate === template ? 'var(--text-primary)' : '',
                  textTransform: 'capitalize',
                  backgroundColor: themeSettings.selectedTemplate === template ? 'rgba(99, 102, 241, 0.1)' : ''
                }}
                onClick={() => updateThemeSettings('selectedTemplate', template)}
              >
                {template}
              </button>
            ))}
          </div>
        </div>

        {/* Accent Colors */}
        <div className="input-container">
          <label className="input-label" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Palette size={14} /> Accent Color
          </label>
          <div className="color-presets">
            {colorPresets.map((preset) => (
              <button
                key={preset.value}
                type="button"
                className={`color-dot ${themeSettings.primaryColor === preset.value ? 'active' : ''}`}
                style={{ backgroundColor: preset.value }}
                onClick={() => updateThemeSettings('primaryColor', preset.value)}
                title={preset.name}
              >
                {themeSettings.primaryColor === preset.value && <Check size={14} />}
              </button>
            ))}
          </div>
          <div className="color-picker-container">
            <span className="input-label" style={{ fontSize: '0.75rem' }}>Custom Accent:</span>
            <input
              type="color"
              className="custom-color-picker"
              value={themeSettings.primaryColor}
              onChange={(e) => updateThemeSettings('primaryColor', e.target.value)}
            />
          </div>
        </div>

        {/* Typography Selector */}
        <div className="input-container">
          <label className="input-label" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Type size={14} /> Typography
          </label>
          <select
            className="input-field"
            value={themeSettings.fontFamily}
            onChange={(e) => updateThemeSettings('fontFamily', e.target.value)}
            style={{ marginTop: '0.25rem' }}
          >
            {fontPresets.map((font) => (
              <option key={font.value} value={font.value}>
                {font.name}
              </option>
            ))}
          </select>
        </div>

        {/* Spacing & Sizing */}
        <div className="input-grid">
          <div className="input-container">
            <label className="input-label" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <FileText size={14} /> Font Size
            </label>
            <select
              className="input-field"
              value={themeSettings.fontSize}
              onChange={(e) => updateThemeSettings('fontSize', e.target.value)}
              style={{ marginTop: '0.25rem' }}
            >
              <option value="small">Small</option>
              <option value="normal">Normal</option>
              <option value="large">Large</option>
            </select>
          </div>

          <div className="input-container">
            <label className="input-label" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <FileText size={14} /> Line Spacing
            </label>
            <select
              className="input-field"
              value={themeSettings.lineSpacing}
              onChange={(e) => updateThemeSettings('lineSpacing', e.target.value)}
              style={{ marginTop: '0.25rem' }}
            >
              <option value="compact">Compact</option>
              <option value="normal">Normal</option>
              <option value="spacious">Spacious</option>
            </select>
          </div>
        </div>

        {/* Margin adjustment */}
        <div className="input-container">
          <label className="input-label" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <FileText size={14} /> Page Margins
          </label>
          <select
            className="input-field"
            value={themeSettings.margins}
            onChange={(e) => updateThemeSettings('margins', e.target.value)}
            style={{ marginTop: '0.25rem' }}
          >
            <option value="compact">Compact (Narrow)</option>
            <option value="normal">Normal</option>
            <option value="spacious">Spacious (Wide)</option>
          </select>
        </div>

      </div>
    </InputGroup>
  );
}
