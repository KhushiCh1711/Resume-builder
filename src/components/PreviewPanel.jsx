import React, { useState, useRef, useEffect } from 'react';
import { useResume } from '../context/ResumeContext';
import { ZoomIn, ZoomOut, Maximize2, Download, CheckCircle, FileText } from 'lucide-react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

import ModernTemplate from '../templates/ModernTemplate';
import ClassicTemplate from '../templates/ClassicTemplate';
import MinimalTemplate from '../templates/MinimalTemplate';

export default function PreviewPanel({ isActive }) {
  const { personalInfo, experience, education, projects, skills, themeSettings } = useResume();
  const [zoom, setZoom] = useState(0.85);
  const [viewportScale, setViewportScale] = useState(1);
  const [isExporting, setIsExporting] = useState(false);
  const [exportSuccess, setExportSuccess] = useState(false);
  const printRef = useRef(null);

  useEffect(() => {
    const updateViewportScale = () => {
      const availableWidth = window.innerWidth - 48;
      const maxScale = Math.max(0.5, Math.min(1, availableWidth / 794));
      setViewportScale(maxScale);
    };

    updateViewportScale();
    window.addEventListener('resize', updateViewportScale);

    return () => window.removeEventListener('resize', updateViewportScale);
  }, []);

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 0.1, 1.5));
  const handleZoomOut = () => setZoom((prev) => Math.max(prev - 0.1, 0.4));
  const handleZoomReset = () => setZoom(0.85);

  const exportPDF = async () => {
    if (isExporting) return;
    setIsExporting(true);
    setExportSuccess(false);

    try {
      const element = printRef.current;
      
      // Store original styles that could be affected by scaling during capture
      const originalTransform = element.style.transform;
      
      // Reset transform temporarily for clean canvas rendering
      element.style.transform = 'none';
      
      // Render using html2canvas at higher scale (2x) for high resolution
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
        windowWidth: 794,
        windowHeight: 1123,
      });

      // Restore zoom transform
      element.style.transform = originalTransform;

      // Create PDF
      const imgData = canvas.toDataURL('image/jpeg', 1.0);
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'px',
        format: 'a4',
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();

      pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight);
      
      const fileName = personalInfo.fullName 
        ? `${personalInfo.fullName.trim().replace(/\s+/g, '_')}_Resume.pdf` 
        : 'Resume.pdf';
        
      pdf.save(fileName);
      
      // Success feedback
      setExportSuccess(true);
      setTimeout(() => setExportSuccess(false), 3000);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Failed to generate PDF. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  const renderTemplate = () => {
    const props = { personalInfo, experience, education, projects, skills };
    switch (themeSettings.selectedTemplate) {
      case 'classic':
        return <ClassicTemplate {...props} />;
      case 'minimalist':
        return <MinimalTemplate {...props} />;
      case 'modern':
      default:
        return <ModernTemplate {...props} />;
    }
  };

  // Build the styling class list dynamically based on user selections
  const paperClasses = [
    'resume-paper',
    `font-family-${themeSettings.fontFamily.toLowerCase()}`,
    `margin-${themeSettings.margins}`,
    `section-margin-${themeSettings.margins}`,
    `font-size-${themeSettings.fontSize}`,
    `line-spacing-${themeSettings.lineSpacing}`,
  ].join(' ');

  return (
    <div className={`preview-panel ${isActive ? 'active' : ''}`}>
      {/* Controls Bar */}
      <div className="preview-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <FileText size={18} style={{ color: 'var(--text-muted)' }} />
          <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>Live Preview</span>
        </div>

        <div className="preview-controls">
          <button type="button" className="btn-icon" onClick={handleZoomOut} title="Zoom Out">
            <ZoomOut size={16} />
          </button>
          <span className="zoom-indicator">{Math.round(zoom * 100)}%</span>
          <button type="button" className="btn-icon" onClick={handleZoomIn} title="Zoom In">
            <ZoomIn size={16} />
          </button>
          <button type="button" className="btn-icon" onClick={handleZoomReset} title="Reset Zoom">
            <Maximize2 size={16} />
          </button>
          
          <div style={{ borderLeft: '1px solid var(--border-color)', height: '20px', margin: '0 0.25rem' }} />

          <button
            type="button"
            className="btn-primary"
            onClick={exportPDF}
            disabled={isExporting}
            style={{
              padding: '0.45rem 1rem',
              fontSize: '0.85rem',
              backgroundColor: exportSuccess ? 'var(--success)' : 'var(--accent)',
            }}
          >
            {isExporting ? (
              <>
                <span className="animate-spin" style={{ display: 'inline-block', marginRight: '0.25rem' }}>⌛</span>
                Exporting...
              </>
            ) : exportSuccess ? (
              <>
                <CheckCircle size={16} />
                Downloaded!
              </>
            ) : (
              <>
                <Download size={16} />
                Download PDF
              </>
            )}
          </button>
        </div>
      </div>

      {/* Scrollable sheet container */}
      <div className="preview-scroll-container">
        <div
          className="resume-paper-shadow"
          style={{
            transform: `scale(${Math.min(zoom, viewportScale)})`,
            transformOrigin: 'top center',
            marginBottom: `${(1123 * Math.min(zoom, viewportScale) - 1123) * -1 + 40}px`
          }}
        >
          <div
            id="resume-preview"
            ref={printRef}
            className={paperClasses}
            style={{
              '--resume-primary': themeSettings.primaryColor,
              '--resume-primary-light': `${themeSettings.primaryColor}22`
            }}
          >
            {renderTemplate()}
          </div>
        </div>
      </div>
    </div>
  );
}
