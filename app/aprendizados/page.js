import Link from 'next/link';

export const metadata = {
  title: 'Aprendizados',
  description: 'Guias completos sobre investimentos, economia, controle de gastos e livros essenciais para sua jornada financeira.',
};

export default function AprendizadosPage() {
  const sections = [
    {
      emoji: '📈',
      title: 'Investimentos',
      desc: 'Aprenda sobre CDB, FIIs, Ações, Criptomoedas, Tesouro Direto e muito mais.',
      href: '/aprendizados/investimentos',
    },
    {
      emoji: '🏦',
      title: 'Como Guardar Dinheiro',
      desc: 'Técnicas práticas de economia, reserva de emergência e automatização de aportes.',
      href: '/aprendizados/como-guardar',
    },
    {
      emoji: '🎯',
      title: 'Como Não Gastar',
      desc: 'Entenda os gatilhos emocionais, resista ao marketing e tome controle de suas compras.',
      href: '/aprendizados/como-nao-gastar',
    },
    {
      emoji: '📖',
      title: 'Livros Essenciais',
      desc: 'Os clássicos que transformam a mentalidade sobre dinheiro e riqueza.',
      href: '/aprendizados/livros',
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-5 py-16">
      <div className="text-center mb-14">
        <span className="section-label">🎓 Centro de aprendizado</span>
        <h1 className="text-display-xl font-extrabold font-display mb-3">Aprendizados</h1>
        <p className="text-muted text-lg max-w-lg mx-auto">
          Explore nossos guias sobre investimentos, economia inteligente e mentalidade financeira.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        {sections.map(({ emoji, title, desc, href }) => (
          <Link
            key={href}
            href={href}
            className="card flex flex-col no-underline group h-full"
          >
            <span className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
              {emoji}
            </span>
            <h2 className="font-display font-bold text-xl mb-3">{title}</h2>
            <p className="text-muted text-sm flex-1 mb-4 leading-relaxed">{desc}</p>
            <span className="text-accent text-sm font-semibold group-hover:gap-2 flex items-center transition-all">
              Explorar <span className="ml-1">→</span>
            </span>
          </Link>
        ))}
      </div>

      <div className="disclaimer mt-12">
        <span>⚠️</span>
        <span>
          Conteúdo educacional. Não constitui recomendação de investimento. Consulte um profissional certificado antes de tomar decisões financeiras.
        </span>
      </div>
    </div>
  );
}
