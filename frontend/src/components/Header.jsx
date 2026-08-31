import React from 'react';
import { Award, BookOpen, UserCheck } from 'lucide-react';

// Practical 1: Header component receiving `name` and `themeColor` props
function Header({ name = 'Kunj Sheth', themeColor = '#6366f1' }) {
  return (
    <header className="glass-card" style={{ borderTop: `4px solid ${themeColor}` }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
            <span className="badge" style={{ borderColor: themeColor, color: themeColor }}>
              <UserCheck size={14} /> Student Portfolio
            </span>
            <span className="badge" style={{ backgroundColor: 'rgba(16, 185, 129, 0.15)', color: '#10b981' }}>
              B.Tech CE - 5th Sem (24CE116)
            </span>
          </div>

          <h1 style={{ fontSize: '2.4rem', lineHeight: '1.2', marginBottom: '0.4rem' }}>
            {name}
          </h1>

          <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', fontWeight: 500 }}>
            Full-Stack Web Developer & Computer Engineering Student
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', textAlign: 'right' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            <BookOpen size={16} />
            <span>Charotar University of Science and Technology (CHARUSAT)</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'flex-end', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            <Award size={16} />
            <span>Subject: Advanced Web Development Frameworks (ITUE301)</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
