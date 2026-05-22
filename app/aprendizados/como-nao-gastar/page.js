import Link from 'next/link';

export const metadata = {
  title: 'Como Não Gastar | Aprendizados',
  description: 'Entenda os gatilhos emocionais de compra, técnicas para resistir ao consumismo e como diferenciar desejos de necessidades.',
};

export default function ComoNaoGastarPage() {
  return (
    <div className="max-w-3xl mx-auto px-5 py-16">
      <nav className="text-xs text-muted mb-8 flex gap-2" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-accent transition-colors">Início</Link>
        <span>/</span>
        <Link href="/aprendizados" className="hover:text-accent transition-colors">Aprendizados</Link>
        <span>/</span>
        <span className="text-text">Como Não Gastar</span>
      </nav>

      <div className="mb-12">
        <span className="section-label">🎯 Consumo Inteligente</span>
        <h1 className="text-display-xl font-extrabold font-display">Como Não Gastar</h1>
        <p className="text-muted text-lg mt-3">
          O mercado está preparado para te fazer gastar. Aprenda a reconhecer as técnicas e tome controle de suas compras.
        </p>
      </div>

      {/* 1. Gatilhos Emocionais */}
      <section className="mb-14">
        <h2 className="text-display-md font-extrabold font-display mb-4">😤 Gatilhos Emocionais de Consumo</h2>
        <p className="text-muted mb-6">
          Você não compra coisas por necessidade. Compra porque se sente de um jeito. Conhecer seus gatilhos é o primeiro passo.
        </p>
        <div className="grid gap-3">
          {[
            { emoji: '😢', trigger: 'Tristeza/Solidão', action: 'Compra como consolação ("retail therapy")', solution: 'Chame um amigo, faça exercício, ouça música' },
            { emoji: '😤', trigger: 'Raiva/Frustração', action: 'Gasto impulsivo para se descontar', solution: 'Respire fundo, saia para caminhar, espere passar' },
            { emoji: '😎', trigger: 'Busca por validação', action: 'Compra o produto que influencer tem', solution: 'Desative redes sociais, saia de grupos de compras' },
            { emoji: '🎉', trigger: 'Euforia/Vitória', action: '"Mereço uma recompensa!" — e gasta tudo', solution: 'Guarde uma parte como comemorração, invista o resto' },
            { emoji: '⏰', trigger: 'FOMO (Medo de ficar de fora)', action: 'Entra numa liquidação que dura 3 dias', solution: 'Lembre-se: sempre há outra liquidação, sempre há estoque' },
            { emoji: '🎁', trigger: 'Oferta/Desconto', action: 'Compra o que não precisa porque "está barato"', solution: 'Pergunta: eu compraria sem desconto? Se não, ignore.' },
          ].map(({ emoji, trigger, action, solution }) => (
            <div key={trigger} className="bg-surface border border-border rounded-card p-4">
              <div className="flex gap-3 items-start">
                <span className="text-2xl">{emoji}</span>
                <div className="flex-1">
                  <h4 className="font-bold text-sm mb-1">{trigger}</h4>
                  <p className="text-muted text-xs mb-2"><strong>O que acontece:</strong> {action}</p>
                  <p className="text-accent text-xs m-0"><strong>O que fazer:</strong> {solution}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Regra dos 48h */}
      <section className="mb-14">
        <h2 className="text-display-md font-extrabold font-display mb-4">⏰ A Regra dos 48 Horas</h2>
        <p className="text-muted mb-6">
          A regra mais simples e mais eficaz para parar de comprar por impulso:
        </p>
        <div className="highlight-box mb-6 text-center">
          <p className="text-lg font-display font-bold text-accent m-0">
            Se você não quer algo há 48 horas,<br />você provavelmente não precisa.
          </p>
        </div>
        <div className="glass-card">
          <p className="font-semibold text-sm mb-2">Como funciona:</p>
          <ol className="flex flex-col gap-2 text-sm text-muted">
            <li><strong>1.</strong> Você quer algo urgente (roupa, boneco, headset)</li>
            <li><strong>2.</strong> Você add no carrinho mas NÃO compra</li>
            <li><strong>3.</strong> Você espera 48 horas</li>
            <li><strong>4.</strong> Se ainda quer no dia 2, aí você compra</li>
            <li><strong>5.</strong> 90% das vezes, você não quer mais</li>
          </ol>
        </div>
        <div className="mt-6 bg-surface border border-border rounded-card p-5">
          <p className="text-sm text-muted m-0">
            <strong>Resultado:</strong> Você economiza uma média de <span className="text-accent font-bold">R$ 50-200/mês</span> só aplicando essa regra. Em 1 ano: <span className="text-accent font-bold">R$ 600-2400</span> investidos.
          </p>
        </div>
      </section>

      {/* 3. Lista de Desejos vs Necessidades */}
      <section className="mb-14">
        <h2 className="text-display-md font-extrabold font-display mb-4">📋 Desejos vs Necessidades</h2>
        <p className="text-muted mb-6">
          A indústria te ensinou a confundir uma coisa com a outra. Aqui está a verdade:
        </p>
        <div className="grid sm:grid-cols-2 gap-4 mb-6">
          <div className="bg-surface border-t-4 border-blue-400/70 rounded-card p-5">
            <h4 className="font-bold mb-3 flex items-center gap-2">
              <span className="text-xl">✅</span> Necessidade
            </h4>
            <ul className="flex flex-col gap-1.5 text-sm text-muted">
              {[
                'Comida (não qual restau)',
                'Roupa (qualquer uma, não de marca)',
                'Moradia básica',
                'Transporte (não qual carro)',
                'Higiene e saúde',
                'Internet (pra estudar)',
              ].map((item) => (
                <li key={item} className="flex gap-2">
                  <span>•</span> <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-surface border-t-4 border-purple-400/70 rounded-card p-5">
            <h4 className="font-bold mb-3 flex items-center gap-2">
              <span className="text-xl">💜</span> Desejo
            </h4>
            <ul className="flex flex-col gap-1.5 text-sm text-muted">
              {[
                'Roupa de marca/tendência',
                'Restaurante chique',
                'Carro de luxo',
                'Última geração de iPhone',
                'Viagem pra fora',
                'Rolex, bolsa de grife',
              ].map((item) => (
                <li key={item} className="flex gap-2">
                  <span>•</span> <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="highlight-box-purple">
          <p className="text-sm m-0">
            <strong className="text-accent">💡 Verdade desconfortável:</strong> A maioria das pessoas gasta mais em desejos que em necessidades — e chama de necessidade para se sentir melhor.
          </p>
        </div>
      </section>

      {/* 4. Influência Social */}
      <section className="mb-14">
        <h2 className="text-display-md font-extrabold font-display mb-4">📱 Influência Social e Marketing</h2>
        <p className="text-muted mb-6">
          Você é alvo de bilhões em campanhas de marketing. Aqui estão as técnicas mais comuns:
        </p>
        <div className="flex flex-col gap-4">
          {[
            { technique: 'FOMO (Fear of Missing Out)', desc: '"Só hoje! Últimas 3 peças!" Cria urgência fictícia.', defense: 'Se é sempre último, não é raridade.' },
            { technique: 'Validação Social', desc: '"Já compram mais de 50 mil pessoas!" Se outros compram, deve ser bom.', defense: 'Outros comprando não significa ser certo pra você.' },
            { technique: 'Aspiração', desc: 'Influencer usando = você vai ser assim também. "Compre e seja feliz como ela."', defense: 'Influencer ganhou pra anunciar. A vida dela é curada.' },
            { technique: 'Preço Ancorado', desc: 'Mostra preço cheio (falso) e "desconto" (o preço real).', defense: 'Pesquise o histórico de preço (Keepa, CheapShark).' },
            { technique: 'Parcelamento', desc: '"3x sem juros!" Faz você achar barato, mas você paga o triplo.', defense: 'Se não tem dinheiro à vista, não pode comprar.' },
          ].map(({ technique, desc, defense }) => (
            <div key={technique} className="bg-surface border border-border rounded-card p-4">
              <h4 className="font-bold text-sm mb-2">{technique}</h4>
              <p className="text-muted text-xs mb-2">{desc}</p>
              <p className="text-accent text-xs m-0"><strong>Defesa:</strong> {defense}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Estilo de Vida vs Status */}
      <section className="mb-14">
        <h2 className="text-display-md font-extrabold font-display mb-4">💎 Estilo de Vida vs Status</h2>
        <p className="text-muted mb-6">
          A diferença entre os ricos que ficam ricos e os que ficam pobres está aqui:
        </p>
        <div className="grid sm:grid-cols-2 gap-4 mb-6">
          <div className="glass-card">
            <h4 className="font-bold mb-3">🎯 Estilo de Vida</h4>
            <p className="text-muted text-sm m-0">O que você REALMENTE gosta, o que te faz feliz. Pode ser simples e barato: café com amigos, livro, caminhada, séries em casa.</p>
          </div>
          <div className="glass-card">
            <h4 className="font-bold mb-3">👑 Status/Aparência</h4>
            <p className="text-muted text-sm m-0">O que você compra pra outros verem. Roupa de marca, carro caro, hotel chique — não por gostar, mas pra impressionar.</p>
          </div>
        </div>
        <div className="highlight-box mb-6">
          <p className="font-bold text-sm mb-2">Teste: Faça de verdade?</p>
          <p className="text-sm m-0">
            Pergunta a si mesmo: <em>&ldquo;Eu faria/compraria isso se ninguém soubesse?&rdquo;</em> Se a resposta é não, é status. Se é sim, é estilo de vida.
          </p>
        </div>
        <div className="bg-surface border border-border rounded-card p-5">
          <p className="text-muted text-sm mb-2"><strong>A mentalidade dos ricos:</strong></p>
          <p className="text-sm m-0">
            Eles investem em coisas que ninguém vê (educação, saúde, investimentos). Aparência para quem vê (sempre simples). A riqueza deles é silenciosa.
          </p>
        </div>
      </section>

      <div className="disclaimer mb-8">
        <span>⚠️</span>
        <span>
          Ninguém é perfeito. Você VAI gastar em algo desnecessário às vezes. A diferença é estar consciente e manter o controle — não deixar o consumo te controlar.
        </span>
      </div>

      <Link href="/aprendizados" className="btn-outline">← Voltar</Link>
    </div>
  );
}
