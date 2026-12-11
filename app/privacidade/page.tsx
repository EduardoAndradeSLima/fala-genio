import { SiteFooter } from '@/components/site/site-footer';
import { SiteHeader } from '@/components/site/site-header';

export default function PrivacyPage() {
  return (
    <main>
      <SiteHeader />
      <article className="page-shell legal-shell">
        <span className="eyebrow">Última atualização: dezembro de 2026</span>
        <h1>Política de Privacidade</h1>
        <p>O Ciência Delas foi projetado para funcionar com o mínimo de dados possível.</p>
        <section><h2>Conversas com IA</h2><p>Ao enviar uma pergunta, as mensagens recentes desse modo de conversa são enviadas à Groq para gerar a resposta. Evite incluir dados pessoais. O histórico fica salvo neste navegador. Para apagá-lo, abra o chat da cientista e escolha “Reiniciar conversa”.</p></section>
        <section><h2>Dados da conta</h2><p>Na publicação pública, o perfil é local e não exige conta. Quando o site é acessado em um ambiente autenticado compatível, o provedor de hospedagem pode informar nome e e-mail somente para exibição e controle da sessão. O Ciência Delas não armazena esses dados em banco próprio.</p></section>
        <section><h2>Dados armazenados no navegador</h2><p>Progresso, XP, respostas, curtidas, vídeos salvos, comentários, nome de exibição, avatar e preferências ficam no armazenamento local do navegador. Esses dados permanecem no dispositivo atual e não são enviados a terceiros pela aplicação.</p></section>
        <section><h2>Como apagar os dados</h2><p>Use “Zerar todo o progresso” nas configurações da plataforma. Na publicação pública, “Sair da conta” também remove o perfil e o progresso locais deste dispositivo.</p></section>
        <section><h2>Mídias e fontes externas</h2><p>Os retratos são servidos localmente. Links para instituições científicas e para o Wikimedia Commons só são acessados quando você decide abri-los.</p></section>
      </article>
      <SiteFooter />
    </main>
  );
}
