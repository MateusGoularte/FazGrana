import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-border py-10 px-5 text-center">
      <div className="max-w-5xl mx-auto">
        <div className="font-display font-extrabold text-lg text-text mb-1">
          💸 Faz<span className="text-accent">Grana</span>
        </div>
        <nav className="flex gap-6 justify-center my-4 flex-wrap" aria-label="Links do rodapé">
          <Link href="/aprendizados" className="text-muted text-sm hover:text-accent transition-colors">
            Aprendizados
          </Link>
          <Link href="/calculadora" className="text-muted text-sm hover:text-accent transition-colors">
            Calculadora
          </Link>
        </nav>
        <p className="text-muted text-xs">Feito como atividade de extensão — UNIP 2026 / Integrantes do Grupo: Mateus Alves Goularte, Leonardo Brito Molina, Kevin Souza, João Vitor de Melo Miranda - Turma S
        </p>
        <p className="text-muted text-xs mt-1">Conteúdo educacional. Não é recomendação de investimento.</p>
      </div>
    </footer>
  );
}
