# Pendências

Atualizado em 15/12/2026.

O conteúdo da home está em `src/data/profile.ts` e o da página do Ritza em
`src/data/ritza.ts`.

## Quebra hoje

- [ ] **Currículo:** salvar o PDF em `public/curriculo.pdf`. Os botões "Baixar currículo" dão 404 até lá.
- [ ] **Preview de link:** criar `public/og.png` (1200×630).
- [ ] **LinkedIn:** ainda não há perfil; os links foram tirados do site. Ao criar, voltar com `contacts.linkedin` e os ícones no hero e no footer.

## Decisões de conteúdo

- [ ] **Ritza:** o app está na App Store desde dez. 2026; falta pôr o link na página do Ritza. Confirmar que a sincronização com o Garmin, os lembretes, a cobrança de vagas extras e os widgets estão funcionando; confirmar se pode usar as telas com nomes de alunos. Uso real hoje: 1 professor e 6 alunos.

## Código

- [ ] Testar header, footer e página do Ritza no celular.
- [ ] Converter imagens para WebP (a foto tem 263 KB e é exibida com cerca de 140px).
- [ ] Gerar um favicon pequeno (o `JuckIcon.png` atual tem 198 KB).
- [ ] Apagar `public/TripLanso.png` e `public/EasyFinance1.png`, que não são mais usadas.
- [ ] Atualizar o README e o nome do pacote (`indexfly-site`).

## Feito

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
