import React, { useState } from 'react';
import './App.css';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';

function App() {
  const [activePage, setActivePage] = useState('dashboard');

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard': return <Dashboard />;
      case 'analysis': return <PlaceholderPage title="Analysis" />;
      case 'report': return <PlaceholderPage title="Report" />;
      case 'settings': return <PlaceholderPage title="Settings" />;
      case 'recent': return <PlaceholderPage title="Recent History" />;
      case 'history': return <PlaceholderPage title="Analysis History" />;
      case 'options': return <PlaceholderPage title="Options" />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="app-layout">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <div style={{ marginLeft: '220px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Navbar activePage={activePage} setActivePage={setActivePage} />
        <main style={{ marginTop: '56px', minHeight: 'calc(100vh - 56px)', background: '#f0faf4' }}>
          {renderPage()}
        </main>

        {/* Footer */}
        <footer style={{
          marginLeft: 0, padding: '12px 24px',
          borderTop: '1px solid #e2e4df', background: '#ffffff',
          display: 'flex', justifyContent: 'space-between',
          alignItems: 'center', fontSize: '12px', color: '#9a9e96',
        }}>
          <span>© 2023 LeafGuard AI | Version 1.2.0 | <a href="#" style={{ color: '#4caf7d', textDecoration: 'none' }}>Support</a> | <a href="#" style={{ color: '#4caf7d', textDecoration: 'none' }}>Privacy Policy</a></span>
          <div style={{ display: 'flex', gap: '12px' }}>
            {['Twitter', 'LinkedIn'].map(s => (
              <a key={s} href="#" style={{ color: '#9a9e96', textDecoration: 'none', fontSize: '12px' }}>{s[0]}</a>
            ))}
          </div>
        </footer>
      </div>
    </div>
  );
}

function PlaceholderPage({ title }) {
  return (
    <div style={{ padding: '40px 24px', textAlign: 'center' }}>
      <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: '28px', color: '#155c36', marginBottom: '12px' }}>{title}</h1>
      <p style={{ color: '#9a9e96', fontSize: '14px' }}>This page is under construction. Backend integration coming soon.</p>
    </div>
  );
}

export default App;