import Link from 'next/link';

export const metadata = {
  title: 'Livros Essenciais | Aprendizados',
  description: 'Os 5 livros clássicos sobre finanças que transformam a mentalidade sobre dinheiro: Pai Rico Pai Pobre, O Homem Mais Rico da Babilônia, Os Segredos da Mente Milionária, Psicologia Financeira e Do Mil ao Milhão.',
};

export default function LivrosPage() {
  const livros = [
    {
      emoji: '💰',
      titulo: 'Pai Rico, Pai Pobre',
      autor: 'Robert Kiyosaki',
      cor: 'border-yellow-400 bg-yellow-500/10',
      ensinamentos: [
        'Os ricos não trabalham por dinheiro — o dinheiro trabalha para eles',
        'Diferença entre ativos (que geram renda) e passivos (que drenam dinheiro)',
        'Educação financeira > Educação formal — ninguém ensina dinheiro nas escolas',
      ],
      frase: '"Não é quanto dinheiro você ganha, é quanto você guarda."',
    },
    {
      emoji: '🏛️',
      titulo: 'O Homem Mais Rico da Babilônia',
      autor: 'George Clason',
      cor: 'border-orange-400 bg-orange-500/10',
      ensinamentos: [
        'Aumente seus ganhos, diminua seus gastos — sempre guarde algo',
        'Invista em educação contínua (conhecimento é a melhor riqueza)',
        'Proteja seu dinheiro de investimentos arriscados e ganhos fáceis',
      ],
      frase: '"Quem guarda dez moedas de cada dez ganhas, eventualmente terá uma pequena riqueza."',
    },
    {
      emoji: '🧠',
      titulo: 'Os Segredos da Mente Milionária',
      autor: 'T. Harv Eker',
      cor: 'border-purple-400 bg-purple-500/10',
      ensinamentos: [
        'Seus pensamentos sobre dinheiro definem sua realidade financeira',
        '"Raízes interiores" — crenças limitantes sobre riqueza bloqueiam seu ganho',
        'Os ricos pensam diferente — foco em oportunidades, não em problemas',
      ],
      frase: '"Se você não consegue administrar seu dinheiro, você nunca vai ter muito."',
    },
    {
      emoji: '📊',
      titulo: 'Psicologia Financeira',
      autor: 'Morgan Housel',
      cor: 'border-blue-400 bg-blue-500/10',
      ensinamentos: [
        'Comportamento > Matemática — emoções controlam decisões financeiras',
        'Você não fracassa financeiro por falta de inteligência, mas por emoções',
        'Ganhar dinheiro é matemática. Cuidar dele é comportamento. ',
      ],
      frase: '"A coisa mais importante para seu dinheiro é sua atitude perante ele."',
    },
    {
      emoji: '🚀',
      titulo: 'Do Mil ao Milhão',
      autor: 'Thiago Nigro',
      cor: 'border-accent bg-accent/10',
      ensinamentos: [
        'Comece agora, mesmo com pouco — R$50 ou R$100 já vale',
        'O hábito é tudo — economia consistente + juros compostos = riqueza',
        'Não se priva, invista — os ricos têm estilo de vida elevado, NEM POR ISSO não investem',
      ],
      frase: '"Comece a investir com a renda que tem hoje. Seu futuro agradece."',
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-5 py-16">
      <nav className="text-xs text-muted mb-8 flex gap-2" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-accent transition-colors">Início</Link>
        <span>/</span>
        <Link href="/aprendizados" className="hover:text-accent transition-colors">Aprendizados</Link>
        <span>/</span>
        <span className="text-text">Livros Essenciais</span>
      </nav>

      <div className="mb-14">
        <span className="section-label">📖 Recomendações</span>
        <h1 className="text-display-xl font-extrabold font-display">Livros Essenciais</h1>
        <p className="text-muted text-lg mt-3 max-w-lg">
          Os clássicos que transformam sua mentalidade sobre dinheiro e riqueza. Leia um, e seu relacionamento com finanças nunca será o mesmo.
        </p>
      </div>

      <div className="grid gap-8">
        {livros.map(({ emoji, titulo, autor, cor, ensinamentos, frase }) => (
          <div
            key={titulo}
            className={`bg-surface border-l-4 rounded-card p-6 sm:p-8 ${cor}`}
          >
            <div className="flex gap-4 items-start mb-5">
              <span className="text-5xl">{emoji}</span>
              <div className="flex-1">
                <h3 className="font-display font-bold text-2xl mb-1">{titulo}</h3>
                <p className="text-muted text-sm">Por {autor}</p>
              </div>
            </div>

            <div className="mb-6">
              <p className="font-semibold text-sm text-muted mb-3">3 Ensinamentos Principais:</p>
              <ul className="flex flex-col gap-2.5">
                {ensinamentos.map((ensino, i) => (
                  <li key={i} className="flex gap-3 items-start text-sm">
                    <span className="text-accent font-bold">✓</span>
                    <span>{ensino}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="highlight-box">
              <p className="m-0 italic text-sm">
                <strong>Frase marcante:</strong> {frase}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 p-8 bg-surface border border-border rounded-card text-center">
        <h2 className="font-display font-bold text-lg mb-3">📚 Por Onde Começar?</h2>
        <p className="text-muted text-sm mb-4">
          Recomendação de ordem:
        </p>
        <div className="flex flex-col sm:flex-row gap-2 justify-center items-center text-sm">
          <span className="text-accent font-bold">1. Pai Rico, Pai Pobre</span>
          <span>→</span>
          <span className="text-accent font-bold">2. Do Mil ao Milhão</span>
          <span>→</span>
          <span className="text-accent font-bold">3. Os Segredos da Mente Milionária</span>
        </div>
      </div>

      <div className="highlight-box-purple mt-12">
        <p className="text-sm m-0">
          <strong className="text-accent">Conselho final:</strong> Não precisa ler todos de uma vez. Comece com um que ressoe com você. Mas LEIA. Livros são o ativo mais barato do mercado (R$30-50) e podem mudar sua vida para sempre.
        </p>
      </div>

      <div className="disclaimer mt-12 mb-8">
        <span>⚠️</span>
        <span>
          Estes são livros educacionais e inspiracionais. Consulte sempre um profissional certificado antes de tomar decisões de investimento.
        </span>
      </div>

      <Link href="/aprendizados" className="btn-outline">← Voltar</Link>
    </div>
  );
}
