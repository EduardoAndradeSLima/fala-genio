import Link from 'next/link';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div>
        <span>Navegação</span>
        <nav aria-label="Navegação do rodapé">
          <Link href="/">Home</Link><Link href="/explorar">Explorar</Link><Link href="/desafios">Desafios</Link><Link href="/videos">Vídeos curtos</Link>
        </nav>
      </div>
      <div className="footer-links"><span>Outros Links</span><Link href="/creditos">Créditos</Link><Link className="footer-quiz" href="/quiz">Quiz</Link></div>
      <Link className="footer-meta footer-privacy" href="/privacidade">Política de Privacidade</Link><small className="footer-meta footer-name">Ciência Delas</small><small className="footer-meta footer-year">2026</small>
    </footer>
  );
}
