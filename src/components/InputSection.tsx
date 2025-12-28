'use client';

import { useState } from 'react';

interface InputSectionProps {
  onAnalyze: (keywords: string[]) => void;
  isLoading: boolean;
}

export default function InputSection({ onAnalyze, isLoading }: InputSectionProps) {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const keywords = input
      .split('\n')
      .map((k) => k.trim())
      .filter((k) => k.length > 0);
    
    if (keywords.length > 0) {
      onAnalyze(keywords);
    }
  };

  return (
    <section className="glass-card" style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <h2 style={{ marginBottom: '1.5rem', fontSize: '1.5rem', textAlign: 'center' }}>
        Start Your Analysis
      </h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter keywords (one per line)..."
          rows={5}
          style={{
            width: '100%',
            padding: '1rem',
            borderRadius: '12px',
            border: '1px solid var(--glass-border)',
            background: 'rgba(15, 23, 42, 0.6)',
            color: 'var(--foreground)',
            fontSize: '1rem',
            resize: 'vertical',
            outline: 'none',
            transition: 'border-color 0.2s',
          }}
          onFocus={(e) => (e.target.style.borderColor = 'var(--primary)')}
          onBlur={(e) => (e.target.style.borderColor = 'var(--glass-border)')}
        />
        <button 
          type="submit" 
          className="btn-primary" 
          disabled={isLoading}
          style={{ alignSelf: 'center', minWidth: '200px' }}
        >
          {isLoading ? 'Analyzing...' : 'Analyze Keywords'}
        </button>
      </form>
    </section>
  );
}
