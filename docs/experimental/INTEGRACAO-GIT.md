# CHG-031 — Candidata experimental de integração

> **Arquivo histórico experimental.** Registra decisões e instruções válidas na data de sua elaboração; não é procedimento operacional atual.

Base oficial: ZIP de 29/11/2026, HEAD 33d4199, igual à referência origin/main armazenada no ZIP (sem fetch). Fonte: Ciclo05.3. Branch feat/integracao-fatiamatica-v2. Nenhum push.

Preservadas as configurações oficiais, histórico, infraestrutura, áudio, verificadores e gates. Alterações locais preexistentes em app.json e remoção de bun.lock foram registradas em commit separado. Código e testes do ciclo importados juntos por dependências cruzadas; arquivos oficiais ausentes no experimental não foram apagados. Finais de linha CRLF normalizados. Identidade de autoria técnica local: FatiaMatica Integration (endereço placeholder).

Escopo: cinco funcionalidades iniciais do ciclo, não vinte. G1 pendente; integração experimental não é aprovação para merge. Design e regressões requerem revisão humana. O perfil acrescenta campos; validar migração de dados. Verificar rotas antigas, recompensas, áudio e matemática. Revisar cinco testes oficiais modificados no diff.

## Evidências desta integração
- Verificador de arquitetura: PASSOU.
- git diff --check: PASSOU.
- git fsck --full --no-reflogs: PASSOU (objetos dangling existentes).
- npm ci --offline: FALHOU (ENOTCACHED, yocto-queue).
- TypeScript, Jest, Expo Doctor, export Android/Web, Maestro, visual e desempenho: NÃO EXECUTADO.

## Revisão local antes de publicar
Execute npm ci, npx expo-doctor, npm run check, npm test -- --runInBand, npx expo export --platform android e npx expo export --platform web. Corrija falhas sem desativar verificadores. Teste Android físico. Execute git fetch origin e compare com origin/main atualizado. Se houver divergências, resolva em branch de integração. Só depois da revisão e decisão da equipe: git push -u origin feat/integracao-fatiamatica-v2 e PR para main. Não usar push --force.
