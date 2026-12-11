# Fala, Gênio

Plataforma educacional em português para aprender diferentes matérias com tutores de IA, quizzes e desafios com XP.

## Executar localmente

Requisitos: Node.js 22 ou superior.

```bash
npm install
npm run dev
```

A aplicação ficará disponível em `http://localhost:3000`.

Para ativar as conversas, crie uma chave no [console da Groq](https://console.groq.com/keys), copie `.env.example` para `.env.local`, preencha `GROQ_API_KEY` e reinicie o servidor. Na hospedagem, defina a mesma variável como segredo e gere um novo deploy. O chat usa o SDK oficial `groq-sdk` com `openai/gpt-oss-20b`. Os limites gratuitos dependem da organização da Groq. A aplicação também limita cada IP a 20 requisições por minuto em cada instância do servidor.

## Verificações

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

## Funcionalidades

- Home com seleção por matéria e chats de Matemática, Língua Portuguesa, História, Tecnologia, Física e Química e Biologia. Cada modo de explicação ou quiz mantém seu histórico no navegador.
- Acervo em `/acervo` com destaques, atalhos e progresso persistido.
- Explorar com busca, filtros combináveis, ordenação, retratos licenciados e perfis completos de 12 cientistas.
- Desafios em cinco categorias, retomada da pergunta exata, explicações, resultado e recompensa em XP.
- Feed com seis minidocumentários editoriais locais, legendas em português, controles, curtidas, comentários e itens salvos.
- Menu de conta com avatar, edição de perfil, configurações de acessibilidade e saída real da sessão hospedada.
- Páginas públicas de créditos, fontes científicas e política de privacidade.
- Persistência versionada em `localStorage`, isolada em uma camada de repositório.

## Observações

Na publicação pública, perfil, preferências e progresso ficam armazenados no navegador atual. Em ambiente autenticado compatível, a identidade e a saída podem usar a sessão da hospedagem.
