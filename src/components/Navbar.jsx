import React, { useState } from 'react';

const tabs = [
  { id: 'dashboard', label: 'Dashboard', icon: '🏠' },
  { id: 'analysis', label: 'Analysis', icon: '🔬' },
  { id: 'report', label: 'Report', icon: '📄' },
  { id: 'settings', label: 'Settings', icon: '⚙️' },
];

export default function Navbar({ activePage, setActivePage }) {
  const [searchFocused, setSearchFocused] = useState(false);
  
  // New state variables for the dropdown menus
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  // Toggle handlers that also close the other menu
  const toggleNotifications = () => {
    setShowNotifications(!showNotifications);
    setShowProfileMenu(false);
  };

  const toggleProfileMenu = () => {
    setShowProfileMenu(!showProfileMenu);
    setShowNotifications(false);
  };

  return (
    <header style={{
      position: 'fixed', top: 0, left: '220px', right: 0,
      height: '56px', background: '#ffffff',
      borderBottom: '1px solid #e2e4df',
      display: 'flex', alignItems: 'center',
      padding: '0 24px', gap: '4px', zIndex: 99,
    }}>
      <nav style={{ display: 'flex', alignItems: 'center', gap: '2px', flex: 1 }}>
        {tabs.map(({ id, label, icon }) => {
          const isActive = activePage === id;
          return (
            <button key={id} onClick={() => setActivePage(id)} style={{
              display: 'flex', alignItems: 'center', gap: '7px',
              padding: '7px 14px', border: 'none',
              borderBottom: isActive ? '2px solid #2e9e64' : '2px solid transparent',
              background: isActive ? '#f0faf4' : 'transparent',
              color: isActive ? '#1e7d4b' : '#5c6057',
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '13.5px', fontWeight: isActive ? '600' : '400',
              cursor: 'pointer', transition: 'all 0.15s',
              borderRadius: isActive ? '8px 8px 0 0' : '8px',
            }}>
              {icon} {label}
            </button>
          );
        })}
      </nav>

      <div style={{
        display: 'flex', alignItems: 'center', gap: '8px',
        background: searchFocused ? '#ffffff' : '#f0f1ee',
        border: searchFocused ? '1.5px solid #4caf7d' : '1.5px solid transparent',
        borderRadius: '8px', padding: '6px 12px',
        transition: 'all 0.2s', width: '200px',
      }}>
        <span style={{ fontSize: '13px', color: '#9a9e96' }}>🔍</span>
        <input
          placeholder="Search"
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
          style={{
            border: 'none', background: 'transparent',
            fontFamily: "'DM Sans', sans-serif", fontSize: '13px',
            color: '#3d4138', outline: 'none', width: '100%',
          }}
        />
      </div>

      {/* Notifications Container */}
      <div style={{ position: 'relative', marginLeft: '8px' }}>
        <div 
          onClick={toggleNotifications}
          style={{ cursor: 'pointer', fontSize: '18px', position: 'relative' }}
        >
          🔔
          <span style={{
            position: 'absolute', top: '-3px', right: '-3px',
            width: '8px', height: '8px', background: '#e53935',
            borderRadius: '50%', border: '1.5px solid white', display: 'block',
          }} />
        </div>

        {/* Notifications Dropdown */}
        {showNotifications && (
          <div style={{
            position: 'absolute', top: '35px', right: '-10px',
            width: '250px', background: '#ffffff',
            border: '1px solid #e2e4df', borderRadius: '8px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            padding: '12px', fontFamily: "'DM Sans', sans-serif",
            display: 'flex', flexDirection: 'column', gap: '8px',
            zIndex: 100
          }}>
            <strong style={{ fontSize: '14px', color: '#3d4138', borderBottom: '1px solid #e2e4df', paddingBottom: '6px' }}>
              Notifications
            </strong>
            <div style={{ fontSize: '13px', color: '#5c6057', padding: '4px 0' }}>
              🌱 Analysis complete for "Oak Leaf 1"
            </div>
            <div style={{ fontSize: '13px', color: '#5c6057', padding: '4px 0' }}>
              ⚠️ Update your profile settings
            </div>
          </div>
        )}
      </div>

      {/* Profile Container */}
      <div style={{ position: 'relative', marginLeft: '12px' }}>
        <div 
          onClick={toggleProfileMenu}
          style={{
            cursor: 'pointer', padding: '4px 8px',
            borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '6px',
            background: showProfileMenu ? '#f0f1ee' : 'transparent',
            transition: 'background 0.2s'
          }}
        >
          <div style={{
            width: '32px', height: '32px', borderRadius: '50%',
            background: '#e2e4df',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '16px',
          }}>👤</div>
        </div>

        {/* Profile Dropdown */}
        {showProfileMenu && (
          <div style={{
            position: 'absolute', top: '45px', right: '0',
            width: '180px', background: '#ffffff',
            border: '1px solid #e2e4df', borderRadius: '8px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            padding: '8px 0', fontFamily: "'DM Sans', sans-serif",
            display: 'flex', flexDirection: 'column',
            zIndex: 100
          }}>
            <div style={{ padding: '8px 16px', fontSize: '13px', color: '#5c6057', cursor: 'pointer' }}>
              My Profile
            </div>
            <div style={{ padding: '8px 16px', fontSize: '13px', color: '#5c6057', cursor: 'pointer' }}>
              Account Settings
            </div>
            <div style={{ borderTop: '1px solid #e2e4df', margin: '4px 0' }}></div>
            <div style={{ padding: '8px 16px', fontSize: '13px', color: '#e53935', cursor: 'pointer' }}>
              Log Out
            </div>
          </div>
        )}
      </div>
    </header>
  );
}