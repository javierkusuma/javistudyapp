import React, { useState, useEffect } from 'react';
import { Plus, Trash2, CheckCircle, Circle, Calendar, BookOpen, Clock } from 'lucide-react';

const SUBJECTS = [
  { id: 'math', name: 'Matematika', color: '#f72585' },
  { id: 'science', name: 'Sains', color: '#4cc9f0' },
  { id: 'english', name: 'B. Inggris', color: '#fca311' },
  { id: 'history', name: 'Sejarah', color: '#7209b7' },
  { id: 'other', name: 'Lainnya', color: '#ced4da' },
];

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('school-tasks');
    return saved ? JSON.parse(saved) : [];
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', subject: 'math', date: '' });
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    localStorage.setItem('school-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (e) => {
    e.preventDefault();
    if (!newTask.title) return;
    setTasks([...tasks, { ...newTask, id: Date.now(), completed: false }]);
    setNewTask({ title: '', subject: 'math', date: '' });
    setIsModalOpen(false);
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const filteredTasks = tasks.filter(t => {
    if (filter === 'pending') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  const getSubjectColor = (id) => SUBJECTS.find(s => s.id === id)?.color || '#fff';

  return (
    <div className="app-container">
      <header style={{ marginBottom: '20px' }}>
        <h1 style={{ fontSize: '2rem', background: 'linear-gradient(to right, #e0aaff, #9d4edd)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          School Tasks
        </h1>
        <p style={{ color: '#9d4edd', opacity: 0.8 }}>Kelola tugas sekolahmu dengan mudah.</p>

        <div style={{ display: 'flex', gap: '8px', marginTop: '16px', overflowX: 'auto', paddingBottom: '8px' }}>
          {['all', 'pending', 'completed'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                background: filter === f ? 'var(--primary)' : 'rgba(255,255,255,0.1)',
                color: filter === f ? 'white' : '#aaa',
                border: 'none',
                padding: '8px 16px',
                borderRadius: '20px',
                cursor: 'pointer',
                fontWeight: '600',
                textTransform: 'capitalize'
              }}
            >
              {f}
            </button>
          ))}
        </div>
      </header>

      {/* Task List */}
      <div className="task-list">
        {filteredTasks.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', opacity: 0.5 }}>
            <BookOpen size={48} color="#9d4edd" style={{ marginBottom: '16px' }} />
            <p>Belum ada tugas. Santai dulu!</p>
          </div>
        ) : (
          filteredTasks.map((task, index) => (
            <div
              key={task.id}
              className={`todo-item ${task.completed ? 'completed' : ''} animate-enter`}
              style={{ animationDelay: `${index * 0.05}s`, borderLeftColor: getSubjectColor(task.subject) }}
            >
              <div onClick={() => toggleTask(task.id)} style={{ marginRight: '12px', cursor: 'pointer' }}>
                {task.completed ? <CheckCircle size={24} color="var(--success)" /> : <Circle size={24} color="#5a189a" />}
              </div>

              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: '600', fontSize: '1.1rem', marginBottom: '4px' }}>{task.title}</div>
                <div style={{ display: 'flex', gap: '12px', fontSize: '0.85rem', opacity: 0.7 }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <BookOpen size={14} />
                    {SUBJECTS.find(s => s.id === task.subject)?.name}
                  </span>
                  {task.date && (
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Calendar size={14} />
                      {new Date(task.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}
                    </span>
                  )}
                </div>
              </div>

              <button
                onClick={() => deleteTask(task.id)}
                style={{ background: 'transparent', border: 'none', color: 'var(--danger)', opacity: 0.5, cursor: 'pointer', padding: '8px' }}
              >
                <Trash2 size={20} />
              </button>
            </div>
          ))
        )}
      </div>

      {/* Floating Action Button */}
      <button className="fab" onClick={() => setIsModalOpen(true)}>
        <Plus size={32} />
      </button>

      {/* Add Task Modal */}
      {isModalOpen && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(5px)',
          display: 'flex', alignItems: 'end', justifyContent: 'center', zIndex: 1000
        }} onClick={(e) => e.target === e.currentTarget && setIsModalOpen(false)}>
          <div className="card" style={{
            width: '100%', maxWidth: '600px', margin: 0,
            borderRadius: '24px 24px 0 0', padding: '32px 24px',
            animation: 'slideUp 0.3s cubic-bezier(0.2, 0.8, 0.2, 1)'
          }}>
            <h2 style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ background: 'var(--primary)', borderRadius: '8px', padding: '8px' }}><Plus size={20} /></span>
              Tambah Tugas
            </h2>

            <form onSubmit={addTask}>
              <input
                type="text"
                placeholder="Judul Tugas (misal: PR Matematika)"
                value={newTask.title}
                onChange={e => setNewTask({ ...newTask, title: e.target.value })}
                autoFocus
              />

              <div style={{ display: 'flex', gap: '12px' }}>
                <select
                  value={newTask.subject}
                  onChange={e => setNewTask({ ...newTask, subject: e.target.value })}
                  style={{ flex: 1 }}
                >
                  {SUBJECTS.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>

                <input
                  type="date"
                  style={{ flex: 1 }}
                  value={newTask.date}
                  onChange={e => setNewTask({ ...newTask, date: e.target.value })}
                />
              </div>

              <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '16px' }}>
                Simpan Tugas
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
