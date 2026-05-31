import React, { useState } from 'react';
import NewAnalysis from './NewAnalysis';
import RecentResults from './RecentResults';
import AnalysisAccuracy from './AnalysisAccuracy';
import RecentlyUploaded from './RecentlyUploaded';
import FloraChat from './FloraChat';

export default function Dashboard() {
  const [uploadData, setUploadData] = useState(null);

  const handleUpload = (files) => {
    console.log('Files to upload:', files);
    // TODO: Call your backend API here
  };

  const handleFloraChatMessage = (msg) => {
    console.log('User asked Flora:', msg);
    // TODO: Send to backend
  };

  return (
    <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr 1.1fr', gap: '20px' }}>
        <NewAnalysis onUpload={handleUpload} />
        <RecentResults />
        <AnalysisAccuracy />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: '20px' }}>
        <RecentlyUploaded uploadData={uploadData} />
        <div style={{
          background: '#ffffff', borderRadius: '14px',
          border: '1px solid #e2e4df', padding: '20px',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          minHeight: '280px', gap: '20px', position: 'relative', overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute', inset: 0,
            display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
            gridTemplateRows: 'repeat(2, 1fr)', gap: '4px', opacity: 0.15,
          }}>
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} style={{ background: '#b8e5cc', borderRadius: '6px' }} />
            ))}
          </div>
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center', position: 'relative' }}>
            {[
              { emoji: '📊', label: 'Report' },
              { emoji: '🔬', label: 'Scan' },
              { emoji: '📈', label: 'Stats' },
            ].map(({ emoji, label }) => (
              <div key={label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', opacity: 0.6 }}>
                <div style={{
                  width: '56px', height: '56px', borderRadius: '14px',
                  background: '#f0faf4', border: '1px solid #b8e5cc',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px',
                }}>{emoji}</div>
                <span style={{ fontSize: '11px', color: '#9a9e96' }}>{label}</span>
              </div>
            ))}
          </div>
          <button className="btn-primary" style={{ position: 'relative', padding: '12px 32px', fontSize: '14px', letterSpacing: '0.04em' }}>
            ▶ START ANALYSIS
          </button>
        </div>
      </div>
      <FloraChat onSendMessage={handleFloraChatMessage} />
    </div>
  );
}