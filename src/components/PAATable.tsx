'use client';

import { useState } from 'react';

export interface PAAItem {
    headline: string;
    parent: string;
    text: string;
    url: string;
    urlTitle: string;
    children?: PAAItem[]; // For 2nd level
}

interface PAATableProps {
    items: PAAItem[];
}

export default function PAATable({ items }: PAATableProps) {
    return (
        <div className="glass-card" style={{ marginTop: '2rem', overflow: 'hidden' }}>
            <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', color: 'var(--foreground)' }}>
                    <thead>
                        <tr style={{ background: 'rgba(255,255,255,0.05)', textAlign: 'left' }}>
                            <th style={{ padding: '1rem' }}>Also Asked Headline</th>
                            <th style={{ padding: '1rem' }}>Parent</th>
                            <th style={{ padding: '1rem' }}>Text</th>
                            <th style={{ padding: '1rem' }}>Source</th>
                        </tr>
                    </thead>
                    <tbody>
                        {items.map((item, idx) => (
                            <PAARow key={idx} item={item} level={0} />
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

function PAARow({ item, level }: { item: PAAItem; level: number }) {
    const [expanded, setExpanded] = useState(false);
    const hasChildren = item.children && item.children.length > 0;

    return (
        <>
            <tr style={{
                borderBottom: '1px solid var(--glass-border)',
                background: level > 0 ? 'rgba(0,0,0,0.1)' : 'transparent'
            }}>
                <td style={{ padding: '1rem', paddingLeft: `${1 + level * 1.5}rem` }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        {hasChildren && (
                            <button
                                onClick={() => setExpanded(!expanded)}
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    color: 'var(--primary)',
                                    cursor: 'pointer',
                                    fontSize: '1.2rem',
                                    lineHeight: 1
                                }}
                            >
                                {expanded ? '−' : '+'}
                            </button>
                        )}
                        <span style={{ fontWeight: 600 }}>{item.headline}</span>
                    </div>
                </td>
                <td style={{ padding: '1rem', opacity: 0.8 }}>{item.parent}</td>
                <td style={{ padding: '1rem', maxWidth: '400px', fontSize: '0.9rem', lineHeight: 1.4 }}>
                    {item.text.substring(0, 100)}...
                </td>
                <td style={{ padding: '1rem' }}>
                    <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: 'var(--primary)', textDecoration: 'underline' }}
                        title={item.urlTitle}
                    >
                        Visit Source
                    </a>
                </td>
            </tr>
            {expanded && hasChildren && item.children!.map((child, cIdx) => (
                <PAARow key={`${item.headline}-child-${cIdx}`} item={child} level={level + 1} />
            ))}
        </>
    );
}
