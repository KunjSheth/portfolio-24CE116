import React, { useState } from 'react';
import { Mail, Send, CheckCircle, Info, HelpCircle, Eye, EyeOff } from 'lucide-react';

// Practical 2: Contact component with controlled form input, useState live character count, and visibility toggle
function Contact() {
  const [formData, setFormData] = useState({
    name: 'Kunj Sheth',
    email: '24ce116@charusat.edu.in',
    subject: 'ITUE301 Portfolio Inquiry',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  // Practical 2 Step 6: Second useState variable to toggle visibility of an element (tooltip / preview)
  const [showTooltip, setShowTooltip] = useState(false);
  const [showLivePreview, setShowLivePreview] = useState(true);

  const maxChars = 250;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div className="glass-card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
          <div>
            <h2 style={{ fontSize: '1.8rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <Mail size={26} color="var(--accent-color)" /> Contact & Feedback Form
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              Practical 2: Controlled Form Inputs with `useState` hook and Live Character Counter
            </p>
          </div>

          <button
            onClick={() => setShowTooltip(prev => !prev)}
            className="btn btn-secondary btn-sm"
            title="Toggle help tooltip"
            style={{ borderRadius: '50px', gap: '0.3rem' }}
          >
            <HelpCircle size={16} /> {showTooltip ? 'Hide Help' : 'Help'}
          </button>
        </div>

        {/* Practical 2 Step 6: Element whose visibility is toggled by useState */}
        {showTooltip && (
          <div style={{ padding: '0.9rem 1.2rem', background: 'rgba(99, 102, 241, 0.15)', borderRadius: '10px', border: '1px solid rgba(99, 102, 241, 0.3)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Info size={18} color="var(--accent-color)" />
            <p style={{ fontSize: '0.88rem', color: 'var(--text-primary)' }}>
              <strong>Lab Note:</strong> Typing in the message box below updates component state in real time via the `onChange` event handler without reloading the page.
            </p>
          </div>
        )}

        {submitted ? (
          <div style={{ padding: '2rem', textAlign: 'center', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '12px', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
            <CheckCircle size={48} color="#10b981" style={{ marginBottom: '1rem' }} />
            <h3 style={{ color: '#10b981', marginBottom: '0.5rem' }}>Message Sent Successfully!</h3>
            <p style={{ color: 'var(--text-secondary)' }}>
              Thank you for reaching out, <strong>{formData.name}</strong>. Your inquiry regarding "{formData.subject}" has been logged.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Your Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="form-input"
                placeholder="Enter your full name"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="form-input"
                placeholder="Enter your email address"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Subject</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="form-input"
                placeholder="Subject line"
              />
            </div>

            <div className="form-group">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label className="form-label">Message</label>
                {/* Practical 2 Supplementary: Live character count display */}
                <span
                  style={{
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    color: formData.message.length > maxChars ? '#ef4444' : 'var(--text-secondary)'
                  }}
                >
                  {formData.message.length} / {maxChars} characters
                </span>
              </div>

              {/* Practical 2 Step 5: Controlled input tied to useState */}
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                maxLength={maxChars}
                rows={5}
                required
                className="form-textarea"
                placeholder="Write your message here... (observe live character count below)"
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem' }}>
              <button
                type="button"
                onClick={() => setShowLivePreview(prev => !prev)}
                className="btn btn-secondary btn-sm"
                style={{ gap: '0.4rem' }}
              >
                {showLivePreview ? <EyeOff size={15} /> : <Eye size={15} />}
                {showLivePreview ? 'Hide Live Card' : 'Show Live Card'}
              </button>

              <button type="submit" className="btn btn-primary">
                <Send size={16} /> Send Message
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Practical 2 Supplementary: Controlled Form Input Live Preview Card */}
      {showLivePreview && (
        <div className="glass-card" style={{ borderLeft: '4px solid var(--accent-color)' }}>
          <h4 style={{ fontSize: '1rem', color: 'var(--accent-color)', marginBottom: '0.6rem' }}>
            Real-time `useState` Data Binding Preview
          </h4>
          <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
            <p><strong>Name:</strong> {formData.name || '<i>Empty</i>'}</p>
            <p><strong>Email:</strong> {formData.email || '<i>Empty</i>'}</p>
            <p><strong>Subject:</strong> {formData.subject || '<i>Empty</i>'}</p>
            <p><strong>Message:</strong> {formData.message || '(Start typing in the message box to see real-time updates)'}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Contact;
