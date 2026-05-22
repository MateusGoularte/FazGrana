import Link from 'next/link';

export const metadata = {
  title: 'CDB | Investimentos',
  description: 'O que é CDB: Certificado de Depósito Bancário, seguro com FGC e rentabilidade atrelada ao CDI.',
};

export default function CDBPage() {
  return (
    <div className="max-w-3xl mx-auto px-5 py-16">
      <nav className="text-xs text-muted mb-8 flex gap-2">
        <Link href="/" className="hover:text-accent">Início</Link>
        <span>/</span>
        <Link href="/aprendizados/investimentos" className="hover:text-accent">Investimentos</Link>
        <span>/</span>
        <span className="text-text">CDB</span>
      </nav>

      <div className="mb-12">
        <span className="text-6xl block mb-4">💳</span>
        <h1 className="text-display-xl font-extrabold font-display mb-4">CDB — Certificado de Depósito Bancário</h1>
        <div className="flex gap-2 mb-6">
          <span className="tag-green">Renda Fixa</span>
          <span className="tag-green">Seguro com FGC</span>
          <span className="tag-green">A partir de R$100</span>
        </div>
      </div>

      <section className="mb-8">
        <h2 className="text-display-md font-extrabold font-display mb-3">O que é?</h2>
        <p className="text-muted">
          Você empresta dinheiro para um banco. O banco usa esse dinheiro em suas operações e te paga juros em troca. É seguro porque tem proteção do FGC até R$250 mil por instituição.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-display-md font-extrabold font-display mb-3">Como Funciona</h2>
        <p className="text-muted mb-4">
          Você investe → o banco paga juros (geralmente % do CDI) → você resgata no vencimento. Muitos CDBs oferecem liquidez diária (resgate a qualquer momento).
        </p>
        <div className="highlight-box">
          <p className="text-sm m-0"><strong>Exemplo:</strong> Investe R$1.000 em CDB 100% CDI. Se CDI = 11% a.a., você ganha ~R$110 em 1 ano.</p>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-display-md font-extrabold font-display mb-3">Vantagens</h2>
        <ul className="text-muted space-y-2">
          <li>✅ Seguro: FGC protege até R$250k</li>
          <li>✅ Rentabilidade melhor que poupança</li>
          <li>✅ Muitos têm liquidez diária</li>
          <li>✅ Sem taxa de corretora</li>
        </ul>
      </section>

      <section className="mb-12">
        <h2 className="text-display-md font-extrabold font-display mb-3">Riscos</h2>
        <ul className="text-muted space-y-2">
          <li>⚠️ Se Selic cai, rendimento cai</li>
          <li>⚠️ Alguns têm prazo (não saca antes)</li>
        </ul>
      </section>

      <div className="disclaimer mb-8">
        <span>⚠️</span>
        <span>Conteúdo educacional. Não é recomendação de investimento.</span>
      </div>

      <Link href="/aprendizados/investimentos" className="btn-outline">← Voltar</Link>
    </div>
  );
}
