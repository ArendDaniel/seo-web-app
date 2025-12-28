import { NextResponse } from 'next/server';

// Mock Data
const MOCK_QUESTIONS = [
    { category: 'São', text: 'Emprestimo Empresa Sao Paulo' },
    { category: 'São', text: 'Empréstimo Para Empresa Santander' },
    { category: 'Posso', text: 'Posso Pedir Empréstimo Para Empresa' },
    { category: 'Posso', text: 'Posso Emprestar Dinheiro Para Minha Empresa' },
    { category: 'Como', text: 'Como Conseguir Emprestimo Para Empresa' },
    { category: 'Como', text: 'Como Conseguir Empréstimo Para Empresa Nova' },
    { category: 'O que', text: 'O Que É Empréstimo Empresarial' },
    { category: 'Onde', text: 'Onde Conseguir Emprestimo Para Empresa' },
    { category: 'Qual', text: 'Qual Melhor Emprestimo Para Empresa' },
    { category: 'Will', text: 'Will Bank Empréstimo' },
];

const MOCK_PAA = [
    {
        headline: 'Qual banco libera empréstimo para quem tem nome sujo?',
        parent: 'emprestimo para negativado',
        text: 'A Visão Geral Criada por IA não está disponível... Existem bancos e financeiras que liberam empréstimo (Banco Pan, meutudo, BMG...).',
        url: 'https://www.google.com/search?q=example',
        urlTitle: 'Google Search Result',
        children: [
            {
                headline: 'Quais os melhores bancos para negativados?',
                parent: 'Qual banco libera empréstimo...',
                text: 'Os melhores bancos costumam ser aqueles com taxas menores no consignado...',
                url: 'https://example.com',
                urlTitle: 'Example Site'
            }
        ]
    },
    {
        headline: 'Como conseguir 300 reais no Pix agora?',
        parent: 'emprestimo para negativado',
        text: 'Você pode recorrer a empréstimos pessoais ou consignados de plataformas digitais...',
        url: 'https://meutudo.com.br',
        urlTitle: 'Meutudo Blog'
    },
    {
        headline: 'Posso fazer um empréstimo de 2 mil reais se estiver negativado?',
        parent: 'emprestimo para negativado',
        text: 'Sim, é possível conseguir empréstimo de 2 mil reais para negativados...',
        url: 'https://example.com',
        urlTitle: 'Finance Blog'
    }
];

const MOCK_TRENDS = {
    'emprestimo': [10, 15, 12, 20, 25, 30, 28, 35, 40, 38, 45, 50, 48, 55, 60, 58, 65, 70, 75, 72, 80, 85, 82, 90, 95, 100, 90, 80, 70, 60],
    'negativado': [50, 48, 55, 60, 58, 65, 40, 38, 45, 50, 10, 15, 12, 20, 25, 30, 28, 35, 70, 75, 72, 80, 85, 82, 90, 95, 100, 90, 80, 70],
};

export async function POST(request: Request) {
    try {
        const { keywords } = await request.json();

        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1500));

        return NextResponse.json({
            questions: MOCK_QUESTIONS,
            paa: MOCK_PAA,
            trends: MOCK_TRENDS
        });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to analyze' }, { status: 500 });
    }
}
