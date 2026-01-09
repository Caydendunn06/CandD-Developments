'use client';

import { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export default function QuoteForm() {
  const [formData, setFormData] = useState({
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    projectType: '',
    projectTitle: '',
    projectDescription: '',
    budgetRange: '',
    timeline: '',
    technicalRequirements: '',
    targetAudience: '',
    existingSystems: '',
    additionalNotes: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch('/api/submit-quote', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to submit quote request');
      }

      setSubmitStatus('success');
      setFormData({
        companyName: '',
        contactName: '',
        email: '',
        phone: '',
        projectType: '',
        projectTitle: '',
        projectDescription: '',
        budgetRange: '',
        timeline: '',
        technicalRequirements: '',
        targetAudience: '',
        existingSystems: '',
        additionalNotes: ''
      });
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="companyName" className="block text-sm font-medium text-black mb-2">
            Company Name (Optional)
          </label>
          <input
            type="text"
            id="companyName"
            name="companyName"
            value={formData.companyName}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray/30 rounded-lg focus:ring-2 focus:ring-blue focus:border-transparent transition-all text-black"
          />
        </div>

        <div>
          <label htmlFor="contactName" className="block text-sm font-medium text-black mb-2">
            Your Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="contactName"
            name="contactName"
            value={formData.contactName}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-gray/30 rounded-lg focus:ring-2 focus:ring-blue focus:border-transparent transition-all text-black"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-black mb-2">
            Email Address <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-gray/30 rounded-lg focus:ring-2 focus:ring-blue focus:border-transparent transition-all text-black"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-black mb-2">
            Phone Number
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray/30 rounded-lg focus:ring-2 focus:ring-blue focus:border-transparent transition-all text-black"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="projectType" className="block text-sm font-medium text-black mb-2">
            Project Type <span className="text-red-500">*</span>
          </label>
          <select
            id="projectType"
            name="projectType"
            value={formData.projectType}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-gray/30 rounded-lg focus:ring-2 focus:ring-blue focus:border-transparent transition-all text-black"
          >
            <option value="">Select a type</option>
            <option value="web">Web Application</option>
            <option value="mobile">Mobile Application</option>
            <option value="desktop">Desktop Application</option>
            <option value="api">API Development</option>
            <option value="integration">System Integration</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div>
          <label htmlFor="budgetRange" className="block text-sm font-medium text-black mb-2">
            Budget Range
          </label>
          <select
            id="budgetRange"
            name="budgetRange"
            value={formData.budgetRange}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray/30 rounded-lg focus:ring-2 focus:ring-blue focus:border-transparent transition-all text-black"
          >
            <option value="">Select a range</option>
            <option value="under-10k">Under $10,000</option>
            <option value="10k-25k">$10,000 - $25,000</option>
            <option value="25k-50k">$25,000 - $50,000</option>
            <option value="50k-100k">$50,000 - $100,000</option>
            <option value="100k-plus">$100,000+</option>
            <option value="flexible">Flexible</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="projectTitle" className="block text-sm font-medium text-black mb-2">
          Project Title <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="projectTitle"
          name="projectTitle"
          value={formData.projectTitle}
          onChange={handleChange}
          required
          placeholder="Brief name for your project"
          className="w-full px-4 py-3 border border-gray/30 rounded-lg focus:ring-2 focus:ring-blue focus:border-transparent transition-all text-black"
        />
      </div>

      <div>
        <label htmlFor="projectDescription" className="block text-sm font-medium text-black mb-2">
          Project Description <span className="text-red-500">*</span>
        </label>
        <textarea
          id="projectDescription"
          name="projectDescription"
          value={formData.projectDescription}
          onChange={handleChange}
          required
          rows={5}
          placeholder="Describe your project goals, key features, and what problems it will solve..."
          className="w-full px-4 py-3 border border-gray/30 rounded-lg focus:ring-2 focus:ring-blue focus:border-transparent transition-all resize-none text-black"
        />
      </div>

      <div>
        <label htmlFor="timeline" className="block text-sm font-medium text-black mb-2">
          Desired Timeline
        </label>
        <input
          type="text"
          id="timeline"
          name="timeline"
          value={formData.timeline}
          onChange={handleChange}
          placeholder="e.g., 3 months, ASAP, Flexible"
          className="w-full px-4 py-3 border border-gray/30 rounded-lg focus:ring-2 focus:ring-blue focus:border-transparent transition-all text-black"
        />
      </div>

      <div>
        <label htmlFor="technicalRequirements" className="block text-sm font-medium text-black mb-2">
          Technical Requirements
        </label>
        <textarea
          id="technicalRequirements"
          name="technicalRequirements"
          value={formData.technicalRequirements}
          onChange={handleChange}
          rows={3}
          placeholder="Any specific technologies, platforms, or integrations needed..."
          className="w-full px-4 py-3 border border-gray/30 rounded-lg focus:ring-2 focus:ring-blue focus:border-transparent transition-all resize-none text-black"
        />
      </div>

      <div>
        <label htmlFor="targetAudience" className="block text-sm font-medium text-black mb-2">
          Target Audience
        </label>
        <input
          type="text"
          id="targetAudience"
          name="targetAudience"
          value={formData.targetAudience}
          onChange={handleChange}
          placeholder="Who will use this software?"
          className="w-full px-4 py-3 border border-gray/30 rounded-lg focus:ring-2 focus:ring-blue focus:border-transparent transition-all text-black"
        />
      </div>

      <div>
        <label htmlFor="existingSystems" className="block text-sm font-medium text-black mb-2">
          Existing Systems & Integrations
        </label>
        <textarea
          id="existingSystems"
          name="existingSystems"
          value={formData.existingSystems}
          onChange={handleChange}
          rows={3}
          placeholder="Describe any current systems this needs to integrate with..."
          className="w-full px-4 py-3 border border-gray/30 rounded-lg focus:ring-2 focus:ring-blue focus:border-transparent transition-all resize-none text-black"
        />
      </div>

      <div>
        <label htmlFor="additionalNotes" className="block text-sm font-medium text-black mb-2">
          Additional Notes
        </label>
        <textarea
          id="additionalNotes"
          name="additionalNotes"
          value={formData.additionalNotes}
          onChange={handleChange}
          rows={3}
          placeholder="Any other information you'd like to share..."
          className="w-full px-4 py-3 border border-gray/30 rounded-lg focus:ring-2 focus:ring-blue focus:border-transparent transition-all resize-none text-black"
        />
      </div>

      {submitStatus === 'success' && (
        <div className="bg-green-50 border border-green-200 text-green-800 px-6 py-4 rounded-lg flex items-center space-x-3">
          <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
          <p>Your quote request has been submitted successfully! We'll review it and get back to you within 1-2 business days.</p>
        </div>
      )}

      {submitStatus === 'error' && (
        <div className="bg-red-50 border border-red-200 text-red-800 px-6 py-4 rounded-lg">
          <p>There was an error submitting your request. Please try again or contact us directly.</p>
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full btn btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
      >
        {isSubmitting ? (
          <span>Submitting...</span>
        ) : (
          <>
            <span>Submit Quote Request</span>
            <ArrowRight className="w-5 h-5" />
          </>
        )}
      </button>
    </form>
  );
}
