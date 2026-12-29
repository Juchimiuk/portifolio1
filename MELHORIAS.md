# Pendências

Atualizado em 16/12/2026.

O conteúdo da home está em `src/data/profile.ts` e o da página do Ritza em
`src/data/ritza.ts`.

## Quebra hoje

- [ ] **Preview de link:** criar `public/og.png` (1200×630).
- [ ] **LinkedIn:** ainda não há perfil; os links foram tirados do site. Ao criar, voltar com `contacts.linkedin` e os ícones no hero e no footer.

## Decisões de conteúdo

- [ ] **Ritza:** confirmar que a sincronização com o Garmin e o Apple Health, a corrida por GPS, os lembretes e os widgets estão funcionando em produção. A tela da turma no app saiu do estudo de caso por mostrar nomes e fotos de alunos; trocar por um print com dados de demonstração. Uso real hoje: 1 professor e 6 alunos.

## Código

- [ ] Testar header, footer e página do Ritza no celular.
- [ ] Converter imagens para WebP (a foto tem 263 KB e é exibida com cerca de 140px).
- [ ] Gerar um favicon pequeno (o `JuckIcon.png` atual tem 198 KB).
- [ ] Apagar `public/TripLanso.png` e `public/EasyFinance1.png`, que não são mais usadas.
- [ ] Atualizar o README e o nome do pacote (`indexfly-site`).

## Feito

- [x] Currículo em `public/curriculo.pdf`, baixado como `Henrique-Juchimiuk-Curriculo.pdf` (16/12)
- [x] WhatsApp com DDD 47 (15/12)
- [x] Cargo "Desenvolvedor Full-stack" no hero e no título (15/12)
- [x] Experiência: "desde 2025" no lugar de "2 anos" (15/12)
- [x] Index com entregas reais na trajetória (15/12)
- [x] Disponibilidade: remoto, híbrido ou presencial, CLT ou PJ (15/12)
- [x] Commit do redesign (PR #2)
- [x] Tema claro, nova estrutura, animações leves, sem framer-motion
- [x] Header flutuante e footer unificado com o contato
- [x] "Sobre mim" com o seu texto
- [x] Stack curada pelo mercado
- [x] Trajetória em ordem cronológica
- [x] Ritza como projeto principal, com página de estudo de caso
