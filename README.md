# magIA

**Conhecimento que transforma.**

A magIA é uma plataforma educativa de quizzes sobre inteligência artificial na educação, bullying e respeito, identidade e autoconhecimento.

## Primeira versão

- Página inicial responsiva, com identidade visual própria.
- Quizzes interativos com perguntas, alternativas, progresso e resultado.
- Nome e escola opcionais; não há cadastro obrigatório.
- PWA instalável, com estrutura básica de cache offline.
- Resultados educativos, sem diagnósticos ou rótulos impostos.

## Executar localmente

Como é um site estático, basta servir a pasta por um servidor HTTP. Exemplo:

```bash
python -m http.server 8080
```

Abra `http://localhost:8080`.

## Publicação no Render

Crie um **Static Site** apontando para este repositório. Build command: vazio. Publish directory: `.`.

## Próximas etapas

- Ampliar cada quiz para o conjunto completo de perguntas.
- Revisar cada afirmação e associar fontes específicas verificáveis.
- Criar páginas de metodologia, referências e créditos por quiz.
- Fazer testes de acessibilidade, desempenho e uso em celulares.

## Privacidade

A identificação é opcional. Esta versão não envia nome, escola ou respostas para um servidor. Os dados digitados permanecem apenas na memória da página durante a sessão.

## Imagens

As imagens de capa são carregadas de URLs estáticas do Unsplash. A aplicação pode continuar funcionando sem elas, mas é necessária conexão para carregá-las.