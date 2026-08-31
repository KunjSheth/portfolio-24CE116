import React from 'react';
import { Layers, CheckCircle2 } from 'lucide-react';

// Practical 1: Skills component accepting `skillList` props array and mapping over it
function Skills({ skillList = [] }) {
  return (
    <section className="glass-card">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
        <Layers size={22} color="var(--accent-color)" />
        <h2 style={{ fontSize: '1.6rem' }}>Technical Skills & Competencies</h2>
      </div>

      <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.2rem' }}>
        Skill array passed dynamically via parent props (`App.jsx` → `Skills.jsx`):
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
        {skillList.map((skill, index) => (
          <div
            key={skill}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.6rem 1.1rem',
              borderRadius: '12px',
              background: 'rgba(99, 102, 241, 0.1)',
              border: '1px solid rgba(99, 102, 241, 0.25)',
              color: 'var(--text-primary)',
              fontSize: '0.95rem',
              fontWeight: 500,
              transition: 'transform 0.2s ease, background-color 0.2s ease'
            }}
          >
            <CheckCircle2 size={16} color="var(--accent-color)" />
            <span>{skill}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
