import React from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export default function AnalysisAccuracy({ data = [] }) {
  if (data.length === 0) return (
    <div style={{ background: '#ffffff', borderRadius: '14px', border: '1px solid #e2e4df', padding: '20px' }}>
      <h2 style={{ fontSize: '15px', fontWeight: '600', color: '#252820', marginBottom: '6px' }}>Analysis Accuracy</h2>
      <p style={{ fontSize: '12px', color: '#9a9e96', marginBottom: '16px' }}>Model performance over time</p>
      <div style={{
        height: '140px', background: '#f8f9f7', borderRadius: '10px',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexDirection: 'column', gap: '8px',
      }}>
        <span style={{ fontSize: '28px' }}>📈</span>
        <p style={{ fontSize: '12px', color: '#9a9e96' }}>No data yet</p>
      </div>
    </div>
  );

  return (
    <div style={{ background: '#ffffff', borderRadius: '14px', border: '1px solid #e2e4df', padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
        <h2 style={{ fontSize: '15px', fontWeight: '600', color: '#252820' }}>Analysis Accuracy</h2>
        <span style={{ fontSize: '22px', fontWeight: '700', color: '#2e9e64' }}>
          {data[data.length - 1]?.accuracy}%
        </span>
      </div>
      <p style={{ fontSize: '12px', color: '#9a9e96', marginBottom: '16px' }}>Model performance over time</p>
      <ResponsiveContainer width="100%" height={140}>
        <LineChart data={data} margin={{ top: 4, right: 4, left: -30, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f1ee" vertical={false} />
          <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9a9e96' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: '#9a9e96' }} domain={[60, 100]} axisLine={false} tickLine={false} />
          <Tooltip />
          <Line type="monotone" dataKey="accuracy" stroke="#2e9e64" strokeWidth={2.5}
            dot={{ fill: '#2e9e64', strokeWidth: 0, r: 4 }}
            activeDot={{ r: 6, fill: '#1e7d4b' }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}