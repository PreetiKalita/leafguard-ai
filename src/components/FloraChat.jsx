import React, { useState, useRef, useEffect } from 'react';

export default function FloraChat({ onSendMessage }) {
  const [open, setOpen] = useState(true);
  const [minimized, setMinimized] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);
  const bottomRef = useRef();

  useEffect(() => {
    if (open && !minimized) bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open, minimized]);

  const sendMsg = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    setMessages(prev => [...prev, { id: Date.now(), from: 'user', text: trimmed }]);
    setInput('');
    if (onSendMessage) onSendMessage(trimmed);
  };

  if (!open) return (
    <button onClick={() => setOpen(true)} style={{
      position: 'fixed', bottom: '24px', right: '24px',
      width: '50px', height: '50px', borderRadius: '50%',
      background: 'linear-gradient(135deg, #2e9e64, #1e7d4b)',
      border: 'none', cursor: 'pointer', fontSize: '22px',
      boxShadow: '0 4px 16px rgba(30,125,75,0.4)', zIndex: 1000,
    }}>💬</button>
  );

  return (
    <div style={{
      position: 'fixed', bottom: '24px', right: '24px',
      width: '300px', borderRadius: '16px',
      background: '#ffffff', border: '1px solid #e2e4df',
      boxShadow: '0 8px 28px rgba(0,0,0,0.15)',
      overflow: 'hidden', zIndex: 1000,
    }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #2e9e64, #1e7d4b)',
        padding: '12px 16px', display: 'flex', alignItems: 'center', gap: '10px',
      }}>
        <div style={{
          width: '32px', height: '32px', borderRadius: '50%',
          background: 'rgba(255,255,255,0.2)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px',
        }}>🌿</div>
        <div style={{ flex: 1 }}>
          <p style={{ color: 'white', fontWeight: '600', fontSize: '13.5px', lineHeight: 1.2 }}>Ask Flora</p>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '11px' }}>● Online</p>
        </div>
        <button onClick={() => setMinimized(m => !m)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'white', fontSize: '16px' }}>—</button>
        <button onClick={() => setOpen(false)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'white', fontSize: '16px' }}>✕</button>
      </div>

      {!minimized && (
        <>
          <div style={{
            padding: '14px', maxHeight: '220px', overflowY: 'auto',
            display: 'flex', flexDirection: 'column', gap: '8px',
          }}>
            {messages.length === 0 && (
              <p style={{ fontSize: '12px', color: '#9a9e96', textAlign: 'center', padding: '20px 0' }}>
                Ask Flora anything about your plants 🌿
              </p>
            )}
            {messages.map(msg => (
              <div key={msg.id} style={{ display: 'flex', justifyContent: msg.from === 'user' ? 'flex-end' : 'flex-start' }}>
                <div style={{
                  maxWidth: '80%', padding: '8px 12px',
                  borderRadius: msg.from === 'user' ? '12px 12px 2px 12px' : '12px 12px 12px 2px',
                  background: msg.from === 'user' ? '#2e9e64' : '#f0faf4',
                  color: msg.from === 'user' ? 'white' : '#252820',
                  fontSize: '13px', lineHeight: '1.4',
                }}>
                  {msg.from === 'bot' && (
                    <p style={{ fontSize: '10px', color: '#9a9e96', marginBottom: '2px', fontWeight: '600' }}>Flora</p>
                  )}
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          <div style={{
            padding: '10px 12px', borderTop: '1px solid #f0f1ee',
            display: 'flex', gap: '8px', alignItems: 'center',
          }}>
            <input value={input} onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendMsg()}
              placeholder="Ask Flora about your plant..."
              style={{
                flex: 1, border: '1px solid #e2e4df', borderRadius: '8px',
                padding: '8px 12px', fontSize: '12.5px',
                fontFamily: "'DM Sans', sans-serif", outline: 'none',
                background: '#f8f9f7', color: '#252820',
              }} />
            <button onClick={sendMsg} style={{
              width: '34px', height: '34px', borderRadius: '8px',
              background: input.trim() ? '#2e9e64' : '#e2e4df',
              border: 'none', cursor: 'pointer', fontSize: '14px',
            }}>➤</button>
          </div>
        </>
      )}
    </div>
  );
}