import React, { useState } from 'react';
import FormPanel from './components/FormPanel';
import PreviewPanel from './components/PreviewPanel';
import { ResumeProvider } from './context/ResumeContext';
import { Edit3, Eye } from 'lucide-react';

function MainApp() {
  const [activeTab, setActiveTab] = useState('edit');

  return (
    <div className="app-container">
      {/* Mobile Tabs Bar */}
      <div className="mobile-tabs">
        <button
          type="button"
          className={`mobile-tab-btn ${activeTab === 'edit' ? 'active' : ''}`}
          onClick={() => setActiveTab('edit')}
        >
          <Edit3 size={16} /> Edit Details
        </button>
        <button
          type="button"
          className={`mobile-tab-btn ${activeTab === 'preview' ? 'active' : ''}`}
          onClick={() => setActiveTab('preview')}
        >
          <Eye size={16} /> Preview Resume
        </button>
      </div>

      {/* Editor & Preview Panels */}
      <FormPanel isActive={activeTab === 'edit'} />
      <PreviewPanel isActive={activeTab === 'preview'} />
    </div>
  );
}

export default function App() {
  return (
    <ResumeProvider>
      <MainApp />
    </ResumeProvider>
  );
}
