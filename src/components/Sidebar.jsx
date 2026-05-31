import React, { useState } from 'react';

const sectionLabel = {
  fontSize: '11px', fontWeight: '600', letterSpacing: '0.08em',
  color: '#9a9e96', textTransform: 'uppercase', padding: '12px 20px 6px',
};

const navItem = (active) => ({
  display: 'flex', alignItems: 'center', gap: '10px',
  padding: '9px 20px', fontSize: '13.5px',
  fontWeight: active ? '600' : '400',
  color: active ? '#1e7d4b' : '#3d4138',
  background: active ? '#f0faf4' : 'transparent',
  borderRadius: '8px', margin: '1px 10px',
  cursor: 'pointer', transition: 'all 0.15s', userSelect: 'none',
});

export default function Sidebar({ activePage, setActivePage }) {
  const [historyOpen, setHistoryOpen] = useState(true);
  const [activeProject, setActiveProject] = useState(null);
  const [projects, setProjects] = useState([]);
  const [showInput, setShowInput] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');

  const addProject = () => {
    const name = newProjectName.trim();
    if (!name) return;
    setProjects(prev => [...prev, { id: Date.now(), name }]);
    setNewProjectName('');
    setShowInput(false);
  };

  const deleteProject = (id, e) => {
    e.stopPropagation();
    setProjects(prev => prev.filter(p => p.id !== id));
    if (activeProject === id) setActiveProject(null);
  };

  return (
    <aside style={{
      width: '220px', minHeight: '100vh', background: '#ffffff',
      borderRight: '1px solid #e2e4df', display: 'flex',
      flexDirection: 'column', position: 'fixed',
      left: 0, top: 0, bottom: 0, zIndex: 100,
    }}>

      {/* Logo */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: '10px',
        padding: '16px 20px', borderBottom: '1px solid #f0f1ee', marginBottom: '8px'
      }}>
        <div style={{
          width: 32, height: 32,
          background: 'linear-gradient(135deg, #2e9e64, #1e7d4b)',
          borderRadius: '8px', display: 'flex',
          alignItems: 'center', justifyContent: 'center', fontSize: '16px'
        }}>🌿</div>
        <span style={{ fontFamily: "'DM Serif Display', serif", fontSize: '17px', color: '#155c36' }}>
          LeafGuard AI
        </span>
      </div>

      {/* Projects header */}
      <div style={{
        ...sectionLabel, display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', paddingRight: '14px'
      }}>
        <span>Projects</span>
        <button
          onClick={() => setShowInput(v => !v)}
          title="Add project"
          style={{
            background: '#f0faf4', border: '1px solid #b8e5cc',
            borderRadius: '6px', width: '20px', height: '20px',
            cursor: 'pointer', fontSize: '14px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#1e7d4b', fontWeight: '700',
          }}>+</button>
      </div>

      {/* Add project input box */}
      {showInput && (
        <div style={{ padding: '6px 14px', display: 'flex', gap: '6px' }}>
          <input
            autoFocus
            value={newProjectName}
            onChange={e => setNewProjectName(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addProject()}
            placeholder="Project name..."
            style={{
              flex: 1, border: '1px solid #b8e5cc', borderRadius: '6px',
              padding: '5px 8px', fontSize: '12px',
              fontFamily: "'DM Sans', sans-serif", outline: 'none',
              background: '#f8fbf9', color: '#252820',
            }}
          />
          <button onClick={addProject} style={{
            background: '#2e9e64', border: 'none', borderRadius: '6px',
            color: 'white', fontSize: '12px', padding: '5px 8px', cursor: 'pointer',
          }}>Add</button>
        </div>
      )}

      {/* Empty state */}
      {projects.length === 0 && !showInput && (
        <p style={{ fontSize: '12px', color: '#b4b2a9', padding: '6px 20px' }}>
          No projects yet. Click + to add.
        </p>
      )}

      {/* Project list */}
      {projects.map(proj => (
        <div
          key={proj.id}
          style={{ ...navItem(activeProject === proj.id), justifyContent: 'space-between' }}
          onClick={() => setActiveProject(proj.id)}
        >
          <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            📁 {proj.name}
          </span>
          <button
            onClick={(e) => deleteProject(proj.id, e)}
            title="Delete project"
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              color: '#9a9e96', fontSize: '14px', lineHeight: 1,
              padding: '0 2px', borderRadius: '4px',
            }}>✕</button>
        </div>
      ))}

      {/* Analysis History */}
      <div style={{
        ...sectionLabel, display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', paddingRight: '14px',
        cursor: 'pointer', marginTop: '8px'
      }}
        onClick={() => setHistoryOpen(o => !o)}>
        <span>Analysis History</span>
        <span>{historyOpen ? '▲' : '▼'}</span>
      </div>

      {historyOpen && (
        <>
          <div style={navItem(activePage === 'recent')} onClick={() => setActivePage('recent')}>
            🕐 <span>Recent History</span>
          </div>
          <div style={navItem(activePage === 'history')} onClick={() => setActivePage('history')}>
            📊 <span>Analysis History</span>
          </div>
        </>
      )}

      {/* Options */}
      <div style={{ marginTop: 'auto', padding: '12px 10px', borderTop: '1px solid #f0f1ee' }}>
        <div style={navItem(activePage === 'options')} onClick={() => setActivePage('options')}>
          ⚙️ <span>Options</span>
        </div>
      </div>

    </aside>
  );
}