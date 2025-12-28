'use client';

interface Question {
    text: string;
    category: string; // e.g. "São", "Posso", "Como"
}

interface TopicCardsProps {
    questions: Question[];
}

export default function TopicCards({ questions }: TopicCardsProps) {
    // Group questions by category
    const grouped = questions.reduce((acc, q) => {
        if (!acc[q.category]) acc[q.category] = [];
        acc[q.category].push(q.text);
        return acc;
    }, {} as Record<string, string[]>);

    const categories = Object.keys(grouped);

    return (
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', marginTop: '2rem' }}>
            {categories.map((cat) => (
                <div key={cat} className="glass-card" style={{
                    padding: '1.5rem',
                    background: 'linear-gradient(145deg, rgba(30, 58, 138, 0.8), rgba(30, 41, 59, 0.9))', // Darker blue gradient
                    border: '1px solid rgba(59, 130, 246, 0.2)'
                }}>
                    <h3 style={{
                        fontSize: '1.5rem',
                        marginBottom: '1rem',
                        color: 'rgba(255, 255, 255, 0.9)',
                        borderBottom: '1px solid rgba(255,255,255,0.1)',
                        paddingBottom: '0.5rem'
                    }}>
                        {cat}
                    </h3>
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        {grouped[cat].map((q, idx) => (
                            <li key={idx} style={{
                                fontSize: '0.9rem',
                                color: 'rgba(255, 255, 255, 0.8)',
                                cursor: 'pointer',
                                transition: 'color 0.2s'
                            }}
                                onMouseEnter={(e) => (e.currentTarget.style.color = '#fff')}
                                onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255, 255, 255, 0.8)')}
                            >
                                {q}
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    );
}
