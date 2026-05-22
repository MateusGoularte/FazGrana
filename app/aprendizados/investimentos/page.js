import Link from 'next/link';

export const metadata = {
  title: 'Investimentos | Aprendizados',
  description: 'Guia completo sobre investimentos para jovens: Tesouro Direto, CDB, CDI, Selic, FIIs, Ações e Criptomoedas explicados de forma simples.',
};

const investimentos = [
  { emoji: '🏦', href: '/aprendizados/investimentos/tesouro', title: 'Tesouro Direto', desc: 'Empréstimo ao governo com segurança 100% e liquidez total.' },
  { emoji: '💳', href: '/aprendizados/investimentos/cdb', title: 'CDB', desc: 'Certificado de Depósito Bancário — seguro com FGC e rentabilidade.' },
  { emoji: '📊', href: '/aprendizados/investimentos/cdi', title: 'CDI', desc: 'O índice que governa a renda fixa brasileira.' },
  { emoji: '🏘️', href: '/aprendizados/investimentos/lci', title: 'LCI', desc: 'Letra de Crédito Imobiliário — renda fixa com IR isento.' },
  { emoji: '🌾', href: '/aprendizados/investimentos/lca', title: 'LCA', desc: 'Letra de Crédito do Agronegócio — financiamento agrícola com IR isento.' },
  { emoji: '🏢', href: '/aprendizados/investimentos/fiis', title: 'FIIs', desc: 'Fundos Imobiliários — invista em imóveis a partir de R$10.' },
  { emoji: '📈', href: '/aprendizados/investimentos/acoes', title: 'Ações', desc: 'Vire sócio de empresas como Petrobras, Nubank e Magazine Luiza.' },
  { emoji: '🪙', href: '/aprendizados/investimentos/crypto', title: 'Criptomoedas', desc: 'Bitcoin, Ethereum e o básico das moedas digitais.' },
];

export default function InvestimentosPage() {
  return (
    <div className="max-w-5xl mx-auto px-5 py-16">
      <nav className="text-xs text-muted mb-8 flex gap-2" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-accent transition-colors">Início</Link>
        <span>/</span>
        <Link href="/aprendizados" className="hover:text-accent transition-colors">Aprendizados</Link>
        <span>/</span>
        <span className="text-text">Investimentos</span>
      </nav>

      <div className="mb-12">
        <span className="section-label">📈 Modalidades</span>
        <h1 className="text-display-xl font-extrabold font-display mb-4">Tipos de Investimento</h1>
        <p className="text-muted text-lg max-w-lg">
          Cada modalidade explicada de forma simples, com analogias do cotidiano e exemplos reais.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {investimentos.map(({ emoji, href, title, desc }) => (
          <Link key={href} href={href} className="card flex flex-col no-underline group">
            <span className="text-4xl mb-3 group-hover:scale-110 transition-transform">{emoji}</span>
            <h3 className="font-display font-bold text-base mb-2">{title}</h3>
            <p className="text-muted text-sm flex-1 mb-3">{desc}</p>
            <span className="text-accent text-sm font-semibold">Saiba mais →</span>
          </Link>
        ))}
      </div>

      <div className="disclaimer mt-12">
        <span>⚠️</span>
        <span>
          Conteúdo educacional. Não constitui recomendação de investimento. Consulte um profissional certificado.
        </span>
      </div>

      <div className="flex gap-3 mt-8">
        <Link href="/aprendizados" className="btn-outline">← Voltar</Link>
      </div>
    </div>
  );
}
