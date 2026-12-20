import { SiteFooter } from '@/components/site/site-footer';
import { SiteHeader } from '@/components/site/site-header';

export default function PrivacyPage() {
  return (
    <main>
      <SiteHeader />
      <article className="page-shell legal-shell">
        <span className="eyebrow">Última atualização: dezembro de 2026</span>
        <h1>Política de Privacidade</h1>
        <p>O Fala, Gênio foi projetado para funcionar com o mínimo de dados possível.</p>
        <section><h2>Conversas com IA</h2><p>Ao enviar uma pergunta, as mensagens recentes desse modo de conversa são enviadas à Groq para gerar a resposta. Evite incluir dados pessoais. O histórico recente é salvo neste navegador e no servidor, com até 100 mensagens ou 96 KiB por modo e tutor. Para apagá-lo, abra o chat e escolha “Reiniciar conversa”.</p></section>
        <section><h2>Dados da conta</h2><p>Na publicação pública, o perfil é local e não exige conta. Quando o site é acessado em um ambiente autenticado compatível, o provedor de hospedagem pode informar nome e e-mail somente para exibição e controle da sessão. O Fala, Gênio não armazena esses dados em banco próprio.</p></section>
        <section><h2>Dados da sessão</h2><p>Progresso, XP, respostas, curtidas, vídeos salvos, comentários, nome de exibição, avatar e preferências ficam no armazenamento local do navegador. O servidor também salva progresso, XP, respostas, curtidas, vídeos salvos e comentários. Um cookie identifica a sessão anônima. Dados anteriores deste navegador são sincronizados quando você abre a plataforma.</p></section>
        <section><h2>Ranking semanal</h2><p>O servidor usa as respostas enviadas para calcular seus pontos. Se você participar, outros estudantes verão sua pontuação com um pseudônimo semanal. Você pode sair do ranking em Desafios. Encerrar a sessão apaga o registro de classificação.</p></section>
        <section><h2>Como apagar os dados</h2><p>Use “Zerar todo o progresso” nas configurações da plataforma. Na publicação pública, “Sair da conta” também remove o perfil local e apaga o progresso e as conversas dos registros ativos da sessão no servidor e no navegador.</p></section>
        <section><h2>Mídias e fontes externas</h2><p>Os retratos são servidos localmente. Links para instituições científicas e para o Wikimedia Commons só são acessados quando você decide abri-los.</p></section>
        <section><h2>Estatísticas</h2><p>Na produção da Vercel, usamos Web Analytics para medir visitas às páginas. Não enviamos o conteúdo das conversas como evento de análise.</p></section>
      </article>
      <SiteFooter />
    </main>
  );
}
