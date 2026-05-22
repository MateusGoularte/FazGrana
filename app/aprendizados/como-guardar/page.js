import Link from 'next/link';

export const metadata = {
  title: 'Como Guardar Dinheiro | Aprendizados',
  description: 'Aprenda técnicas comprovadas de economia: regra 50-30-20, reserva de emergência, automatização de aportes e metas de economia.',
};

export default function ComoGuardarPage() {
  return (
    <div className="max-w-3xl mx-auto px-5 py-16">
      <nav className="text-xs text-muted mb-8 flex gap-2" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-accent transition-colors">Início</Link>
        <span>/</span>
        <Link href="/aprendizados" className="hover:text-accent transition-colors">Aprendizados</Link>
        <span>/</span>
        <span className="text-text">Como Guardar Dinheiro</span>
      </nav>

      <div className="mb-12">
        <span className="section-label">🏦 Economia</span>
        <h1 className="text-display-xl font-extrabold font-display">Como Guardar Dinheiro</h1>
        <p className="text-muted text-lg mt-3">
          Técnicas comprovadas para começar a guardar, crescer seu patrimônio e atingir seus objetivos financeiros.
        </p>
      </div>

      {/* 1. Regra 50-30-20 */}
      <section className="mb-14">
        <h2 className="text-display-md font-extrabold font-display mb-4">💡 A Regra 50-30-20</h2>
        <p className="text-muted mb-6">
          A forma mais simples de organizar seu dinheiro. Pegue sua renda mensal (após impostos) e divida em 3:
        </p>
        <div className="grid sm:grid-cols-3 gap-4 mb-6">
          {[
            { label: '50% — Necessidades', items: ['Aluguel/Moradia', 'Comida e supermercado', 'Contas de água, luz, internet', 'Transporte', 'Saúde e remédios'], color: 'border-blue-400 bg-blue-500/10' },
            { label: '30% — Desejos', items: ['Lazer e cinema', 'Restaurantes e baladas', 'Roupas e moda', 'Games e hobbies', 'Viagens'], color: 'border-purple-400 bg-purple-500/10' },
            { label: '20% — Investimentos', items: ['Reserva de emergência', 'Investimentos financeiros', 'Pagamento de dívidas', 'Educação e cursos'], color: 'border-accent bg-accent/10' },
          ].map(({ label, items, color }) => (
            <div key={label} className={`border-t-4 rounded-card p-4 ${color}`}>
              <h4 className="font-display font-bold text-sm mb-3">{label}</h4>
              <ul className="flex flex-col gap-1.5">
                {items.map((item) => (
                  <li key={item} className="text-xs text-muted flex gap-1.5">
                    <span className="mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="highlight-box">
          <p className="m-0">
            <strong className="text-accent">💡 Dica:</strong> Comece acompanhando onde seu dinheiro está indo por um mês. Depois ajuste as porcentagens para sua realidade.
          </p>
        </div>
      </section>

      {/* 2. Reserva de Emergência */}
      <section className="mb-14">
        <h2 className="text-display-md font-extrabold font-display mb-4">🛡️ Reserva de Emergência</h2>
        <p className="text-muted mb-6">
          Seu escudo contra a vida. Uma reserva de emergência é dinheiro que você guarda para imprevistos — sem culpa, sem medo.
        </p>
        <div className="flex flex-col gap-4">
          {[
            { n: 1, title: 'Quanto guardar?', desc: 'De 3 a 6 meses dos seus gastos mensais. Comece com 1 mês e vá aumentando.' },
            { n: 2, title: 'Onde deixar?', desc: 'Em um lugar seguro, de fácil acesso, mas que renda algo. Tesouro Selic ou CDB com liquidez diária são ideais.' },
            { n: 3, title: 'Quando usar?', desc: 'Só em verdadeiras emergências: doença, perda de emprego, quebra do carro. Não é para viagem ou compra planejada.' },
            { n: 4, title: 'Depois de usar', desc: 'Repor a reserva deve ser prioridade. Volte a guardar assim que possível.' },
          ].map(({ n, title, desc }) => (
            <div key={title} className="flex gap-4 items-start">
              <div className="w-9 h-9 min-w-9 bg-accent text-bg rounded-full flex items-center justify-center font-display font-extrabold text-sm">
                {n}
              </div>
              <div>
                <h4 className="font-bold mb-1">{title}</h4>
                <p className="text-muted text-sm m-0">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Automatizar */}
      <section className="mb-14">
        <h2 className="text-display-md font-extrabold font-display mb-4">📅 Automatizar seus Aportes</h2>
        <p className="text-muted mb-6">
          A melhor forma de investir é aquela que você nem percebe. Programe uma transferência automática no início do mês:
        </p>
        <div className="bg-surface border border-border rounded-card p-6 mb-6">
          <p className="text-muted font-semibold mb-3">Como fazer:</p>
          <ol className="flex flex-col gap-2">
            {[
              'Acesse seu banco via app ou site',
              'Procure por "Transferências Automáticas" ou "Agendadas"',
              'Configure uma transferência de X reais pro seu investimento',
              'Coloque para sair no dia 5 (depois do salário) ou no dia 25 (segunda parcela)',
              'Confirme e pronto — seu dinheiro viaja sozinho todo mês',
            ].map((step, i) => (
              <li key={i} className="text-sm text-muted">
                <strong>{i + 1}.</strong> {step}
              </li>
            ))}
          </ol>
        </div>
        <div className="highlight-box-purple">
          <p className="text-sm m-0">
            <strong className="text-accent">Verdade:</strong> Você não sente falta daquilo que não vê. R$100 automático viram milhares sem você nem notar.
          </p>
        </div>
      </section>

      {/* 4. Metas */}
      <section className="mb-14">
        <h2 className="text-display-md font-extrabold font-display mb-4">🎯 Como Definir Metas de Economia</h2>
        <p className="text-muted mb-6">
          Uma meta sem data é só um sonho. Uma meta com número e prazo é um plano.
        </p>
        <div className="grid gap-4">
          {[
            { emoji: '🎬', title: 'Curto prazo (3 a 6 meses)', examples: 'iPhone novo, viagem, notebook' },
            { emoji: '🏠', title: 'Médio prazo (6 meses a 2 anos)', examples: 'Carro, cursos, mudança de casa' },
            { emoji: '🏠', title: 'Longo prazo (2+ anos)', examples: 'Casa própria, aposentadoria, negócio próprio' },
          ].map(({ emoji, title, examples }) => (
            <div key={title} className="glass-card">
              <span className="text-xl">{emoji}</span>
              <h4 className="font-bold mt-1 mb-0.5">{title}</h4>
              <p className="text-muted text-xs m-0">{examples}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 bg-surface border border-border rounded-card p-5">
          <p className="font-semibold text-sm mb-3">📝 Exercício: Defina suas 3 metas agora</p>
          <ol className="text-sm text-muted space-y-2">
            <li><strong>Curto:</strong> Qual é? Quando quer alcançar? Quanto precisa guardar/mês?</li>
            <li><strong>Médio:</strong> Qual é? Quando quer alcançar? Quanto precisa guardar/mês?</li>
            <li><strong>Longo:</strong> Qual é? Quando quer alcançar? Quanto precisa guardar/mês?</li>
          </ol>
        </div>
      </section>

      <div className="disclaimer mb-8">
        <span>⚠️</span>
        <span>
          Conteúdo educacional. Não constitui recomendação de investimento. Adapte as técnicas para sua realidade pessoal.
        </span>
      </div>

      <Link href="/aprendizados" className="btn-outline">← Voltar</Link>
    </div>
  );
}
