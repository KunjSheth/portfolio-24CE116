import React from 'react';
import { Github, Linkedin, Mail, Heart } from 'lucide-react';

// Practical 1: Footer component
function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div style={{ maxWdith: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: '1.2rem' }}>
          <a
            href="https://github.com/KunjSheth"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'var(--text-secondary)', transition: 'color 0.2s ease' }}
          >
            <Github size={20} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'var(--text-secondary)', transition: 'color 0.2s ease' }}
          >
            <Linkedin size={20} />
          </a>
          <a
            href="mailto:24ce116@charusat.edu.in"
            style={{ color: 'var(--text-secondary)', transition: 'color 0.2s ease' }}
          >
            <Mail size={20} />
          </a>
        </div>

        <p style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.9rem' }}>
          Crafted with <Heart size={14} color="#ef4444" fill="#ef4444" /> by <strong>Kunj Sheth (24CE116)</strong> | CHARUSAT FTE B.Tech CE
        </p>

        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
          © {currentYear} Kunj Sheth (24CE116). All rights reserved. Built with React 18, Vite, Express & MongoDB.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
