# Fala, Gênio

[Checklist de produto e engenharia](ROADMAP.md)

Plataforma educacional em português para aprender diferentes matérias com tutores de IA, quizzes e desafios com XP.

## Executar localmente

Use Node.js 24.15 ou superior. Instale as dependências e inicie a API Votrix em um terminal.

```bash
npm install
npm run api
```

Em outro terminal, execute `npm run dev` e abra `http://localhost:3000`. O Next.js encaminha as requisições para a API em `http://127.0.0.1:3101`. Reinicie a API após configurar a Groq.

O Duraxis precisa de uma única instância Node com disco persistente. Defina `DURAXIS_DATA_DIR` para apontar ao volume (padrão local `.study-data`). Em produção, execute `npm run api` com `FALA_GENIO_API_HOST=0.0.0.0`, configure `FALA_GENIO_API_PORT` e publique o serviço atrás de HTTPS. Defina o mesmo segredo aleatório de pelo menos 32 caracteres em `FALA_GENIO_API_SECRET` nos dois servidores. No Next.js, defina `FALA_GENIO_API_URL` com a origem HTTPS da API. Mantenha `GROQ_API_KEY` na API. A publicação somente do frontend na Vercel exige esse serviço externo.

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
- Progresso e conversas no Duraxis por sessão anônima, com cache local e importação dos registros anteriores. Cada modo guarda até 100 mensagens recentes ou 96 KiB. O cookie de sessão é necessário para recuperar os dados do servidor.

## Observações

Perfil e preferências ficam no navegador. O progresso é informado pelo cliente e serve para acompanhamento pessoal.
