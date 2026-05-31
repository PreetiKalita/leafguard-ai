import React, { useState, useRef } from 'react';

export default function NewAnalysis({ onUpload }) {
  const [dragging, setDragging] = useState(false);
  const fileInputRef = useRef();

  const handleDragOver = (e) => { e.preventDefault(); setDragging(true); };
  const handleDragLeave = () => setDragging(false);
  const handleDrop = (e) => {
    e.preventDefault(); setDragging(false);
    if (e.dataTransfer.files.length > 0 && onUpload) onUpload(e.dataTransfer.files);
  };
  const handleFileChange = (e) => {
    if (e.target.files.length > 0 && onUpload) onUpload(e.target.files);
  };

  return (
    <div style={{ background: '#ffffff', borderRadius: '14px', border: '1px solid #e2e4df', padding: '20px' }}>
      <h2 style={{ fontSize: '15px', fontWeight: '600', color: '#252820', marginBottom: '14px' }}>New Analysis</h2>
      <div
        onDragOver={handleDragOver} onDragLeave={handleDragLeave} onDrop={handleDrop}
        onClick={() => fileInputRef.current.click()}
        style={{
          border: `2px dashed ${dragging ? '#2e9e64' : '#b8e5cc'}`,
          borderRadius: '12px', background: dragging ? '#f0faf4' : '#f8fbf9',
          padding: '32px 20px', display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          gap: '10px', transition: 'all 0.2s', cursor: 'pointer', minHeight: '160px',
        }}>
        <div style={{ fontSize: '32px' }}>⬆️</div>
        <div style={{ textAlign: 'center' }}>
          <p style={{ fontWeight: '500', fontSize: '14px', color: '#252820' }}>Drag &amp; Drop</p>
          <p style={{ fontSize: '12px', color: '#9a9e96', marginTop: '2px' }}>or</p>
        </div>
        <button className="btn-primary"
          onClick={(e) => { e.stopPropagation(); fileInputRef.current.click(); }}>
          📷 Upload Leaf Images
        </button>
        <input ref={fileInputRef} type="file" accept="image/*" multiple
          style={{ display: 'none' }} onChange={handleFileChange} />
      </div>
      <p style={{ fontSize: '11.5px', color: '#9a9e96', textAlign: 'center', marginTop: '10px' }}>
        Supports JPG, PNG, WEBP up to 20MB
      </p>
    </div>
  );
}