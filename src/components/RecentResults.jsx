import React from 'react';

export default function RecentResults({ results = [] }) {
  return (
    <div style={{ background: '#ffffff', borderRadius: '14px', border: '1px solid #e2e4df', padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
        <h2 style={{ fontSize: '15px', fontWeight: '600', color: '#252820' }}>Recent Results</h2>
        <button className="btn-outline">View All</button>
      </div>

      {results.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px 20px', color: '#9a9e96' }}>
          <div style={{ fontSize: '40px', marginBottom: '10px' }}>🌿</div>
          <p style={{ fontSize: '13px' }}>No results yet. Upload a leaf image to get started.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          {results.map((result) => (
            <div key={result.id} style={{
              borderRadius: '10px', overflow: 'hidden',
              border: '1px solid #e2e4df', cursor: 'pointer',
            }}>
              <div style={{
                height: '110px', background: '#f0f1ee',
                backgroundImage: result.imageUrl ? `url(${result.imageUrl})` : 'none',
                backgroundSize: 'cover', backgroundPosition: 'center',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '40px',
              }}>
                {!result.imageUrl && '🌿'}
              </div>
              <div style={{ padding: '10px 12px' }}>
                <p style={{ fontSize: '13px', fontWeight: '500', color: '#252820', marginBottom: '4px' }}>{result.title}</p>
                <span style={{
                  fontSize: '11px', fontWeight: '500', color: result.statusColor,
                  background: result.statusColor + '18', padding: '2px 8px', borderRadius: '20px',
                }}>
                  {result.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}