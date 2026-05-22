import Link from 'next/link';

export const metadata = {
  title: 'Tesouro Direto | Investimentos',
  description: 'O que é Tesouro Direto: empréstimo ao governo com segurança 100% e liquidez total.',
};

export default function TesouroPage() {
  return (
    <div className="max-w-3xl mx-auto px-5 py-16">
      <nav className="text-xs text-muted mb-8 flex gap-2">
        <Link href="/" className="hover:text-accent">Início</Link>
        <span>/</span>
        <Link href="/aprendizados/investimentos" className="hover:text-accent">Investimentos</Link>
        <span>/</span>
        <span className="text-text">Tesouro Direto</span>
      </nav>

      <div className="mb-12">
        <span className="text-6xl block mb-4">🏦</span>
        <h1 className="text-display-xl font-extrabold font-display mb-4">Tesouro Direto</h1>
        <div className="flex gap-2 mb-6">
          <span className="tag-green">Renda Fixa</span>
          <span className="tag-green">100% Seguro</span>
          <span className="tag-green">A partir de R$30</span>
        </div>
      </div>

      <section className="mb-8">
        <h2 className="text-display-md font-extrabold font-display mb-3">O que é?</h2>
        <p className="text-muted">
          Você empresta dinheiro para o governo federal. O governo usa para construir estradas, escolas e precisa devolver com juros. É o investimento mais seguro do Brasil.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-display-md font-extrabold font-display mb-3">Tipos Principais</h2>
        <div className="space-y-3">
          <div className="glass-card">
            <p className="text-sm m-0"><strong>Tesouro Selic:</strong> Rende conforme a Selic sobe/desce. Liquidez total (saca quando quiser).</p>
          </div>
          <div className="glass-card">
            <p className="text-sm m-0"><strong>Tesouro Prefixado:</strong> Você já sabe quanto vai receber no final (ex: R$1.200 em 2 anos).</p>
          </div>
          <div className="glass-card">
            <p className="text-sm m-0"><strong>Tesouro IPCA+:</strong> Rende inflação + extra. Protege seu poder de compra.</p>
          </div>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-display-md font-extrabold font-display mb-3">Como Funciona</h2>
        <p className="text-muted mb-4">
          Compra na corretora → governo recebe seu dinheiro → rende automaticamente → você resgata quando quiser (Selic) ou na data vencida (Prefixado).
        </p>
        <div className="highlight-box">
          <p className="text-sm m-0"><strong>Exemplo:</strong> Investe R$1.000 em Tesouro Selic a 11% a.a. Recebe ~R$110 de juros no ano.</p>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-display-md font-extrabold font-display mb-3">Vantagens</h2>
        <ul className="text-muted space-y-2">
          <li>✅ Seguro 100% (governo garante)</li>
          <li>✅ Sem proteção FGC (segurança ilimitada)</li>
          <li>✅ Liquidez total (Selic)</li>
          <li>✅ Valor mínimo baixo (R$30)</li>
        </ul>
      </section>

      <section className="mb-12">
        <h2 className="text-display-md font-extrabold font-display mb-3">Riscos</h2>
        <ul className="text-muted space-y-2">
          <li>⚠️ Rentabilidade pode ser baixa</li>
          <li>⚠️ Se Selic cai, rendimento cai</li>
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
