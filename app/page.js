import Link from 'next/link';

export const metadata = {
  title: 'FazGrana — Seu futuro começa agora',
  description:
    'Aprenda a investir do zero, de forma simples e acessível. Guia educacional para jovens de 16 a 25 anos.',
};

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden py-24 text-center bg-hero-glow">
        <div className="max-w-5xl mx-auto px-5">
          <span className="inline-flex items-center gap-2 bg-accent/10 border border-accent/30 text-accent text-xs font-bold px-4 py-1.5 rounded-full mb-6">
            🚀 Educação financeira acessível
          </span>
          <h1 className="text-display-xl font-extrabold font-display mb-5">
            Seu futuro começa<br />
            com <span className="text-accent">R$50</span>
          </h1>
          <p className="text-muted text-lg max-w-md mx-auto mb-8">
            Investir não é para ricos. É para quem quer ser rico. Aprenda do zero, no seu ritmo, sem enrolação.
          </p>
          <div className="flex gap-3 justify-center flex-wrap">
            <Link href="/aprendizados" className="btn-primary">
              Explorar conteúdo →
            </Link>
            <Link href="/calculadora" className="btn-outline">
              📊 Calcular meus ganhos
            </Link>
          </div>
        </div>
      </section>

      {/* NÚMEROS */}
      <section className="bg-surface border-y border-border py-10">
        <div className="max-w-5xl mx-auto px-5 grid grid-cols-3 gap-4 text-center">
          {[
            { val: 'R$50', label: 'já é suficiente para começar' },
            { val: '7+', label: 'tipos de investimento explicados' },
            { val: '0', label: 'jargões sem explicação aqui' },
          ].map(({ val, label }) => (
            <div key={label}>
              <div className="font-display font-extrabold text-4xl text-accent">{val}</div>
              <p className="text-muted text-sm mt-1">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* INVESTIMENTOS */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-5">
          <div className="text-center mb-12">
            <span className="section-label">📚 Aprenda conosco</span>
            <h2 className="text-display-lg font-extrabold font-display">Conteúdo rico e acessível</h2>
            <p className="text-muted mt-3 max-w-md mx-auto">
              Investimentos, dicas de economia, livros essenciais e muito mais — tudo explicado de forma simples.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <Link href="/aprendizados/investimentos" className="card flex flex-col no-underline group">
              <span className="text-4xl mb-4 group-hover:scale-110 transition-transform">📈</span>
              <h3 className="font-display font-bold text-lg mb-2">Investimentos</h3>
              <p className="text-muted text-sm flex-1 mb-4">CDB, FII, Ações, Criptomoedas, Tesouro Direto — tudo explicado.</p>
              <span className="text-accent text-sm font-semibold">Explorar →</span>
            </Link>
            <Link href="/aprendizados/como-guardar" className="card flex flex-col no-underline group">
              <span className="text-4xl mb-4 group-hover:scale-110 transition-transform">🏦</span>
              <h3 className="font-display font-bold text-lg mb-2">Como Guardar Dinheiro</h3>
              <p className="text-muted text-sm flex-1 mb-4">Técnicas comprovadas de economia, reserva de emergência e automatização.</p>
              <span className="text-accent text-sm font-semibold">Saiba mais →</span>
            </Link>
            <Link href="/aprendizados/como-nao-gastar" className="card flex flex-col no-underline group">
              <span className="text-4xl mb-4 group-hover:scale-110 transition-transform">🎯</span>
              <h3 className="font-display font-bold text-lg mb-2">Como Não Gastar</h3>
              <p className="text-muted text-sm flex-1 mb-4">Entenda gatilhos emocionais, técnicas práticas e como resistir ao marketing.</p>
              <span className="text-accent text-sm font-semibold">Descubra →</span>
            </Link>
            <Link href="/aprendizados/livros" className="card flex flex-col no-underline group">
              <span className="text-4xl mb-4 group-hover:scale-110 transition-transform">📖</span>
              <h3 className="font-display font-bold text-lg mb-2">Livros Essenciais</h3>
              <p className="text-muted text-sm flex-1 mb-4">Os clássicos que mudaram mentes sobre dinheiro e riqueza.</p>
              <span className="text-accent text-sm font-semibold">Ver livros →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA INVESTIR E GUARDAR */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-5">
          <div className="highlight-box-purple text-center py-16">
            <span className="text-6xl block mb-4">🚀</span>
            <h2 className="text-display-lg font-extrabold font-display mb-4">
              Por que guardar e investir agora?
            </h2>
            <p className="text-muted text-lg max-w-2xl mx-auto mb-6">
              Não é sobre ficar rico rápido. É sobre construir segurança, liberdade e tranquilidade.
              Quem começa cedo consegue coisas que quem espera nunca vai alcançar — tudo através da matemática
              dos juros compostos e da disciplina de guardar.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8">
              <div className="flex-1 bg-accent/10 border border-accent/25 rounded-card p-4">
                <p className="text-xs text-muted font-semibold mb-1">CADA REAL QUE VOCÊ POUPA HOJE</p>
                <p className="font-display font-extrabold text-2xl text-accent">Trabalha para você por 40 anos</p>
              </div>
              <div className="flex-1 bg-accent/10 border border-accent/25 rounded-card p-4">
                <p className="text-xs text-muted font-semibold mb-1">COMEÇAR COM R$50/MÊS</p>
                <p className="font-display font-extrabold text-2xl text-accent">Muda completamente seu futuro</p>
              </div>
            </div>
            <Link href="/aprendizados/investimentos" className="btn-primary mt-8 inline-flex gap-2">
              Explorar tipos de investimento →
            </Link>
          </div>
        </div>
      </section>

      {/* POR QUE COMEÇAR CEDO */}
      <section className="bg-surface border-y border-border py-20">
        <div className="max-w-5xl mx-auto px-5 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="section-label">⏰ Por que começar cedo?</span>
            <h2 className="text-display-lg font-extrabold font-display mt-1 mb-4">
              Tempo é o ingrediente secreto
            </h2>
            <p className="text-muted">
              Quem começa aos 20 com R$100/mês tem muito mais do que quem começa aos 40 com
              R$500/mês. É matemática — não magia.
            </p>
            <div className="highlight-box mt-5">
              <p className="text-sm m-0">
                <strong className="text-accent">Exemplo real:</strong> R$200/mês por 20 anos com Selic
                de 11% a.a. = mais de{' '}
                <strong>R$180.000</strong>
              </p>
            </div>
            <Link href="/calculadora" className="btn-primary mt-6 inline-flex">
              Calcular o meu futuro →
            </Link>
          </div>
          <div className="flex flex-col gap-4">
            {[
              { emoji: '🎓', title: 'Juros compostos trabalham por você', desc: 'Com o tempo, seus rendimentos rendem mais rendimentos.' },
              { emoji: '🛡️', title: 'Proteção contra imprevistos', desc: 'Uma reserva de emergência te dá tranquilidade real.' },
              { emoji: '🎯', title: 'Liberdade de escolha', desc: 'Dinheiro guardado = mais opções no futuro.' },
            ].map(({ emoji, title, desc }) => (
              <div key={title} className="glass-card flex gap-4 items-start">
                <span className="text-2xl">{emoji}</span>
                <div>
                  <h4 className="font-bold text-sm mb-1">{title}</h4>
                  <p className="text-muted text-xs m-0">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA CALCULADORA */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-5 text-center">
          <div className="highlight-box-purple max-w-xl mx-auto py-12 px-8">
            <span className="text-5xl block mb-4">📊</span>
            <h2 className="text-display-lg font-extrabold font-display mb-3">
              Veja quanto seu dinheiro pode render
            </h2>
            <p className="text-muted">
              Use nossa calculadora de juros compostos e simule diferentes cenários. Gratuito e sem cadastro.
            </p>
            <Link href="/calculadora" className="btn-primary mt-6 inline-flex">
              Abrir Calculadora →
            </Link>
          </div>
        </div>
      </section>

      {/* DISCLAIMER */}
      <div className="max-w-5xl mx-auto px-5 pb-8">
        <div className="disclaimer">
          <span>⚠️</span>
          <span>
            Este blog é educacional e não constitui recomendação de investimento. Consulte um profissional
            certificado antes de tomar decisões financeiras.
          </span>
        </div>
      </div>
    </>
  );
}
