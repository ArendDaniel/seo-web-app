'use client';

import { useState } from 'react';
import InputSection from '@/components/InputSection';
import TopicCards from '@/components/TopicCards';
import PAATable, { PAAItem } from '@/components/PAATable';
import TrendsSparkline from '@/components/TrendsSparkline';

export default function Home() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAnalyze = async (keywords: string[]) => {
    setLoading(true);
    setError('');
    setData(null);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ keywords }),
      });

      if (!response.ok) throw new Error('Analysis failed');

      const result = await response.json();
      setData(result);
    } catch (err) {
      setError('An error occurred during analysis. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={{ minHeight: '100vh', background: 'radial-gradient(circle at top center, #1e293b, #0f172a)' }}>
      <div className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
        <header style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h1 style={{
            fontSize: '3.5rem',
            background: 'var(--accent-gradient)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: '1rem'
          }}>
            SEO Insight Pro
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
            Unlock deep insights from search results using advanced PAA extraction and trend analysis.
          </p>
        </header>

        <InputSection onAnalyze={handleAnalyze} isLoading={loading} />

        {error && (
          <div style={{
            color: '#ef4444',
            textAlign: 'center',
            marginTop: '2rem',
            padding: '1rem',
            background: 'rgba(239, 68, 68, 0.1)',
            borderRadius: '8px'
          }}>
            {error}
          </div>
        )}

        {data && (
          <div className="results-section" style={{ marginTop: '4rem', animation: 'fadeIn 0.5s ease' }}>

            {/* Trends Section */}
            <section style={{ marginBottom: '3rem' }}>
              <h2 style={{ marginBottom: '1.5rem', borderLeft: '4px solid var(--primary)', paddingLeft: '1rem' }}>
                Search Trends (Last 30 Days)
              </h2>
              <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
                {Object.entries(data.trends).map(([keyword, points]: [string, any]) => (
                  <div key={keyword} className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontWeight: 600, textTransform: 'capitalize' }}>{keyword}</span>
                    <TrendsSparkline data={points} />
                  </div>
                ))}
              </div>
            </section>

            {/* Topic Cards Section */}
            <section style={{ marginBottom: '3rem' }}>
              <h2 style={{ marginBottom: '1.5rem', borderLeft: '4px solid var(--primary)', paddingLeft: '1rem' }}>
                Related Questions & Topics
              </h2>
              <TopicCards questions={data.questions} />
            </section>

            {/* PAA Table Section */}
            <section>
              <h2 style={{ marginBottom: '1.5rem', borderLeft: '4px solid var(--primary)', paddingLeft: '1rem' }}>
                People Also Ask (PAA) Hierarchy
              </h2>
              <PAATable items={data.paa} />
            </section>

          </div>
        )}
      </div>
      <style jsx global>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </main>
  );
}
