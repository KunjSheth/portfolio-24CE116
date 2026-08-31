import React, { useState, useEffect } from 'react';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';
import Toast from '../components/Toast';
import { getTasks, createTask, updateTask, deleteTask } from '../services/api';
import { CheckSquare, Plus, Trash2, Edit3, Search, Filter, ShieldCheck, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

function TaskManager() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [toasts, setToasts] = useState([]);

  // Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Filter & Search State
  const [search, setSearch] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');

  // Delete Modal Confirmation State (Practical 6 Supplementary)
  const [taskToDelete, setTaskToDelete] = useState(null);
  
  // Edit Modal State
  const [taskToEdit, setTaskToEdit] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editPriority, setEditPriority] = useState('medium');
  const [isUpdating, setIsUpdating] = useState(false);

  const { isAuthenticated, user } = useAuth();

  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const fetchTasksList = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getTasks(search, priorityFilter);
      setTasks(data);
    } catch (err) {
      setError(err.message || 'Failed to fetch tasks from server');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasksList();
  }, [search, priorityFilter]);

  const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      addToast('Please enter a task title', 'error');
      return;
    }

    setIsSubmitting(true);
    try {
      const newTask = await createTask({ title, description, priority });
      setTasks(prev => [newTask, ...prev]);
      setTitle('');
      setDescription('');
      setPriority('medium');
      addToast('Task created successfully!', 'success');
    } catch (err) {
      addToast(err.message || 'Error creating task', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleToggleComplete = async (task) => {
    try {
      const updated = await updateTask(task._id, {
        completed: !task.completed
      });
      setTasks(prev => prev.map(t => t._id === task._id ? updated : t));
      addToast(`Task marked as ${updated.completed ? 'completed' : 'pending'}`, 'success');
    } catch (err) {
      addToast(err.message || 'Failed to update task status', 'error');
    }
  };

  const openEditModal = (task) => {
    setTaskToEdit(task);
    setEditTitle(task.title);
    setEditDescription(task.description || '');
    setEditPriority(task.priority || 'medium');
  };

  const handleUpdateTask = async (e) => {
    e.preventDefault();
    if (!editTitle.trim()) {
      addToast('Task title cannot be empty', 'error');
      return;
    }

    setIsUpdating(true);
    try {
      const updated = await updateTask(taskToEdit._id, {
        title: editTitle.trim(),
        description: editDescription,
        priority: editPriority
      });
      setTasks(prev => prev.map(t => t._id === taskToEdit._id ? updated : t));
      addToast('Task updated successfully!', 'success');
      setTaskToEdit(null);
    } catch (err) {
      addToast(err.message || 'Failed to update task', 'error');
    } finally {
      setIsUpdating(false);
    }
  };

  const confirmDeleteTask = async () => {
    if (!taskToDelete) return;
    try {
      await deleteTask(taskToDelete._id);
      setTasks(prev => prev.filter(t => t._id !== taskToDelete._id));
      addToast('Task deleted successfully', 'success');
      setTaskToDelete(null);
    } catch (err) {
      addToast(err.message || 'Failed to delete task', 'error');
    }
  };

  // Analytics Math
  const totalCount = tasks.length;
  const completedCount = tasks.filter(t => t.completed).length;
  const pendingCount = totalCount - completedCount;
  const highPriorityCount = tasks.filter(t => t.priority === 'high').length;

  return (
    <div>
      <Toast toasts={toasts} onClose={removeToast} />

      <div className="glass-card">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', marginBottom: '1rem' }}>
          <div>
            <h2 style={{ fontSize: '1.8rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <CheckSquare size={26} color="var(--accent-color)" /> Full-Stack Task Manager
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              Practicals 4, 5, 6 & 7: Express REST API + MongoDB Mongoose + CORS + JWT Auth
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <span className="badge" style={{ backgroundColor: 'rgba(99, 102, 241, 0.15)', color: 'var(--accent-color)' }}>
              Backend: http://localhost:5000/api/tasks
            </span>
            {isAuthenticated ? (
              <span className="badge" style={{ backgroundColor: 'rgba(16, 185, 129, 0.15)', color: '#10b981' }}>
                <ShieldCheck size={13} style={{ marginRight: '4px' }} /> JWT Signed In: {user?.name || 'User'}
              </span>
            ) : (
              <span className="badge" style={{ backgroundColor: 'rgba(245, 158, 11, 0.15)', color: '#f59e0b' }}>
                Guest Session (Public Tasks)
              </span>
            )}
          </div>
        </div>

        {/* Real-time Task Analytics Summary Bar */}
        <div className="grid-4" style={{ margin: '1.5rem 0 1rem 0' }}>
          <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '10px', border: 'var(--glass-border)', textAlign: 'center' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600 }}>TOTAL TASKS</span>
            <h3 style={{ fontSize: '1.8rem', color: 'var(--text-primary)', marginTop: '0.2rem' }}>{totalCount}</h3>
          </div>
          <div style={{ padding: '1rem', background: 'rgba(16, 185, 129, 0.08)', borderRadius: '10px', border: '1px solid rgba(16, 185, 129, 0.2)', textAlign: 'center' }}>
            <span style={{ fontSize: '0.8rem', color: '#10b981', fontWeight: 600 }}>COMPLETED</span>
            <h3 style={{ fontSize: '1.8rem', color: '#10b981', marginTop: '0.2rem' }}>{completedCount}</h3>
          </div>
          <div style={{ padding: '1rem', background: 'rgba(99, 102, 241, 0.08)', borderRadius: '10px', border: '1px solid rgba(99, 102, 241, 0.2)', textAlign: 'center' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--accent-color)', fontWeight: 600 }}>PENDING</span>
            <h3 style={{ fontSize: '1.8rem', color: 'var(--accent-color)', marginTop: '0.2rem' }}>{pendingCount}</h3>
          </div>
          <div style={{ padding: '1rem', background: 'rgba(239, 68, 68, 0.08)', borderRadius: '10px', border: '1px solid rgba(239, 68, 68, 0.2)', textAlign: 'center' }}>
            <span style={{ fontSize: '0.8rem', color: '#ef4444', fontWeight: 600 }}>HIGH PRIORITY</span>
            <h3 style={{ fontSize: '1.8rem', color: '#ef4444', marginTop: '0.2rem' }}>{highPriorityCount}</h3>
          </div>
        </div>

        {/* Task Creation Form */}
        <form onSubmit={handleCreateTask} style={{ marginTop: '1rem', background: 'rgba(0,0,0,0.15)', padding: '1.5rem', borderRadius: '12px', border: 'var(--glass-border)' }}>
          <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', color: 'var(--accent-color)' }}>
            + Create New Task
          </h3>

          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">Task Title *</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Implement Mongoose Schema Validation"
                required
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Priority Level</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="form-select"
              >
                <option value="low">Low Priority</option>
                <option value="medium">Medium Priority</option>
                <option value="high">High Priority</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Description (Optional)</label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Brief details about the task"
              className="form-input"
            />
          </div>

          <button type="submit" disabled={isSubmitting} className="btn btn-primary" style={{ marginTop: '0.5rem' }}>
            <Plus size={18} /> {isSubmitting ? 'Creating Task...' : 'Add Task to Database'}
          </button>
        </form>
      </div>

      {/* Task Filters & Search */}
      <div className="glass-card" style={{ padding: '1.2rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: '240px' }}>
            <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            <input
              type="text"
              placeholder="Search tasks by title..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="form-input"
              style={{ paddingLeft: '2.8rem' }}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Filter size={18} color="var(--text-secondary)" />
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="form-select"
              style={{ width: '160px' }}
            >
              <option value="">All Priorities</option>
              <option value="high">High Only</option>
              <option value="medium">Medium Only</option>
              <option value="low">Low Only</option>
            </select>
          </div>
        </div>
      </div>

      {/* Task List Rendering */}
      {loading ? (
        <Spinner message="Connecting to Express server & loading task documents..." />
      ) : error ? (
        <ErrorMessage message={error} onRetry={fetchTasksList} />
      ) : (
        <div>
          <h3 style={{ marginBottom: '1rem', color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
            Persisted Tasks ({tasks.length})
          </h3>

          {tasks.length === 0 ? (
            <div className="glass-card" style={{ textAlign: 'center', padding: '3rem 1.5rem' }}>
              <CheckCircle size={40} color="var(--text-secondary)" style={{ marginBottom: '0.8rem' }} />
              <p style={{ color: 'var(--text-secondary)' }}>No tasks found matching your filter criteria.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {tasks.map((task) => (
                <div
                  key={task._id}
                  className="glass-card"
                  style={{
                    marginBottom: 0,
                    padding: '1.2rem 1.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    borderLeft: `4px solid ${
                      task.priority === 'high' ? '#ef4444' : task.priority === 'medium' ? '#f59e0b' : '#10b981'
                    }`
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', flex: 1 }}>
                    <button
                      onClick={() => handleToggleComplete(task)}
                      style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        marginTop: '0.2rem',
                        color: task.completed ? '#10b981' : 'var(--text-secondary)'
                      }}
                      title="Toggle completed status"
                    >
                      {task.completed ? <CheckCircle size={22} /> : <Clock size={22} />}
                    </button>

                    <div>
                      <h4
                        style={{
                          fontSize: '1.1rem',
                          textDecoration: task.completed ? 'line-through' : 'none',
                          color: task.completed ? 'var(--text-secondary)' : 'var(--text-primary)'
                        }}
                      >
                        {task.title}
                      </h4>
                      {task.description && (
                        <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                          {task.description}
                        </p>
                      )}
                      <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', marginTop: '0.4rem' }}>
                        <span className={`badge badge-${task.priority}`}>
                          {task.priority.toUpperCase()} PRIORITY
                        </span>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                          Created: {new Date(task.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <button
                      onClick={() => openEditModal(task)}
                      className="btn btn-secondary btn-sm"
                      title="Edit task"
                    >
                      <Edit3 size={15} /> Edit
                    </button>

                    <button
                      onClick={() => setTaskToDelete(task)}
                      className="btn btn-secondary btn-sm"
                      style={{ color: '#ef4444', borderColor: 'rgba(239, 68, 68, 0.3)' }}
                      title="Delete task"
                    >
                      <Trash2 size={16} /> Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Edit Task Modal */}
      {taskToEdit && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0,0,0,0.65)',
            backdropFilter: 'blur(5px)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem'
          }}
        >
          <div className="glass-card" style={{ maxWidth: '500px', width: '100%', marginBottom: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.2rem' }}>
              <Edit3 size={24} color="var(--accent-color)" />
              <h3 style={{ fontSize: '1.3rem' }}>Edit Task Details</h3>
            </div>

            <form onSubmit={handleUpdateTask}>
              <div className="form-group">
                <label className="form-label">Task Title</label>
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  required
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Priority</label>
                <select
                  value={editPriority}
                  onChange={(e) => setEditPriority(e.target.value)}
                  className="form-select"
                >
                  <option value="low">Low Priority</option>
                  <option value="medium">Medium Priority</option>
                  <option value="high">High Priority</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Description</label>
                <input
                  type="text"
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  className="form-input"
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.8rem', marginTop: '1.5rem' }}>
                <button
                  type="button"
                  onClick={() => setTaskToEdit(null)}
                  className="btn btn-secondary btn-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isUpdating}
                  className="btn btn-primary btn-sm"
                >
                  {isUpdating ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {taskToDelete && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0,0,0,0.65)',
            backdropFilter: 'blur(5px)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem'
          }}
        >
          <div className="glass-card" style={{ maxWidth: '450px', width: '100%', marginBottom: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: '#ef4444', marginBottom: '0.8rem' }}>
              <AlertCircle size={24} />
              <h3 style={{ fontSize: '1.3rem' }}>Confirm Task Deletion</h3>
            </div>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.95rem' }}>
              Are you sure you want to delete <strong>"{taskToDelete.title}"</strong> from the MongoDB database?
            </p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.8rem' }}>
              <button onClick={() => setTaskToDelete(null)} className="btn btn-secondary btn-sm">
                Cancel
              </button>
              <button onClick={confirmDeleteTask} className="btn btn-danger btn-sm">
                Delete Task
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default TaskManager;
