import React from 'react';
import { useResume } from '../context/ResumeContext';
import { User } from 'lucide-react';
import InputGroup from './InputGroup';

export default function PersonalForm({ isOpen, onToggle }) {
  const { personalInfo, setPersonalInfo } = useResume();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPersonalInfo((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <InputGroup title="Personal Information" icon={User} isOpen={isOpen} onToggle={onToggle}>
      <div className="input-grid">
        <div className="input-container">
          <label className="input-label" htmlFor="fullName">Full Name</label>
          <input
            id="fullName"
            type="text"
            name="fullName"
            className="input-field"
            placeholder="e.g. Jonathan Doe"
            value={personalInfo.fullName}
            onChange={handleChange}
          />
        </div>

        <div className="input-container">
          <label className="input-label" htmlFor="title">Professional Title</label>
          <input
            id="title"
            type="text"
            name="title"
            className="input-field"
            placeholder="e.g. Senior Frontend Engineer"
            value={personalInfo.title}
            onChange={handleChange}
          />
        </div>

        <div className="input-container">
          <label className="input-label" htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            name="email"
            className="input-field"
            placeholder="e.g. name@example.com"
            value={personalInfo.email}
            onChange={handleChange}
          />
        </div>

        <div className="input-container">
          <label className="input-label" htmlFor="phone">Phone Number</label>
          <input
            id="phone"
            type="tel"
            name="phone"
            className="input-field"
            placeholder="e.g. +1 (555) 019-2834"
            value={personalInfo.phone}
            onChange={handleChange}
          />
        </div>

        <div className="input-container">
          <label className="input-label" htmlFor="location">Location</label>
          <input
            id="location"
            type="text"
            name="location"
            className="input-field"
            placeholder="e.g. San Francisco, CA"
            value={personalInfo.location}
            onChange={handleChange}
          />
        </div>

        <div className="input-container">
          <label className="input-label" htmlFor="website">Portfolio Website</label>
          <input
            id="website"
            type="url"
            name="website"
            className="input-field"
            placeholder="e.g. https://myportfolio.com"
            value={personalInfo.website}
            onChange={handleChange}
          />
        </div>

        <div className="input-container">
          <label className="input-label" htmlFor="github">GitHub Profile</label>
          <input
            id="github"
            type="text"
            name="github"
            className="input-field"
            placeholder="e.g. github.com/username"
            value={personalInfo.github}
            onChange={handleChange}
          />
        </div>

        <div className="input-container">
          <label className="input-label" htmlFor="linkedin">LinkedIn Profile</label>
          <input
            id="linkedin"
            type="text"
            name="linkedin"
            className="input-field"
            placeholder="e.g. linkedin.com/in/username"
            value={personalInfo.linkedin}
            onChange={handleChange}
          />
        </div>

        <div className="input-container input-full">
          <label className="input-label" htmlFor="summary">Professional Summary</label>
          <textarea
            id="summary"
            name="summary"
            className="input-field"
            placeholder="Brief professional profile summary..."
            value={personalInfo.summary}
            onChange={handleChange}
          />
        </div>
      </div>
    </InputGroup>
  );
}
