import React from 'react';

export default function RecentlyUploaded({ uploadData }) {
  if (!uploadData) return (
    <div style={{ background: '#ffffff', borderRadius: '14px', border: '1px solid #e2e4df', padding: '20px' }}>
      <h2 style={{ fontSize: '15px', fontWeight: '600', color: '#252820', marginBottom: '14px' }}>Recently Uploaded</h2>
      <div style={{
        height: '180px', borderRadius: '10px', background: '#f8f9f7',
        border: '2px dashed #e2e4df',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        marginBottom: '16px',
      }}>
        <span style={{ fontSize: '40px' }}>🌱</span>
        <p style={{ color: '#9a9e96', fontSize: '12px', marginTop: '8px' }}>No image uploaded yet</p>
      </div>
      <p style={{ fontSize: '13px', color: '#9a9e96', textAlign: 'center' }}>
        Upload a leaf image to see analysis results here.
      </p>
    </div>
  );

  const statusColors = { HEALTHY: '#2e9e64', WARNING: '#f59e0b', CRITICAL: '#e53935' };
  const color = statusColors[uploadData.status] || '#2e9e64';

  return (
    <div style={{ background: '#ffffff', borderRadius: '14px', border: '1px solid #e2e4df', padding: '20px' }}>
      <h2 style={{ fontSize: '15px', fontWeight: '600', color: '#252820', marginBottom: '14px' }}>Recently Uploaded</h2>

      <div style={{
        position: 'relative', borderRadius: '10px', overflow: 'hidden',
        height: '180px', background: '#1a2e1e',
        backgroundImage: uploadData.imageUrl ? `url(${uploadData.imageUrl})` : 'none',
        backgroundSize: 'cover', backgroundPosition: 'center',
        marginBottom: '16px',
      }}>
        <div style={{
          position: 'absolute', bottom: '10px', right: '10px',
          background: `${color}dd`, color: 'white',
          fontSize: '11px', fontWeight: '700',
          padding: '4px 10px', borderRadius: '20px',
        }}>
          {uploadData.status} {uploadData.statusPercent}%
        </div>
      </div>

      <p style={{ fontWeight: '600', fontSize: '15px', color: '#252820', marginBottom: '12px' }}>
        {uploadData.plant}
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {[
          { label: 'Disease Type', value: uploadData.diseaseType, color: '#252820' },
          { label: 'Confidence', value: `${uploadData.confidence}%`, color: '#2e9e64' },
          { label: 'Recommendation', value: uploadData.recommendation, color: '#1e7d4b' },
        ].map((row, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
            <span style={{ color: '#9a9e96' }}>{row.label}</span>
            <span style={{ color: row.color, fontWeight: '500' }}>{row.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}