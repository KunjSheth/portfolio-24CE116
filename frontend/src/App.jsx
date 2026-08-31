import React from 'react';
import { Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import TaskManager from './pages/TaskManager';
import Login from './pages/Login';
import Register from './pages/Register';
import ApiDocs from './pages/ApiDocs';
import NotFound from './pages/NotFound';

function App() {
  return (
    <div className="app-container">
      {/* Practical 2: NavBar with client-side Link navigation */}
      <NavBar />

      <main className="main-content">
        {/* Practical 2 Step 3: Routes and Route definitions */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/tasks" element={<TaskManager />} />
          <Route path="/api-docs" element={<ApiDocs />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          {/* Practical 2 Supplementary: 404 Not Found fallback route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      {/* Practical 1: Footer component */}
      <Footer />
    </div>
  );
}

export default App;
