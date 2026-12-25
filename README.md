# Portfólio | Henrique Juchimiuk

Site pessoal com minha trajetória profissional, projetos e o estudo de caso do Ritza, plataforma para assessorias esportivas.

[Acessar o site](https://portifolio.juchimiuk.tech) | [Estudo de caso do Ritza](https://portifolio.juchimiuk.tech/projetos/ritza/)

## Tecnologias

- React 19 e TypeScript
- Tailwind CSS 4
- Vite 6

## Como executar

```bash
npm install
npm run dev
```

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o ambiente de desenvolvimento |
| `npm run build` | Verifica os tipos e gera a versão de produção em `dist/` |
| `npm run preview` | Serve localmente a versão de produção |
| `npm run lint` | Executa o ESLint |

## Estrutura

```text
src/
  components/   Componentes compartilhados, como cabeçalho e rodapé
  data/         Conteúdo do site, separado da interface
  hooks/        Hooks reutilizáveis
  pages/        Página do estudo de caso
  sections/     Seções da página inicial
projetos/       Entrada HTML do estudo de caso
public/         Imagens e currículo em PDF
```

## Decisões técnicas

- **Conteúdo separado da interface:** os textos ficam em `src/data`, então atualizar o site não exige alterar componentes.
- **Páginas estáticas:** cada página tem o próprio HTML no build e funciona em qualquer hospedagem, sem configuração de rotas.

## Contato

[juchimiukdev@gmail.com](mailto:juchimiukdev@gmail.com)
