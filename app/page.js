'use client';

import { useState } from 'react';

export default function Home() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ padding: '50px', textAlign: 'center' }}>
      <h1>🔐 CyberHub · ELAF</h1>
      <p>Welcome to CyberHub! Your Next.js app is working.</p>
      <button 
        onClick={() => setCount(count + 1)}
        style={{
          padding: '10px 20px',
          fontSize: '18px',
          background: '#2563eb',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer'
        }}
      >
        Click me: {count}
      </button>
    </div>
  );
}
