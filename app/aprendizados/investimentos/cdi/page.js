import Link from 'next/link';

export const metadata = {
  title: 'CDI | Investimentos',
  description: 'O que é CDI: o índice que governa a renda fixa brasileira.',
};

export default function CDIPage() {
  return (
    <div className="max-w-3xl mx-auto px-5 py-16">
      <nav className="text-xs text-muted mb-8 flex gap-2">
        <Link href="/" className="hover:text-accent">Início</Link>
        <span>/</span>
        <Link href="/aprendizados/investimentos" className="hover:text-accent">Investimentos</Link>
        <span>/</span>
        <span className="text-text">CDI</span>
      </nav>

      <div className="mb-12">
        <span className="text-6xl block mb-4">📊</span>
        <h1 className="text-display-xl font-extrabold font-display mb-4">CDI — Certificado de Depósito Interbancário</h1>
        <div className="flex gap-2 mb-6">
          <span className="tag-blue">Índice Financeiro</span>
          <span className="tag-green">Referência do Mercado</span>
        </div>
      </div>

      <section className="mb-8">
        <h2 className="text-display-md font-extrabold font-display mb-3">O que é?</h2>
        <p className="text-muted">
          CDI é uma taxa. É o índice que mede a média de juros que os bancos cobram uns dos outros quando se emprestam dinheiro. É a referência para quase toda renda fixa do Brasil.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-display-md font-extrabold font-display mb-3">Por Que Importa?</h2>
        <p className="text-muted mb-4">
          Quando você investe em CDB, Tesouro ou qualquer renda fixa, o retorno é dado em % do CDI.
        </p>
        <div className="glass-card space-y-2">
          <p className="text-sm m-0"><strong>CDI atual: 11,5% a.a.</strong></p>
          <p className="text-sm m-0">CDB 100% CDI = 11,5%</p>
          <p className="text-sm m-0">CDB 90% CDI = 10,35%</p>
          <p className="text-sm m-0">Tesouro Selic = acompanha CDI</p>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-display-md font-extrabold font-display mb-3">Como Muda?</h2>
        <p className="text-muted">
          CDI sobe quando Banco Central sobe a Selic (taxa básica de juros). Cai quando Banco Central reduz Selic. É um termômetro do mercado financeiro.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-display-md font-extrabold font-display mb-3">Resumão</h2>
        <div className="highlight-box">
          <p className="text-sm m-0">
            CDI não é investimento, é uma taxa/índice. Use para comparar rentabilidades: &ldquo;esse CDB rende 100% do CDI&rdquo; significa que acompanha o índice inteiro.
          </p>
        </div>
      </section>

      <div className="disclaimer mb-8">
        <span>⚠️</span>
        <span>Conteúdo educacional. Entender CDI é essencial para investir bem.</span>
      </div>

      <Link href="/aprendizados/investimentos" className="btn-outline">← Voltar</Link>
    </div>
  );
}
