'use client';

interface TrendsSparklineProps {
    data: number[];
    color?: string;
}

export default function TrendsSparkline({ data, color = '#3b82f6' }: TrendsSparklineProps) {
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min || 1;
    const width = 100;
    const height = 30;

    const points = data.map((val, idx) => {
        const x = (idx / (data.length - 1)) * width;
        const y = height - ((val - min) / range) * height;
        return `${x},${y}`;
    }).join(' ');

    return (
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <svg width="100" height="30" overflow="visible">
                <polyline
                    points={points}
                    fill="none"
                    stroke={color}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                {/* End dot */}
                {data.length > 0 && (
                    <circle cx="100" cy={height - ((data[data.length - 1] - min) / range) * height} r="2" fill={color} />
                )}
            </svg>
        </div>
    );
}
