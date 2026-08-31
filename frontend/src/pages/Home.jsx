import React from 'react';
import Header from '../components/Header';
import About from '../components/About';
import Skills from '../components/Skills';
import { ArrowRight, Code2, ShieldCheck, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

function Home() {
  const studentSkills = [
    'React 18',
    'Vite Scaffolding',
    'JavaScript (ES6+)',
    'Node.js Server',
    'Express.js Middleware',
    'MongoDB Database',
    'Mongoose Schemas',
    'RESTful APIs',
    'JWT Authentication',
    'React Router v6',
    'HTML5 & Modern CSS3',
    'Git & Version Control'
  ];

  return (
    <div>
      {/* Practical 1: Header component receiving props */}
      <Header name="Kunj Sheth" themeColor="#6366f1" />

      {/* Practical 1: About component */}
      <About />

      {/* Practical 1: Skills component receiving skillList props array */}
      <Skills skillList={studentSkills} />

      {/* Practical Lab Highlights Card */}
      <section className="glass-card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.2rem' }}>
          <Zap size={22} color="#f59e0b" />
          <h2 style={{ fontSize: '1.5rem' }}>Completed Lab Practicals Overview</h2>
        </div>

        <div className="grid-3">
          <div style={{ padding: '1.2rem', borderRadius: '12px', background: 'rgba(255,255,255,0.02)', border: 'var(--glass-border)' }}>
            <span className="badge" style={{ marginBottom: '0.6rem' }}>Practicals 1–3</span>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '0.4rem' }}>React UI & Routing</h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '0.8rem' }}>
              Vite setup, reusable components, props, state management, client-side routing, and GitHub API consumption.
            </p>
            <Link to="/projects" style={{ color: 'var(--accent-color)', fontSize: '0.85rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.3rem', textDecoration: 'none' }}>
              Explore Projects API <ArrowRight size={14} />
            </Link>
          </div>

          <div style={{ padding: '1.2rem', borderRadius: '12px', background: 'rgba(255,255,255,0.02)', border: 'var(--glass-border)' }}>
            <span className="badge" style={{ marginBottom: '0.6rem', backgroundColor: 'rgba(16, 185, 129, 0.15)', color: '#10b981' }}>Practicals 4–5</span>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '0.4rem' }}>Node & Express Backend</h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '0.8rem' }}>
              Express server setup, request logging middleware, Mongoose schema validation, and CRUD endpoints.
            </p>
            <Link to="/tasks" style={{ color: 'var(--accent-color)', fontSize: '0.85rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.3rem', textDecoration: 'none' }}>
              View Task API <ArrowRight size={14} />
            </Link>
          </div>

          <div style={{ padding: '1.2rem', borderRadius: '12px', background: 'rgba(255,255,255,0.02)', border: 'var(--glass-border)' }}>
            <span className="badge" style={{ marginBottom: '0.6rem', backgroundColor: 'rgba(168, 85, 247, 0.15)', color: '#a855f7' }}>Practicals 6–7</span>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '0.4rem' }}>Full-Stack & JWT Auth</h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '0.8rem' }}>
              End-to-end React + Node + MongoDB integration, CORS handling, password hashing with bcrypt, and JWT middleware.
            </p>
            <Link to="/login" style={{ color: 'var(--accent-color)', fontSize: '0.85rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.3rem', textDecoration: 'none' }}>
              Test Authentication <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
