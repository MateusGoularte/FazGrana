import Link from 'next/link';

export const metadata = {
  title: 'Ações | Investimentos',
  description: 'O que são ações: vire sócio de empresas como Petrobras, Nubank e Magazine Luiza.',
};

export default function AcoesPage() {
  return (
    <div className="max-w-3xl mx-auto px-5 py-16">
      <nav className="text-xs text-muted mb-8 flex gap-2">
        <Link href="/" className="hover:text-accent">Início</Link>
        <span>/</span>
        <Link href="/aprendizados/investimentos" className="hover:text-accent">Investimentos</Link>
        <span>/</span>
        <span className="text-text">Ações</span>
      </nav>

      <div className="mb-12">
        <span className="text-6xl block mb-4">📈</span>
        <h1 className="text-display-xl font-extrabold font-display mb-4">Ações</h1>
        <div className="flex gap-2 mb-6">
          <span className="tag-red">Renda Variável</span>
          <span className="tag-red">Alto Risco/Retorno</span>
          <span className="tag-green">A partir de R$50</span>
        </div>
      </div>

      <section className="mb-8">
        <h2 className="text-display-md font-extrabold font-display mb-3">O que é?</h2>
        <p className="text-muted">
          Uma ação é um pedaço de uma empresa. Quando você compra uma ação do Nubank, você vira sócio (muito pequenino) do Nubank. Se a empresa crescer, sua ação vale mais.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-display-md font-extrabold font-display mb-3">Como Funciona</h2>
        <p className="text-muted mb-4">
          Você compra ações na Bolsa de Valores → a empresa cresce → mais pessoas querem comprar suas ações → o preço sobe → você vende por mais.
        </p>
        <div className="highlight-box">
          <p className="text-sm m-0"><strong>Exemplo:</strong> Compra ação Nubank a R$10. Empresa cresce, ação sobe para R$15. Você vende e lucra R$5.</p>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-display-md font-extrabold font-display mb-3">Vantagens</h2>
        <ul className="text-muted space-y-2">
          <li>✅ Potencial de ganho alto</li>
          <li>✅ Algumas pagam dividendos (lucro compartilhado)</li>
          <li>✅ Liquidez total (vende quando quiser)</li>
          <li>✅ Baixo valor mínimo</li>
        </ul>
      </section>

      <section className="mb-12">
        <h2 className="text-display-md font-extrabold font-display mb-3">Riscos</h2>
        <ul className="text-muted space-y-2">
          <li>⚠️ Preço varia muito (volatilidade)</li>
          <li>⚠️ Pode perder dinheiro</li>
          <li>⚠️ Requer pesquisa e análise</li>
          <li>⚠️ Impulsividade pode destruir patrimônio</li>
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
