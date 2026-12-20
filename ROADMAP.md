# Fala, Gênio — checklist de produto e engenharia

Base inicial revisada em `9351383`. A meta da v1 é permitir que um estudante escolha um assunto, aprenda, pratique e retome o estudo com dados confiáveis. A primeira publicação deve ser reproduzível e recuperável.

## Como usar

Cada ID corresponde a uma entrega que pode virar issue. Abra um PR por mudança verificável e cite o ID. Marque a caixa quando o critério descrito passar. Registre o teste, o PR ou a captura na própria linha. Se a entrega afetar dados, descreva a compatibilidade, a migração e a reversão. Use o modelo de revisão no fim deste arquivo.

As prioridades e a sequência são propostas. P0 reúne correções que afetam a confiança nos dados ou o funcionamento em produção. P1 cobre a validação do MVP. P2 reúne evoluções após observar o uso. Itens de verificação ficam abertos até existir evidência, inclusive quando o código já está presente.

## Base implementada

- [x] B01 — Alternar Estudar e Conversar, abrir tutores e filtrar por área. Ver [catálogo](components/study/catalog.tsx).
- [x] B02 — Usar barra lateral, navegação móvel, temas persistentes e movimento reduzido.
- [x] B03 — Conversar com quatro figuras históricas e quatro tutores por matéria. Ver [personagens](data/scientists.ts) e [matérias](data/study-topics.ts).
- [x] B04 — Receber texto em streaming via Groq, renderizar Markdown e fórmulas, alternar Explicar e Quiz e reiniciar por modo.
- [x] B05 — Enviar até 15 mensagens recentes com os papéis preservados. Validar 500 caracteres por mensagem do aluno e limitar solicitações por IP. Ver [API](server/chat.ts).
- [x] B06 — Manter cache local e sincronizar histórico e progresso por sessão anônima via Votrix e Duraxis. Ver [sincronização](lib/study-sync.ts).
- [x] B07 — Buscar, combinar filtros e consultar perfis, linhas do tempo e fontes de 12 cientistas.
- [x] B08 — Iniciar, retomar e corrigir desafios com XP, sequência e atividade. Ver [progresso](lib/progress.ts).
- [x] B09 — Reproduzir seis vídeos com legendas, controles, curtidas, comentários e salvamento por sessão.
- [x] B10 — Editar perfil e preferências locais, consultar créditos e privacidade e encerrar sessão.
- [x] B11 — Iniciar frontend e API com `npm run dev:local`. Ver [inicializador](server/dev-local.mjs).
- [x] B12 — Executar a suíte de referência. Foram 16 testes em seis arquivos na revisão desta base.

## Ciclo 1 · P0 · Progresso confiável

11/11 tarefas verificadas. O dia segue Brasília e a semana começa na segunda. A conclusão pessoal concede o XP integral uma vez por desafio, com nova recompensa na data em que ele voltar como missão diária. O ranking usa XP proporcional aos acertos, arredondado para o inteiro mais próximo. Só contam envios recebidos pelo servidor no dia da conclusão. A adesão é voluntária e os empates seguem a ordem dos pseudônimos semanais.

Testes com relógio controlado em tests/cycle.test.ts. Evidência atual em [Desafios](components/features/challenges-client.tsx), [Home](components/features/study-home.tsx) e [Quiz](components/features/quiz-client.tsx).

- [x] FG-001 — Definir o fuso do dia de estudo e calcular uma missão por data. Home e Desafios devem apontar para o mesmo ID e mudar juntos à meia-noite. Evidência — lib/study-day.ts e tests/cycle.test.ts.
- [x] FG-002 — Substituir o prazo fixo pelo tempo real restante. Atualizar após suspensão da aba, mudança de dia e retorno ao app. Evidência — useStudyDay, pageshow, visibilitychange e teste da virada.
- [x] FG-003 — Derivar título, tempo, quantidade de questões, XP, botão e barra do mesmo estado. Uma conclusão deve mostrar 100% e permitir refazer. Evidência — tests/cycle.test.ts.
- [x] FG-004 — Remover as posições fictícias de Ana e Rafael. Enquanto faltar classificação coletiva, mostrar somente a atividade pessoal e explicar quando haverá ranking. Evidência — components/features/challenges-client.tsx sem posições de exemplo.
- [x] FG-005 — Definir recompensa quando uma missão volta em outro dia. Distinguir primeira conclusão, revisão e repetição no mesmo dia sem duplicar XP. Evidência — tests/cycle.test.ts.
- [x] FG-006 — Salvar pergunta, seleção, confirmação e pontuação após cada etapa. Recarregar antes e depois de confirmar, voltar e avançar sem perder nem duplicar acertos. Evidência — Chrome móvel com recarga antes e depois de confirmar e retorno à pergunta anterior.
- [x] FG-007 — Garantir que uma revisão ou nova tentativa não sobrescreva uma conclusão anterior nem deixe uma tentativa presa em Continuar. Evidência — tests/cycle.test.ts.
- [x] FG-008 — Recalcular sequência e gráfico ao abrir o site após um dia perdido ou uma nova semana, mesmo sem concluir outra atividade. Evidência — tests/cycle.test.ts.
- [x] FG-009 — Testar duas abas concluindo juntas, envio repetido e retorno offline. XP e conclusão devem ser contabilizados uma vez. Evidência — Chrome 390 × 844, duas abas offline, reconexão e 120 XP contabilizados uma vez.
- [x] FG-010 — Para ranking público, calcular recompensa e semana no servidor a partir de respostas validadas. Hoje o cliente informa o progresso. Evidência — tests/study-api.test.ts, XP adulterado ignorado e pontuação calculada pelos acertos.
- [x] FG-011 — Com FG-010, implementar classificação semanal real com pseudônimos, participação voluntária, desempate definido e estado vazio. Se ficar para depois da v1, manter FG-004. Evidência — teste Votrix de adesão e saída, Chrome com classificação real.

## Ciclo 2 · P0 · Conversa e quiz com IA

### Relatório de contexto · FG-012 a FG-014

- Execute `npm test -- tests/conversation.test.ts` para validar a montagem das mensagens. Os testes simulam a Groq e conferem os papéis e o contexto enviado.
- Execute `npm run eval:chat` manualmente com GROQ_API_KEY para revisar 15 diálogos sintéticos com openai/gpt-oss-20b. Consome cota. Se houver HTTP 429, aguarde a renovação e use o índice de retomada exibido pelo comando. Os casos e critérios estão em [conversation-cases.ts](tests/conversation-cases.ts) e [evaluate-chat.mjs](scripts/evaluate-chat.mjs).
- Na primeira rodada, os oito tutores responderam ao aceite com um exemplo relacionado. Katherine corrigiu a metade de 12, Matemática reconheceu o 6 e Português mudou para o plano de revisão. Machado se apresentou em primeira pessoa e aceitou a recusa do exemplo.
- Pendências editoriais em FG-015 e FG-016: revisar atribuição de exemplos literários, a analogia da escada de DNA, a diferença entre distância e deslocamento e a extensão das respostas de Tecnologia. A avaliação verifica continuidade, sem certificar exatidão geral.
- No caso da janela de contexto, Matemática pediu o número novamente, mas inicialmente negou que tivesse sido informado. Após o ajuste, a repetição do caso reconheceu o limite de contexto e solicitou o número original. A API recebe no máximo 15 mensagens e reduz a janela em pares quando o JSON ultrapassa 62.000 bytes.


- [x] FG-012 — Montar casos reproduzíveis para os oito tutores. Cobrir apresentação, aceitação, recusa, resposta numérica, dúvida e mudança de assunto com mensagens curtas iguais em contextos diferentes. Evidência — tests/conversation.test.ts, 56 casos de envio de contexto nos oito tutores.
- [x] FG-013 — Avaliar respostas reais da Groq junto aos testes com provedor simulado. Registrar modelo, contexto sintético e resultado esperado sem exigir texto literal. Evidência — scripts/evaluate-chat.mjs, avaliação com openai/gpt-oss-20b descrita abaixo.
- [x] FG-014 — Testar o limite de 15 mensagens, retomada após recarga e referências a informações antigas. Quando faltar contexto, pedir a informação necessária sem inventar. Evidência — tests/conversation.test.ts, persistência e retomada sintética, e execução real de npm run eval:chat -- 14 com pedido para repetir o número.
- [ ] FG-015 — Testar cada personagem em primeira pessoa. Corrigir falsa autoria, citações inventadas, anacronismos e confusão entre biografia, narrador e interpretação.
- [ ] FG-016 — Verificar cálculos, unidades, fórmulas e analogias em exemplos de cada matéria. Criar regressões para erros encontrados.
- [ ] FG-017 — Separar o estado do quiz da redação da IA. Hoje a interface procura “Placar final” e “Pergunta N/3” no texto. Exigir dados validados de rodada, questão e conclusão.
- [ ] FG-018 — Validar quatro alternativas distintas e uma correta antes de exibir a questão. Manter o gabarito no servidor até a confirmação.
- [ ] FG-019 — Calcular o placar no servidor. Aceitar letra ou texto inequívoco, tratar dúvida sem pontuar e fechar exatamente após três respostas válidas.
- [ ] FG-020 — Persistir uma rodada em andamento. Testar interrupção, troca de modo, recarga, repetição de envio e novo quiz sem misturar placares.
- [ ] FG-021 — Testar ausência de chave, cota esgotada, timeout, stream interrompido e resposta vazia. Permitir repetir ou descartar a mensagem pendente sem apagar a conversa.
- [ ] FG-022 — Cancelar a geração pelo chat e propagar o cancelamento até a Groq. Conferir o resultado após navegar para outro tutor.
- [ ] FG-023 — Avaliar respostas inadequadas para estudantes, pedidos de dados pessoais, temas sensíveis e instruções que tentem alterar as regras do tutor. Documentar casos de teste e comportamento esperado.

## Ciclo 3 · P0 · Dados, disponibilidade e privacidade

- [ ] FG-024 — Encerrar Next e Votrix de forma coordenada no Windows e Linux. Reiniciar três vezes e comprovar liberação do diretório Duraxis após uma saída normal.
- [ ] FG-025 — Documentar e ensaiar recuperação de trava abandonada com cópia de teste. Verificar máquina, processo e exclusividade. Recusar a recuperação com proprietário ativo ou incerto.
- [ ] FG-026 — Exibir estado de sincronização e última gravação confirmada. Uma indisponibilidade da API deve permitir identificar dados que só existem no navegador.
- [ ] FG-027 — Reconciliar alterações conflitantes por conversa e atividade. Provar que relógios divergentes e duas abas não descartam uma atualização mais recente.
- [ ] FG-028 — Testar importação de dados legados, JSON inválido, armazenamento bloqueado, limite de espaço e histórico acima de 100 mensagens ou 96 KiB por modo.
- [ ] FG-029 — Testar saída, exclusão e expiração com gravações em trânsito. Uma sessão nova deve começar vazia e a antiga não pode recuperar acesso.
- [ ] FG-030 — Definir retenção e limpeza de sessões abandonadas, inclusive cópias de segurança. Validar remoção em uma base de teste.
- [ ] FG-031 — Testar isolamento entre sessões, cookies seguros em HTTPS, origem das escritas, limites de corpo e rejeição de requisições diretas sem segredo na API externa.
- [ ] FG-032 — Confirmar o IP confiável no proxy de produção. Testar o limite por IP, o retorno 429, o desbloqueio e o efeito de uma rede escolar compartilhada.
- [ ] FG-033 — Limitar custo total, concorrência e chamadas por sessão. Medir carga antes de definir limites e exibir uma mensagem útil quando a cota acabar.
- [ ] FG-034 — Revisar o fluxo de dados de estudantes, inclusive menores, com responsável por privacidade. Explicar Groq, analytics, retenção, exclusão e limites da sessão anônima.
- [ ] FG-035 — Comprovar que logs, analytics, capturas e respostas de erro excluem chaves, cookies, perguntas e respostas privadas.

## Ciclo 4 · P1 · Experiência de estudo e conteúdo

- [ ] FG-036 — Validar com estudantes se conseguem iniciar uma atividade em até cinco segundos. Medir Estudar e Conversar separadamente.
- [ ] FG-037 — Exibir a próxima ação na Home a partir do histórico real. Testar primeiro acesso, atividade interrompida e tudo concluído.
- [ ] FG-038 — Ampliar recomendações além da coleção de ciência e distinguir o acervo histórico dos tutores gerais. Cada matéria deve ter uma entrada clara para estudo e prática.
- [ ] FG-039 — Garantir que cada atalho abra o tutor e modo corretos uma única vez, inclusive ao voltar pelo navegador e atualizar a URL.
- [ ] FG-040 — Testar filtros combinados, acentos, ordenação, nenhum resultado, limpar filtros, links diretos e retorno do perfil preservando a busca.
- [ ] FG-041 — Revisar os perfis, exercícios e vídeos por matéria. Conferir fontes, datas, atribuições, alternativas, explicações e dificuldade com revisor identificado.
- [ ] FG-042 — Conferir licenças, créditos, origem de avatares e textos alternativos. Registrar a fonte de cada mídia e corrigir links quebrados.
- [ ] FG-043 — Verificar todas as categorias de vídeos, inclusive as vazias. Uma categoria vazia deve mostrar estado próprio em vez de continuar o vídeo anterior.
- [ ] FG-044 — Testar reprodução, bloqueio de autoplay, toque, teclado, legendas, avanço na barra, erro de mídia e troca de vídeo durante o carregamento.
- [ ] FG-045 — Conferir se o link compartilhado abre o vídeo exato. Testar compartilhamento nativo, cópia alternativa e permissão recusada.
- [ ] FG-046 — Criar acesso direto aos itens salvos. Curtir, salvar, remover e recarregar deve preservar a lista e os contadores da sessão.
- [ ] FG-047 — Explicar a visibilidade dos comentários e contadores. Se forem públicos, exigir moderação, denúncia, remoção e proteção contra abuso antes de habilitar.
- [ ] FG-048 — Revisar fórmulas longas, listas, código e links no chat. Permitir ler mensagens antigas sem que a rolagem automática interrompa a leitura.
- [ ] FG-049 — Garantir acesso por teclado às ações, foco visível, fechamento com Esc, retorno do foco e anúncios de erros, resultados e respostas completas.
- [ ] FG-050 — Verificar contraste, zoom de 200%, leitores de tela, legendas e movimento reduzido nos dois temas. Corrigir falhas e registrar nova verificação.
- [ ] FG-051 — Conferir todas as rotas em 390 × 844, tablet, 1440 × 900 e 1536 × 1024. Incluir teclado virtual, textos longos, barra expandida e rotação.
- [ ] FG-052 — Testar Chrome, Firefox e Safari móvel. Corrigir diferenças de navegação, vídeo, cookies e altura útil do chat.

## Ciclo 5 · P0/P1 · Publicação e operação

Começar a infraestrutura em paralelo ao primeiro ciclo. O push no GitHub comprova a versão do código. O ambiente publicado precisa de verificação própria.

- [ ] FG-053 — Atualizar o README com instalação limpa, versão de Node, configuração da Groq, `npm run dev:local`, portas 3296 e 3101 e diagnóstico de falhas.
- [ ] FG-054 — Configurar CI para instalação pelo lockfile, lint, tipos, testes e build. Bloquear integração se uma verificação falhar.
- [ ] FG-055 — Executar varredura de segredos e dependências no CI. Garantir que banco, arquivos locais e capturas privadas fiquem fora da publicação.
- [ ] FG-056 — Automatizar testes de navegador dos caminhos principais. Incluir navegação, filtros, chat, quiz, desafio, vídeos, preferências, recarga e falhas de rede.
- [ ] FG-057 — Publicar Votrix em uma instância Node com HTTPS e volume persistente para Duraxis. Verificar saúde e persistência após reinício e troca de versão.
- [ ] FG-058 — Conectar a Vercel à API externa. Configurar URL e segredo compartilhado e manter a chave da Groq no serviço da API. Separar desenvolvimento, prévia e produção.
- [ ] FG-059 — Medir tempo até o primeiro texto da IA, tempo total, erros, cota, CPU e disco em uso normal e em pico. Definir limites de alerta com base nos resultados.
- [ ] FG-060 — Verificar imagens, tamanho do JavaScript e tráfego de vídeos em rede móvel. Medir quantas leituras de histórico a vitrine dispara por visita e reduzir as desnecessárias.
- [ ] FG-061 — Configurar backup e restaurar uma cópia em ambiente isolado. Conferir conversas, XP e integridade, registrar tempo de recuperação e perda máxima aceitável.
- [ ] FG-062 — Ensaiar reversão de frontend, API e mudanças de armazenamento. Registrar a versão anterior e quem executa a recuperação.
- [ ] FG-063 — Confirmar endereço público, HTTPS, título, favicon, prévia social, páginas de erro e acesso direto às rotas. Evitar indexação de conteúdo pessoal.
- [ ] FG-064 — Verificar Analytics em produção. Medir início do estudo, primeira resposta, conclusão do quiz e retorno sem coletar conteúdo das mensagens.
- [ ] FG-065 — Criar canal para comunicar erro de conteúdo, falha técnica ou resposta inadequada. Validar o recebimento com um relato de teste.
- [ ] FG-066 — Executar um teste completo na URL pública em celular e desktop. Verificar Groq real, relatório de progresso, recarga, duas sessões isoladas e ausência de erros no console.
- [ ] FG-067 — Registrar versão publicada, verificações, limitações conhecidas e resultado do piloto. Decidir liberação ou correção com base nas evidências.

## Decisões de produto

Registrar cada decisão com contexto, escolha e consequências. As opções abaixo são propostas para discussão.

- [ ] D01 — Definir público e matérias do piloto. Proposta inicial de ensino médio em português brasileiro.
- [ ] D02 — Definir o que vale XP e mantém a sequência. Decidir se quiz de IA, vídeo e revisão entram no cálculo.
- [ ] D03 — Escolher ranking coletivo ou apenas progresso pessoal na estreia. Vincular a decisão a FG-004, FG-010 e FG-011.
- [ ] D04 — Confirmar se a sessão anônima atende à v1 ou se a recuperação entre dispositivos é indispensável.
- [ ] D05 — Escolher comentários privados ou comunidade moderada. Definir visibilidade dos nomes e das atividades.
- [ ] D06 — Definir orçamento da Groq, volume de acessos esperado e estratégia para esgotamento da cota.
- [ ] D07 — Definir como avaliar o piloto. Registrar metas de primeira resposta, conclusão, retorno e qualidade didática antes de iniciar.

## P2 · Pós-validação

- [ ] FG-068 — Ouvir respostas com controles de pausa, retomada, velocidade e interrupção. Identificar a voz como sintética.
- [ ] FG-069 — Conversar por voz com permissão explícita de microfone, transcrição revisável e encerramento claro da captura.
- [ ] FG-070 — Gerar card de fala ou placar com prévia, seleção do trecho, marca, link e opção de baixar ou compartilhar.
- [ ] FG-071 — Enviar foto de exercício com validação de tamanho, orientação, recorte, remoção de metadados e confirmação antes do envio.
- [ ] FG-072 — Conferir suporte visual do modelo escolhido. Mostrar a leitura da questão para correção e explicar a resolução em etapas, com pistas antes do resultado.
- [ ] FG-073 — Se aprovado em D04, vincular sessão a conta e recuperar em outro dispositivo sem perder histórico nem duplicar XP.
- [ ] FG-074 — Criar trilhas por objetivo e revisão de erros. Medir aprendizagem em nova tentativa antes de ampliar o catálogo.
- [ ] FG-075 — Ampliar o elenco e o acervo com revisão editorial, testes de voz de cada personagem e cobertura equilibrada das matérias.

## Modelo de revisão por entrega

Inspirado no processo do Duraxis. Copiar para a descrição da issue ou do PR.

- **ID e objetivo** — qual problema do estudante ou da operação será resolvido?
- **Escopo** — quais telas, serviços e dados mudam? De quais IDs depende?
- **Aceite** — qual ação reproduz o problema e qual resultado comprova a correção?
- **Compatibilidade** — o que acontece com sessões antigas, conversas, XP e clientes anteriores?
- **Verificação** — incluir teste de regressão, comandos executados e resultados. Para UI, anexar capturas nos dois temas. Para persistência, demonstrar reinício e recuperação.
- **Operação** — registrar mudanças de configuração, custo, riscos, sinais de falha e reversão aplicáveis.
- **Fechamento** — atualizar a caixa, vincular o commit ou PR e registrar o que ficou pendente.
