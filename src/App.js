import React from 'react';

export default function ExactDashboard() {
  // Navigation sidebar configuration
  const navItems = [
    { name: 'Dashboard', active: true, iconPath: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
    { name: 'Job Management', active: false, iconPath: 'M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
    { name: 'Companies', active: false, iconPath: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4' },
    { name: 'User Directory', active: false, iconPath: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z' },
    { name: 'Applications', active: false, iconPath: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' }
  ];

  // Colors and values taken directly from the screenshot boxes
  const metrics = [
    { label: 'Number of Students', count: '07', hexColor: '#C6DBFF' },
    { label: 'Number of Companies', count: '20', hexColor: '#A7FFB5' },
    { label: 'Number of Active Jobs', count: '93', hexColor: '#FCAEFF' },
    { label: 'Number of Applications', count: '18', hexColor: '#FFF6C2' }
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#FAFAFA', fontFamily: 'Inter, system-ui, sans-serif' }}>
      
      {/* 1. LEFT SIDEBAR */}
      <aside style={{ width: '260px', backgroundColor: '#FF5500', padding: '24px 16px', display: 'flex', flexDirection: 'column', boxSizing: 'border-box', flexShrink: 0 }}>
        
        {/* Brand Logo Wrapper */}
        <div style={{ backgroundColor: '#FFFFFF', borderRadius: '12px', padding: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', marginBottom: '32px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {/* Blue Shield Icon */}
            <svg style={{ width: '28px', height: '28px', fill: 'rgba(30,115,190,0.1)', stroke: '#1E73BE' }} viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
            <span style={{ fontSize: '20px', fontWeight: 900, color: '#FF5500', letterSpacing: '-0.5px' }}>JobForge</span>
          </div>
          <span style={{ fontSize: '10px', fontWeight: 700, border: '1px solid #FF5500', color: '#FF5500', padding: '2px 6px', borderRadius: '4px', backgroundColor: '#FFF0E6' }}>
            ADMIN
          </span>
        </div>

        {/* Sidebar Navigation items */}
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {navItems.map((item, i) => (
            <a
              key={i}
              href="#"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 16px',
                borderRadius: '12px',
                fontWeight: 600,
                fontSize: '14px',
                textDecoration: 'none',
                transition: 'all 0.2s',
                backgroundColor: item.active ? '#FFFFFF' : 'transparent',
                color: item.active ? '#FF5500' : '#FFFFFF',
                boxShadow: item.active ? '0 1px 3px rgba(0,0,0,0.05)' : 'none'
              }}
            >
              <svg style={{ width: '20px', height: '20px', flexShrink: 0, stroke: 'currentColor' }} fill="none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d={item.iconPath} />
              </svg>
              <span>{item.name}</span>
            </a>
          ))}
        </nav>
      </aside>

      {/* 2. MAIN CONTENT RIGHT COMPONENT */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        
        {/* TOP INTERACTION NAVBAR */}
        <header style={{ height: '80px', backgroundColor: '#FFFFFF', borderBottom: '1px solid #F0F0F0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 32px', boxSizing: 'border-box', flexShrink: 0 }}>
          
          {/* Admin Console Pill */}
          <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #FF5500', backgroundColor: '#FFF5F0', borderRadius: '9999px', padding: '6px 16px', color: '#FF5500', fontWeight: 700, fontSize: '12px', gap: '8px', letterSpacing: '0.5px' }}>
            <svg style={{ width: '16px', height: '16px', stroke: 'currentColor' }} fill="none" viewBox="0 0 24 24" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            ADMIN CONSOLE
          </div>

          {/* Central Search Element */}
          <div style={{ position: 'relative', width: '384px' }}>
            <svg style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', width: '16px', height: '16px', color: '#9CA3AF' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search for something"
              style={{ width: '100%', backgroundColor: '#F5F5F5', border: 'none', padding: '10px 16px 10px 44px', borderRadius: '9999px', fontSize: '14px', color: '#374151', outline: 'none', boxSizing: 'border-box' }}
            />
          </div>

          {/* Header Action Items & Identity */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {['M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707', 'M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z', 'M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.07 6.07 0 00-1-3.5M9 17v1a3 3 0 006 0v-1m-6 0H4s1-1 1-4.5V11a6.05 6.05 0 011-3.5M10.5 4.5A2.5 2.5 0 0113 2h0a2.5 2.5 0 012.5 2.5V5h-5v-.5z'].map((path, idx) => (
              <button key={idx} style={{ padding: '8px', backgroundColor: '#F5F5F5', border: 'none', borderRadius: '8px', color: '#4B5563', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg style={{ width: '20px', height: '20px' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d={path} />
                </svg>
              </button>
            ))}
            
            {/* System Administrator Account Profile block */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', paddingLeft: '12px', borderLeft: '1px solid #E5E7EB' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', bgGradient: 'to right', backgroundColor: '#FF4D4D', backgroundImage: 'linear-gradient(to top right, #FF3B30, #FF9500)', flexShrink: 0 }} />
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '12px', fontWeight: 700, color: '#111827', lineHeight: 1 }}>System Administrator</span>
                <span style={{ fontSize: '11px', color: '#9CA3AF', marginTop: '4px' }}>admin@jobportal.com</span>
              </div>
            </div>
          </div>
        </header>

        {/* 3. CONTENT BODY LAYOUT */}
        <main style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '24px', boxSizing: 'border-box', overflowY: 'auto' }}>
          
          {/* Welcome Dashboard Notification Banner */}
          <div style={{ backgroundColor: '#FFFFFF', borderRadius: '16px', border: '1px solid #F0F0F0', padding: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 1px 3px rgba(0,0,0,0.02)' }}>
            <div style={{ maxWidth: '640px' }}>
              <h1 style={{ fontSize: '24px', fontWeight: 800, color: '#111827', margin: 0, letterSpacing: '-0.5px' }}>
                Welcome back, Administrator
              </h1>
              <p style={{ color: '#6B7280', fontSize: '14px', marginTop: '12px', margin: 0, lineHeight: '1.6' }}>
                Here is your portal status snapshot. You have full access to manage job postings, 
                company directories, applicant records, and user status.
              </p>
            </div>
            {/* Soft Transparent Shield Graphic */}
            <div style={{ paddingRight: '16px' }}>
              <svg style={{ width: '56px', height: '64px', color: '#FF5500' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
          </div>

          {/* Metrics Panel Flexbox Grid Layout */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px' }}>
            {metrics.map((card, index) => (
              <div 
                key={index} 
                style={{ 
                  backgroundColor: card.hexColor, 
                  padding: '24px', 
                  borderRadius: '12px', 
                  display: 'flex', 
                  flexDirection: 'column', 
                  justifyContent: 'space-between', 
                  boxShadow: '0 1px 2px rgba(0,0,0,0.02)',
                  minHeight: '145px',
                  boxSizing: 'border-box'
                }}
              >
                <span style={{ fontSize: '13px', fontWeight: 700, color: '#1F2937', letterSpacing: '-0.1px' }}>
                  {card.label}
                </span>
                <span style={{ fontSize: '56px', fontWeight: 900, color: '#000000', letterSpacing: '-2px', lineHeight: 1, marginTop: '16px' }}>
                  {card.count}
                </span>
              </div>
            ))}
          </div>

        </main>
      </div>
    </div>
  );
}