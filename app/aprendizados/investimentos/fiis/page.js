import Link from 'next/link';

export const metadata = {
  title: 'FIIs | Investimentos',
  description: 'O que são Fundos Imobiliários: invista em imóveis a partir de R$10 e receba aluguéis mensais.',
};

export default function FIIPage() {
  return (
    <div className="max-w-3xl mx-auto px-5 py-16">
      <nav className="text-xs text-muted mb-8 flex gap-2">
        <Link href="/" className="hover:text-accent">Início</Link>
        <span>/</span>
        <Link href="/aprendizados/investimentos" className="hover:text-accent">Investimentos</Link>
        <span>/</span>
        <span className="text-text">FIIs</span>
      </nav>

      <div className="mb-12">
        <span className="text-6xl block mb-4">🏢</span>
        <h1 className="text-display-xl font-extrabold font-display mb-4">FII — Fundo de Investimento Imobiliário</h1>
        <div className="flex gap-2 mb-6">
          <span className="tag-purple">Renda Variável</span>
          <span className="tag-green">Distribuição Mensal</span>
          <span className="tag-green">A partir de R$10</span>
        </div>
      </div>

      <section className="mb-8">
        <h2 className="text-display-md font-extrabold font-display mb-3">O que é?</h2>
        <p className="text-muted">
          Um FII é um fundo que junta dinheiro de vários investidores para comprar imóveis (prédios, shoppings, galpões). Você compra cotas e recebe uma parte dos aluguéis mensalmente.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-display-md font-extrabold font-display mb-3">Como Funciona</h2>
        <p className="text-muted mb-4">
          Você compra cotas na Bolsa → o fundo cobra aluguel dos inquilinos → distribui 95%+ dos lucros para os cotistas todo mês.
        </p>
        <div className="highlight-box">
          <p className="text-sm m-0"><strong>Exemplo:</strong> Compra 10 cotas de FII por R$100. Recebe R$10-20 de aluguel todo mês (rentabilidade de 12-24% a.a.).</p>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-display-md font-extrabold font-display mb-3">Vantagens</h2>
        <ul className="text-muted space-y-2">
          <li>✅ Renda mensal (como aluguel)</li>
          <li>✅ Acesso ao imobiliário com pouco dinheiro</li>
          <li>✅ Liquidez: vende as cotas na Bolsa quando quiser</li>
          <li>✅ Dividendos isentos de IR</li>
        </ul>
      </section>

      <section className="mb-12">
        <h2 className="text-display-md font-extrabold font-display mb-3">Riscos</h2>
        <ul className="text-muted space-y-2">
          <li>⚠️ Cotas podem cair de preço (renda variável)</li>
          <li>⚠️ Se imóvel ficar vazio, renda cai</li>
          <li>⚠️ Depende da gestão do fundo</li>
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
