# magIA 2.0 — Plano de execução em quatro etapas

Documento de continuidade do projeto. Este arquivo é a referência operacional entre conversas; atualizar o status aqui ao concluir cada etapa.

## Objetivo

Evoluir a interface real da magIA preservando sua plataforma educativa, os conteúdos válidos e as funcionalidades existentes. A referência do cérebro holográfico enviado pelo usuário é específica do quiz de Inteligência Artificial. As referências futuristas adicionais orientam a qualidade visual geral (fundos, iluminação, cartões, animações e relatórios), não substituem o projeto nem autorizam criar um aplicativo diferente.

## Regras que não podem ser alteradas

1. Não substituir o projeto por uma landing page ou protótipo visual.
2. O cérebro holográfico e a personagem/companheira de IA pertencem somente à investigação de Inteligência Artificial.
3. Bullying e Identidade recebem o mesmo nível de acabamento visual, mas não recebem a personagem de IA.
4. Preservar o Magnetor e integrar sua presença sem removê-lo ou torná-lo um enfeite desconectado.
5. Perguntas, feedback, pontuação, explicações, pesquisas e fontes devem continuar funcionais e coerentes.
6. Não usar imagens estáticas como substituto de animações funcionais.
7. Alterar os componentes e estilos de origem; não empilhar remendos, duplicar renderizadores ou depender de MutationObserver para inserir partes da interface.
8. Não declarar concluído por causa de commit ou merge: a versão precisa estar publicada e conferida no site real, em desktop e celular.
9. Atualizar o Service Worker/cache junto com os arquivos de produção.
10. Manter mudanças em quatro etapas, com status e evidências atualizados neste documento.

## Inventário técnico auditado na main (14/12/2026)

Repositório: `walysonfelipenascimento-gif/magIA`  
Branch de produção: `main`  
Arquivos de aplicação identificados: `index.html`, `app.js`, `styles.css`, `sw.js`, `manifest.webmanifest`, `assets/icon.svg`, `README.md`.

### Estrutura atual

- Aplicação estática em HTML/CSS/JavaScript, sem framework de interface aparente.
- `index.html` concentra a página inicial, navegação, áreas Explorar/Sobre/Fontes e os diálogos de quiz e perfil.
- `app.js` contém os dados dos quizzes, o fluxo de perfil, renderização e eventos.
- `styles.css` contém a identidade global e os estilos dos quizzes.
- `sw.js` faz cache do shell da aplicação; cache observado na auditoria: `magia-shell-v6`.
- `manifest.webmanifest` configura a experiência instalável/PWA.

### Fluxo de quiz encontrado

- `openQuiz(id)` seleciona o quiz e abre o diálogo.
- A investigação de IA usa fluxo próprio: `renderIAIntro()`, `renderIAQuestion()` e `renderIAResult()`.
- O conjunto específico `iaQuestions` possui oito etapas, com contexto, pergunta, alternativas, resposta correta, explicação e curiosidade.
- O relatório da IA calcula pontuação e apresenta explicações e links de fontes definidos em `iaSources`.
- Bullying e Identidade usam o fluxo genérico `renderQuestion()` e `renderResult()`.
- Foi encontrada uma segunda definição de perguntas de IA dentro de `quizSets.ia` (três perguntas), enquanto a rota especial da IA usa `iaQuestions`. Isso é duplicação de fonte de verdade e deve ser resolvido com cuidado na etapa de arquitetura/refatoração, sem perder conteúdo.
- O fluxo genérico atual também chama `mentorMarkup()`; isso conflita com a decisão do projeto de reservar a personagem de IA ao quiz de Inteligência Artificial. Corrigir na etapa de refatoração dos quizzes não-IA.
- A marcação da personagem é atualmente SVG inline com animações CSS; ainda não equivale ao cérebro holográfico central da referência do usuário. O cérebro da tela de apresentação e sua composição visual precisam ser construídos como parte real da interface da investigação de IA.

### Pontos de atenção encontrados

1. A interface da IA já possui um caminho de renderização separado, o que permite construir a experiência holográfica sem contaminar os outros quizzes.
2. Há lógica e dados redundantes para o quiz de IA; estabelecer uma única fonte de dados antes de reformular as perguntas.
3. A personagem aparece também no fluxo genérico; separar os componentes por tipo de quiz.
4. `styles.css` cresceu por acréscimos sucessivos: auditoria encontrou múltiplos blocos media repetidos e seletores de redesign repetidos. Consolidar regras ao modificar a arquitetura, evitando mais sobrescritas no final do arquivo.
5. A aplicação depende do cache PWA; qualquer release deve mudar a versão do cache e validar atualização em navegador já utilizado.
6. O repositório não apresentou suíte de testes automatizados no inventário. Planejar validação de sintaxe, fluxos funcionais e inspeção visual real.

### Situação de publicação observada na auditoria

O Render informou como LIVE o deploy `dep-dcg2l9bncjis73elho4g`, associado ao commit `09a90b340689240bb8824e058d0c4a40bb014e19`. Isso confirma a publicação da versão técnica anterior, não a conclusão do redesign magIA 2.0.

## Execução em quatro etapas

### ETAPA 1 — Auditoria, arquitetura e base visual (CONCLUÍDA)

Objetivo: conhecer o projeto real, localizar as fontes de verdade, mapear dependências e preparar uma base que não cause regressões.

Entregáveis:
- inventário de arquivos, fluxos e funções;
- mapa das telas e estados;
- identificação de duplicações e estilos conflitantes;
- definição de componentes compartilhados e componentes exclusivos do quiz de IA;
- plano de testes e critérios de aceite;
- registro neste documento para continuidade entre conversas.

Não redesenhar a produção às cegas. Antes de concluir a etapa, fechar a arquitetura de dados/renderização e preparar a primeira implementação em branch de trabalho.

### ETAPA 2 — Experiência completa do quiz de Inteligência Artificial (IMPLEMENTAÇÃO INICIAL EM REVISÃO)

Objetivo: implementar a referência principal enviada pelo usuário.

Entregáveis:
- tela de apresentação com cérebro holográfico central, mãos digitais/elementos de interação, painéis flutuantes, luz volumétrica e fundo azul-marinho/violeta;
- personagem de IA integrada ao quiz, com estados coerentes (curiosa, ouvindo, processando, reagindo, explicando e celebrando);
- transições de entrada entre contexto, pergunta, resposta, feedback e próxima etapa;
- alternativas em cartões/balões translúcidos, com estados de foco, seleção, confirmação e feedback;
- oito etapas ou novo conjunto de perguntas aprovado, com uma única fonte de dados;
- relatório final com pontuação calculada, aproveitamento, gráficos por tema, revisão de respostas, explicações, curiosidades e fontes verificáveis;
- responsividade e acessibilidade, incluindo respeito a prefers-reduced-motion.

Critério de aceite: a experiência deve funcionar de ponta a ponta; cérebro e personagem precisam estar integrados ao fluxo real, não apenas decorativos.

### ETAPA 3 — Sistema visual geral, outros quizzes e áreas de descoberta

Objetivo: levar a mesma qualidade visual às demais áreas sem misturar suas identidades.

Entregáveis:
- sistema visual compartilhado (tokens, tipografia, fundo, iluminação, cartões, botões, títulos com linha gradiente);
- Bullying e Identidade redesenhados, sem personagem/cabeça de IA;
- Magnetor preservado e integrado de forma funcional;
- telas finais dos demais quizzes com resultados proporcionais aos dados realmente coletados;
- refinamento das seções Explorar, Descobertas, Pesquisas, Estatísticas, Fontes e Curiosidades;
- preservação da página inicial, navegação, perfil opcional e demais funcionalidades.

Critério de aceite: coerência visual e funcional entre as áreas, sem transformar tudo em uma única tela genérica.

### ETAPA 4 — Validação integral, publicação e conferência real

Objetivo: entregar o produto no Render e verificar o que o estudante realmente vê.

Checklist:
- validar sintaxe e referências de elementos/eventos;
- percorrer todos os caminhos de cada quiz, incluindo resposta, feedback, avanço, resultado e refazer;
- conferir pontuação, cálculos, explicações e links de fontes;
- testar desktop, tablet e celular;
- conferir overflow, foco/teclado, contraste, movimento reduzido e diálogos;
- verificar que a personagem de IA não aparece nos quizzes de Bullying/Identidade;
- validar atualização do Service Worker/cache e ausência de versão antiga;
- criar PR com resumo e evidências, mesclar somente após revisão;
- confirmar no Render o commit exato como LIVE;
- abrir a URL publicada e inspecionar visualmente os fluxos reais antes de declarar concluído.

Critério de aceite: nenhum item crítico pendente; commit de produção e deploy LIVE correspondentes; site real conferido.

## Status atual

- Etapa 1: concluída — inventário, auditoria, arquitetura de implementação, critérios de aceite e branch de trabalho definidos.
- Etapa 2: em revisão — implementação criada em `feat/magia-2-stage-2-ai-quiz`; abertura holográfica, renderização de perguntas, cartões de resposta, cérebro SVG animado, estados de interação, layout responsivo, relatório com cérebro e cache PWA v7 implementados; revisão funcional e visual real ainda pendente.
- Etapa 3: em implementação — branch `feat/magia-2-stage-3-discovery-quizzes`, empilhada sobre a implementação da Etapa 2; revisão visual e validação completa ainda pendentes.
- Etapa 4: em andamento — hardening de dados, acessibilidade, foco e cache revisados estaticamente; inspeção visual em navegador e testes ponta a ponta ainda pendentes.
- Última referência de produção confirmada: commit `09a90b340689240bb8824e058d0c4a40bb014e19`, deploy `dep-dcg2l9bncjis73elho4g` (LIVE na consulta de 14/12/2026).

## Registro de implementação da Etapa 2 (14/12/2026)

Branch: `feat/magia-2-stage-2-ai-quiz`.

- `app.js`: substituídos os renderizadores de abertura e perguntas do quiz IA por uma composição holográfica com cérebro SVG vetorial, órbitas, halo, painéis de contexto e estados (curioso, atento, pensando e celebrando). A personagem existente acompanha o cérebro no fluxo IA; o relatório final também recebe o cérebro holográfico. As oito perguntas originais, alternativas, explicações, curiosidades e fontes foram preservadas. O avanço usa `iaQuestions.length`, sem assumir índice final fixo.
- `styles.css`: adicionada camada visual exclusiva `.ia-cosmos`, com fundo azul-marinho, luz ciano/violeta, cartões de vidro, entrada escalonada das alternativas, hover/seleção, painel de companheira, layouts responsivos e `prefers-reduced-motion`.
- `sw.js`: cache atualizado para `magia-shell-v7`.
- Validação executada: parse completo do JavaScript com `new Function`; confirmada existência de oito etapas; confirmado que os renderizadores da investigação usam o cérebro SVG e que a camada CSS mobile/reduced-motion está presente.
- Revisão adicional: o relatório agora mostra a resposta escolhida e, quando necessário, a resposta indicada; os rótulos do relatório usam `q.topic` para permanecer iguais aos das perguntas; pontuação e total usam `iaQuestions.length` em vez de depender de `/8` fixo.
- Pendências antes de aprovar: executar fluxo completo no navegador real (apresentação → oito respostas → relatório → refazer/fechar), inspecionar celular/desktop e corrigir qualquer problema visual ou funcional. A implementação não está publicada no Render. A revisão estática adicional identificou e corrigiu no branch a ausência da alternativa escolhida/resposta indicada no relatório e a divergência de rótulos entre perguntas e relatório; validação visual ponta a ponta ainda pendente.


## Registro inicial da Etapa 3 (14/12/2026)

Branch: `feat/magia-2-stage-3-discovery-quizzes` (baseada na branch da Etapa 2; não mesclada).

- `app.js`: fluxo genérico de Bullying e Identidade reconstruído para usar Magnetor como guia da jornada, com presença visual abstrata de energia/órbita, sem inventar uma nova aparência física para o personagem. A personagem/companheira holográfica da investigação de IA foi restaurada e permanece exclusiva do quiz de IA.
- Perguntas genéricas: estados de seleção e resposta, indicação visual de alternativa correta/incorreta, explicação após a escolha, avanço controlado e relatório final com resposta escolhida, resposta indicada e justificativa.
- Conteúdo educativo: seis curiosidades (três por trilha) exibidas após as respostas e novamente no relatório; Bullying conta com duas referências legais oficiais do Planalto e Identidade com referência ao ECA (art. 17). Os links aparecem no relatório final.
- `index.html`: adicionada seção “Descobrir é um caminho”, explicando as etapas Perguntar, Compreender e Levar adiante; contadores de trilhas e perguntas são preenchidos a partir dos dados reais.
- `styles.css`: identidade visual roxo/lilás/ciano aplicada ao fluxo Magnetor, com cartões, estados, animações, layout responsivo e suporte a movimento reduzido.
- `sw.js`: cache PWA atualizado para `magia-shell-v8`.
- Validação estática inicial: parse do JavaScript aprovado; renderizadores genéricos usam Magnetor e não chamam a personagem da IA; renderizadores holográficos da IA continuam presentes; revisão de respostas, seção de descoberta, estilos mobile e movimento reduzido confirmados.
- Pendências: percorrer os quizzes no navegador real em desktop e celular; conferir visualmente a integração do Magnetor com a referência original do projeto; revisar conteúdos e fontes das trilhas; somente depois fechar a Etapa 3.

## Continuação da Etapa 3 — Explorar, Curiosidades, Estatísticas e Fontes (14/12/2026)

- `index.html`: navegação ampliada com atalhos para Curiosidades e Estatísticas; adicionadas as seções de curiosidades em destaque, painel de progresso e biblioteca de fontes.
- `app.js`: curiosidades da página inicial são derivadas dos próprios dados dos quizzes, evitando manter uma segunda cópia do conteúdo. Cada cartão leva à referência correspondente.
- Painel de estatísticas: registra somente totais agregados de jornadas, respostas e melhor percentual por trilha. O armazenamento usa `localStorage` neste dispositivo; não grava nome, escola, respostas individuais ou dados em servidor. Inclui ação para limpar as estatísticas.
- Painel apresenta trilhas concluídas, total de jornadas, aproveitamento agregado e barras por tema (IA, Bullying e Identidade). Os registros são atualizados ao concluir cada relatório.
- Biblioteca de fontes: seis links diretos para documentos e pesquisas (UNESCO 2023, UNESCO 2024, Leis nº 13.185/2015 e nº 14.811/2024, ECA e Stanford HAI AI Index 2025), com abertura segura em nova aba.
- `styles.css`: cartões de curiosidades, estatísticas e fontes com identidade azul-violeta-ciano, layouts responsivos e suporte a movimento reduzido.
- `sw.js`: cache PWA atualizado para `magia-shell-v9`.
- Validação estática desta continuação: parse de JavaScript aprovado; três pontos de registro (IA, Bullying e Identidade); seção e alvos do painel presentes; seis links de fonte com `rel="noopener noreferrer"`; responsividade e movimento reduzido presentes.
- Não foi feita inspeção visual em navegador, merge ou deploy. A Etapa 2 e a Etapa 3 continuam em revisão.

## Como retomar em outra conversa

Abrir este arquivo primeiro e continuar a etapa que estiver marcada como em andamento. Não recomeçar o planejamento, não resumir os requisitos em algo genérico e não marcar etapas como concluídas sem evidências.


## Início da Etapa 4 — robustez e acessibilidade (14/12/2026)

Continuação executada na branch `feat/magia-2-stage-3-discovery-quizzes`, sem alterar `main` e sem publicar no Render.

- Corrigido o fallback da imagem da trilha Identidade: o código anterior tentava carregar exatamente a mesma URL quando a imagem falhava, podendo repetir o evento de erro indefinidamente. O fallback repetitivo foi removido.
- As três imagens dos cartões de trilha agora usam carregamento tardio (`loading="lazy"`) e decodificação assíncrona para reduzir trabalho inicial da página.
- Barras de progresso dos quizzes de Magnetor e IA agora expõem semântica de progresso para leitores de tela, com rótulo e valor de 0 a 100.
- Barra de aproveitamento por trilha no painel de estatísticas também expõe seu valor acessível.
- Os títulos das perguntas recebem foco após a atualização de cada etapa, ajudando a orientar a navegação por teclado e tecnologias assistivas.
- Validação estática após as alterações: parse completo de `app.js` aprovado; fallback repetitivo ausente; três imagens com lazy loading; semântica ARIA das três famílias de progresso confirmada; foco das perguntas confirmado; Magnetor preservado no fluxo genérico e personagem/companheira da IA ausente dos quizzes genéricos; cache do Service Worker permanece em `magia-shell-v9`.
- Ainda pendente: inspeção real no navegador em desktop e celular, execução ponta a ponta dos três quizzes, revisão visual do Magnetor contra a referência original, merge e confirmação do commit LIVE no Render.
## Continuação da Etapa 4 — robustez de dados e foco acessível (14/12/2026)

- O nome opcional informado no perfil agora é inserido com textContent e elementos DOM criados explicitamente, em vez de interpolado em innerHTML. Isso evita que texto digitado seja interpretado como marcação HTML.
- A leitura das estatísticas locais agora valida o formato do objeto, aceita somente números finitos, limita valores extremos e impede que o total de respostas corretas ultrapasse o total de questões.
- Ao abrir um quiz, o foco do teclado é direcionado ao título da experiência depois que o diálogo está aberto; antes disso, o foco tentado durante a renderização poderia não surtir efeito.
- Ao concluir os quizzes de Magnetor e IA, o foco passa para o título do relatório.
- A barra de aproveitamento do relatório genérico agora informa seu percentual como região de progresso acessível.
- Validação estática após as alterações: parse de JavaScript aprovado com new Function; pontos de inserção confirmados; nenhuma alteração em main, nenhum merge e nenhum deploy.
- A validação em navegador real continua pendente, inclusive inspeção visual e teste ponta a ponta em celular e desktop.
## Preparação de validação automatizada (14/12/2026)

- Adicionado `scripts/validate-magia.mjs`, sem dependências externas, para verificar sintaxe do JavaScript, oito perguntas da trilha de IA, separação entre Magnetor e companheira de IA, segurança do nome de perfil, limites das estatísticas, foco acessível, semântica ARIA, responsividade, movimento reduzido, fontes HTTPS e existência dos arquivos essenciais do Service Worker.
- Adicionado `.github/workflows/magia-validation.yml` para executar a validação em pull requests e pushes da branch de trabalho/produção, além de permitir acionamento manual.
- A automação executou no GitHub Actions: a validação estática passou no commit `0d757d8caa4385a507f6b05cc44545f9daa097f4` (execução push nº 4). A execução associada ao pull request também concluiu a etapa de validação com sucesso; o fechamento do job estava em andamento na última consulta.
- Nenhum merge, alteração na `main` ou deploy no Render foi realizado.


## Atualização IA-012 — 15/12/2026
- Identificado que o fluxo IA separado usava 8 etapas e referências `iaQuestions`/`iaSources` sem declaração, enquanto `quizSets.ia` já continha 12 perguntas. Corrigida a fonte única: 12 questões existentes derivadas de `quizSets.ia`.
- Estrutura alinhada ao UNESCO AI Competency Framework for Students (2024): mentalidade centrada no ser humano, ética da IA, técnicas e aplicações, projeto de sistemas de IA. Três questões por dimensão.
- Nova tela inicial e telas de pergunta com identidade visual por dimensão, progresso 12/12, contexto Você Sabia?, cérebro holográfico e feedback educativo sem rótulo imediato de certo/errado.
- Relatório final com indicador geral, quatro barras/dimensões, escolhas reais, explicações, recomendações de aprendizagem e fontes primárias da UNESCO.
- Limite metodológico explícito: atividade educativa autoral, rubrica de 12 itens, não é teste psicológico/psicométrico validado nem diagnóstico ou medida de personalidade.

## Auditoria pré-exposição e correções (15/12/2026)

A revisão do commit `209ffb6` identificou que o fluxo especial de IA estava sendo sobrescrito por declarações duplicadas, o Magnetor reutilizava o cérebro holográfico da IA, os cartões de curiosidades e o painel de estatísticas não eram inicializados, o botão/formulário de perfil não tinha eventos e o check-in pessoal de bullying aparecia automaticamente após a jornada pública.

Correções preparadas em `fix/magia-expo-polish`:
- restaurar a abertura e as perguntas holográficas exclusivas da investigação de IA; integrar o relatório de IA ao relatório compartilhado por evidências, sem gabarito;
- manter o Magnetor como guia visual independente nas trilhas de Bullying e PANKARÁ, sem reutilizar o cérebro da IA;
- preencher as três curiosidades a partir das perguntas e referências reais;
- ativar estatísticas agregadas de jornadas e respostas, sem persistir nomes, escolas ou escolhas individuais;
- ligar o formulário de perfil, mantendo os dados apenas na sessão do navegador;
- retirar o check-in pessoal de bullying da jornada pública, evitando perguntas sensíveis em tela compartilhada;
- adicionar validações estáticas específicas para esses fluxos.

Critérios ainda obrigatórios antes de declarar pronto para a feira:
- CI aprovada no PR;
- percurso completo de IA, Bullying e PANKARÁ conferido no site publicado;
- revisão visual em celular e computador, incluindo transições, gráficos, fontes e fechamento/reinício;
- confirmação do commit exato como LIVE no Render;
- validação do conteúdo cultural PANKARÁ por educadores ou representantes da comunidade antes de apresentar informações culturais específicas.

A execução da CI #70 identificou que a remoção do check-in também havia retirado o renderizador da etapa prática final. O fluxo `renderApproachAction` foi restaurado separadamente e a validação agora verifica explicitamente a presença dessa etapa.
