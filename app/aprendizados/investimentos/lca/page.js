import Link from 'next/link';

export const metadata = {
  title: 'LCA | Investimentos',
  description: 'O que é LCA: Letra de Crédito do Agronegócio, segura com dividendos isentos de IR.',
};

export default function LCAPage() {
  return (
    <div className="max-w-3xl mx-auto px-5 py-16">
      <nav className="text-xs text-muted mb-8 flex gap-2">
        <Link href="/" className="hover:text-accent">Início</Link>
        <span>/</span>
        <Link href="/aprendizados/investimentos" className="hover:text-accent">Investimentos</Link>
        <span>/</span>
        <span className="text-text">LCA</span>
      </nav>

      <div className="mb-12">
        <span className="text-6xl block mb-4">🌾</span>
        <h1 className="text-display-xl font-extrabold font-display mb-4">LCA — Letra de Crédito do Agronegócio</h1>
        <div className="flex gap-2 mb-6">
          <span className="tag-green">Renda Fixa</span>
          <span className="tag-green">IR Isento</span>
          <span className="tag-green">A partir de R$1.000</span>
        </div>
      </div>

      <section className="mb-8">
        <h2 className="text-display-md font-extrabold font-display mb-3">O que é?</h2>
        <p className="text-muted">
          LCA é como LCI, mas o banco usa seu dinheiro para financiar o agronegócio (plantações, gado, máquinas). Também é seguro e tem dividendos isentos de IR.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-display-md font-extrabold font-display mb-3">Como Funciona</h2>
        <p className="text-muted mb-4">
          Você compra LCA → banco financia agricultores → recebe juros → sem pagar IR. É praticamente igual LCI, só que o dinheiro vai pro agronegócio.
        </p>
        <div className="highlight-box">
          <p className="text-sm m-0"><strong>Exemplo:</strong> Mesma LCI, mas seu dinheiro ajuda a financiar colheitas e safras brasileiras.</p>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-display-md font-extrabold font-display mb-3">Vantagens</h2>
        <ul className="text-muted space-y-2">
          <li>✅ Dividendos isentos de IR (como LCI)</li>
          <li>✅ Seguro (FGC até R$250k)</li>
          <li>✅ Rentabilidade competitiva</li>
          <li>✅ Apoia agronegócio brasileiro</li>
        </ul>
      </section>

      <section className="mb-12">
        <h2 className="text-display-md font-extrabold font-display mb-3">Riscos</h2>
        <ul className="text-muted space-y-2">
          <li>⚠️ Valor mínimo (R$1.000+)</li>
          <li>⚠️ Pode ter prazo (não saca antes)</li>
          <li>⚠️ Se Selic cai, rentabilidade cai</li>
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
