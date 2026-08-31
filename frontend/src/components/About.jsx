import React from 'react';
import { Code, Terminal, Cpu, Database } from 'lucide-react';

// Practical 1: About component displaying bio text and technical focus
function About() {
  return (
    <section className="glass-card">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
        <Terminal size={22} color="var(--accent-color)" />
        <h2 style={{ fontSize: '1.6rem' }}>About Me</h2>
      </div>

      <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', marginBottom: '1.5rem', leading: '1.7' }}>
        Hello! I am <strong>Kunj Sheth</strong> (Roll No: <strong>24CE116</strong>), a dedicated 3rd-year Computer Engineering student (B.Tech CE - 5th Semester) at
        Charotar University of Science and Technology (CHARUSAT), FTE. I am deeply passionate about modern web
        development frameworks, responsive UI/UX architecture, scalable Node.js microservices, and reactive full-stack web applications.
      </p>

      <div className="grid-3">
        <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: 'var(--glass-border)' }}>
          <Code size={20} color="#6366f1" style={{ marginBottom: '0.4rem' }} />
          <h4 style={{ fontSize: '1.05rem', marginBottom: '0.3rem' }}>Frontend Mastery</h4>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            Building modular, component-based UIs with React 18, Vite, React Router v6, and modern CSS glassmorphism.
          </p>
        </div>

        <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: 'var(--glass-border)' }}>
          <Cpu size={20} color="#a855f7" style={{ marginBottom: '0.4rem' }} />
          <h4 style={{ fontSize: '1.05rem', marginBottom: '0.3rem' }}>Backend Architecture</h4>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            Designing RESTful Express.js servers with custom request logging, JWT authentication pipelines, and error handlers.
          </p>
        </div>

        <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: 'var(--glass-border)' }}>
          <Database size={20} color="#10b981" style={{ marginBottom: '0.4rem' }} />
          <h4 style={{ fontSize: '1.05rem', marginBottom: '0.3rem' }}>NoSQL Database</h4>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            Creating strict data schemas using Mongoose & MongoDB with server-side validation and efficient query indexing.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
