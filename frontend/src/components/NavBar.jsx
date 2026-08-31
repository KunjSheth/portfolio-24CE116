import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, FolderGit2, Mail, CheckSquare, Sun, Moon, LogIn, LogOut, User, Server } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

// Practical 2: NavBar component using Link from react-router-dom to avoid page reload
function NavBar() {
  const location = useLocation();
  const { isDarkMode, toggleTheme } = useTheme();
  const { user, isAuthenticated, logoutUser } = useAuth();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="nav-brand">
          <span>Kunj Sheth</span>
          <span style={{ fontSize: '0.75rem', fontWeight: 600, padding: '0.2rem 0.5rem', background: 'rgba(99, 102, 241, 0.2)', borderRadius: '4px', color: 'var(--accent-color)' }}>
            24CE116
          </span>
        </Link>

        <ul className="nav-links">
          <li>
            <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>
              <Home size={18} />
              <span>Home</span>
            </Link>
          </li>
          <li>
            <Link to="/projects" className={`nav-link ${isActive('/projects') ? 'active' : ''}`}>
              <FolderGit2 size={18} />
              <span>Projects</span>
            </Link>
          </li>
          <li>
            <Link to="/tasks" className={`nav-link ${isActive('/tasks') ? 'active' : ''}`}>
              <CheckSquare size={18} />
              <span>Tasks</span>
            </Link>
          </li>
          <li>
            <Link to="/api-docs" className={`nav-link ${isActive('/api-docs') ? 'active' : ''}`}>
              <Server size={18} />
              <span>API Explorer</span>
            </Link>
          </li>
          <li>
            <Link to="/contact" className={`nav-link ${isActive('/contact') ? 'active' : ''}`}>
              <Mail size={18} />
              <span>Contact</span>
            </Link>
          </li>

          {/* Practical 2 Supplementary: Dark/Light mode toggle */}
          <li>
            <button
              onClick={toggleTheme}
              className="btn btn-secondary btn-sm"
              title="Toggle Light / Dark Mode"
              style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', borderRadius: '50px' }}
            >
              {isDarkMode ? <Sun size={16} color="#f59e0b" /> : <Moon size={16} color="#6366f1" />}
              <span style={{ fontSize: '0.8rem' }}>{isDarkMode ? 'Light' : 'Dark'}</span>
            </button>
          </li>

          {/* Practical 7 Auth Links */}
          {isAuthenticated ? (
            <li style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <span className="badge" style={{ backgroundColor: 'rgba(16, 185, 129, 0.15)', color: '#10b981' }}>
                <User size={12} /> {user?.name || 'Student'}
              </span>
              <button onClick={logoutUser} className="btn btn-secondary btn-sm" title="Logout">
                <LogOut size={15} /> Logout
              </button>
            </li>
          ) : (
            <li>
              <Link to="/login" className="btn btn-primary btn-sm">
                <LogIn size={15} /> Login
              </Link>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
}

export default NavBar;
