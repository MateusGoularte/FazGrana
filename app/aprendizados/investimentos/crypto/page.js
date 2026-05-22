import Link from 'next/link';

export const metadata = {
  title: 'Criptomoedas | Investimentos',
  description: 'O que são criptomoedas: Bitcoin, Ethereum e o básico que você precisa saber.',
};

export default function CryptoPage() {
  return (
    <div className="max-w-3xl mx-auto px-5 py-16">
      <nav className="text-xs text-muted mb-8 flex gap-2">
        <Link href="/" className="hover:text-accent">Início</Link>
        <span>/</span>
        <Link href="/aprendizados/investimentos" className="hover:text-accent">Investimentos</Link>
        <span>/</span>
        <span className="text-text">Criptomoedas</span>
      </nav>

      <div className="mb-12">
        <span className="text-6xl block mb-4">🪙</span>
        <h1 className="text-display-xl font-extrabold font-display mb-4">Criptomoedas</h1>
        <div className="flex gap-2 mb-6">
          <span className="tag-red">Alto Risco</span>
          <span className="tag-red">Altíssima Volatilidade</span>
          <span className="tag-green">A partir de R$10</span>
        </div>
      </div>

      <section className="mb-8">
        <h2 className="text-display-md font-extrabold font-display mb-3">O que é?</h2>
        <p className="text-muted">
          Criptomoedas são dinheiro digital descentralizado. Bitcoin é a mais famosa. Não tem banco no meio, é só máquinas criptografando transações. Pode ficar muito caro ou valer nada.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-display-md font-extrabold font-display mb-3">Como Funciona</h2>
        <p className="text-muted mb-4">
          Você compra Bitcoin/Ethereum em exchange (corretora cripto) → armazena em carteira → vende quando o preço sobe.
        </p>
        <div className="highlight-box">
          <p className="text-sm m-0"><strong>Exemplo:</strong> Bitcoin em 2020 custava R$30k, em 2021 chegou a R$200k, caiu para R$80k em 2023. Volatilidade extrema.</p>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-display-md font-extrabold font-display mb-3">Vantagens</h2>
        <ul className="text-muted space-y-2">
          <li>✅ Potencial de ganho muito alto</li>
          <li>✅ Mercado 24/7 (não fecha)</li>
          <li>✅ Tecnologia inovadora</li>
          <li>✅ Acesso fácil para jovens</li>
        </ul>
      </section>

      <section className="mb-12">
        <h2 className="text-display-md font-extrabold font-display mb-3">Riscos</h2>
        <ul className="text-muted space-y-2">
          <li>⚠️ Volatilidade extrema (200% em dias)</li>
          <li>⚠️ Pode perder tudo</li>
          <li>⚠️ Mercado especulativo (muita emoção)</li>
          <li>⚠️ Risco de hack e perda de chaves</li>
          <li>⚠️ Regulação ainda incerta</li>
        </ul>
      </section>

      <div className="highlight-box-purple mt-8 mb-8">
        <p className="text-sm m-0"><strong>⚡ Dica:</strong> Se não conhece bem, comece com R$50 como &ldquo;aprendizado&rdquo;. Perder R$50 é aula barata no mercado cripto.</p>
      </div>

      <div className="disclaimer mb-8">
        <span>⚠️</span>
        <span>Conteúdo educacional. Criptomoedas são altamente especulativas. Não invista mais do que pode perder.</span>
      </div>

      <Link href="/aprendizados/investimentos" className="btn-outline">← Voltar</Link>
    </div>
  );
}
