import React, { useState, useEffect } from 'react';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';
import { Search, ExternalLink, Star, GitFork, FolderGit2, RefreshCw } from 'lucide-react';

function Projects() {
  const [username, setUsername] = useState('KunjSheth'); // Default GitHub user
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Fallback curated projects array
  const featuredProjects = [
    {
      id: 101,
      name: 'portfolio-24ce116',
      description: 'Full-Stack React + Node.js + MongoDB portfolio web application featuring JWT authentication and modular components.',
      stargazers_count: 15,
      forks_count: 5,
      language: 'React 18 / Vite',
      html_url: 'https://github.com/KunjSheth/portfolio-24ce116'
    },
    {
      id: 102,
      name: 'express-task-api',
      description: 'RESTful backend API engine built with Node.js, Express, and Mongoose schema validation with middleware logging.',
      stargazers_count: 22,
      forks_count: 7,
      language: 'Node.js / Express',
      html_url: 'https://github.com/KunjSheth/portfolio-24ce116'
    },
    {
      id: 103,
      name: 'jwt-security-middleware',
      description: 'Token authorization pipeline with bcryptjs password hashing and middleware verification.',
      stargazers_count: 28,
      forks_count: 11,
      language: 'JavaScript / Security',
      html_url: 'https://github.com/KunjSheth/portfolio-24ce116'
    }
  ];

  const fetchRepos = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=12`);
      if (!response.ok) {
        throw new Error(`GitHub API returned status ${response.status}: User '${username}' not found or rate limited.`);
      }
      const data = await response.json();
      setRepos(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRepos();
  }, [username]);

  const filteredRepos = repos.filter(repo =>
    repo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (repo.description && repo.description.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div>
      <div className="glass-card">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', marginBottom: '1rem' }}>
          <div>
            <h2 style={{ fontSize: '1.8rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <FolderGit2 size={26} color="var(--accent-color)" /> GitHub Repositories & Projects
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              Practical 3: Consuming external REST API (`https://api.github.com/users/{username}/repos`)
            </p>
          </div>

          <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
            <input
              type="text"
              placeholder="Enter GitHub username..."
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="form-input"
              style={{ width: '200px', padding: '0.5rem 0.8rem', fontSize: '0.85rem' }}
            />
            <button onClick={fetchRepos} className="btn btn-secondary btn-sm">
              <RefreshCw size={14} /> Fetch
            </button>
          </div>
        </div>

        {/* Practical 3 Supplementary: Search Filter Input */}
        <div style={{ position: 'relative', marginTop: '1rem' }}>
          <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
          <input
            type="text"
            placeholder="Search fetched repositories by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="form-input"
            style={{ paddingLeft: '2.8rem' }}
          />
        </div>
      </div>

      {/* Practical 3 Conditional Rendering: Loading, Error, or Success */}
      {loading ? (
        <Spinner message={`Fetching repositories for user '${username}' from GitHub API...`} />
      ) : error ? (
        <ErrorMessage message={error} onRetry={fetchRepos} />
      ) : (
        <div>
          <h3 style={{ marginBottom: '1rem', fontSize: '1.2rem', color: 'var(--text-secondary)' }}>
            Live GitHub Repositories ({filteredRepos.length})
          </h3>

          <div className="grid-3" style={{ marginBottom: '2.5rem' }}>
            {filteredRepos.length > 0 ? (
              filteredRepos.map((repo) => (
                <div key={repo.id} className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '1.5rem', marginBottom: 0 }}>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                      <h4 style={{ fontSize: '1.1rem', wordBreak: 'break-word', color: 'var(--accent-color)' }}>
                        {repo.name}
                      </h4>
                      <a href={repo.html_url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)' }}>
                        <ExternalLink size={16} />
                      </a>
                    </div>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '1rem', height: '40px', overflow: 'hidden' }}>
                      {repo.description || 'No description provided.'}
                    </p>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: 'var(--glass-border)', paddingTop: '0.8rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <span>{repo.language || 'General'}</span>
                    <div style={{ display: 'flex', gap: '0.8rem' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                        <Star size={14} color="#f59e0b" /> {repo.stargazers_count}
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                        <GitFork size={14} /> {repo.forks_count}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p style={{ gridColumn: '1 / -1', color: 'var(--text-secondary)', textAlign: 'center', padding: '2rem' }}>
                No repositories match your search query "{searchTerm}".
              </p>
            )}
          </div>
        </div>
      )}

      {/* Practical 1 Student Assignment: Hardcoded featured projects */}
      <div className="glass-card">
        <h3 style={{ fontSize: '1.3rem', marginBottom: '1rem' }}>
          Featured Course Projects (Practical Assignment)
        </h3>

        <div className="grid-3">
          {featuredProjects.map((project) => (
            <div key={project.id} style={{ padding: '1.2rem', borderRadius: '12px', background: 'rgba(255,255,255,0.03)', border: 'var(--glass-border)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                <h4 style={{ fontSize: '1.05rem', color: 'var(--text-primary)' }}>{project.name}</h4>
                <span className="badge">{project.language}</span>
              </div>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '0.8rem' }}>
                {project.description}
              </p>
              <a href={project.html_url} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
                View Project Code <ExternalLink size={13} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Projects;
