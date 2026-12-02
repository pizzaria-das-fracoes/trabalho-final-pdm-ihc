# Publicação Android — FatiaMática

Atualizado no CHG-055.

## 1. Identificação do aplicativo

| Propriedade | Valor |
| --- | --- |
| Nome | FatiaMática |
| Versão | 1.0.0 |
| Identificador Android | br.edu.ifpi.fatiamatica |
| Tecnologia | React Native e Expo SDK 58 |
| Arquitetura | MVVM Sofisticado |
| Projeto EAS | @niiilson/fatiamatica |
| Versionamento | Remoto, com incremento automático |
| Formato de produção | Android App Bundle (AAB) |
| Distribuição pretendida | Google Play Store |

## 2. Preparação técnica

- [x] Conta Google Play Console criada.
- [x] EAS CLI instalado e autenticado.
- [x] Projeto Expo vinculado ao EAS.
- [x] Credenciais de assinatura Android configuradas.
- [x] Versionamento remoto inicializado.
- [x] Perfil production configurado para AAB.
- [x] Ícones e banner preparados.
- [x] Permissões desnecessárias bloqueadas na configuração Expo.
- [x] Compatibilidade das dependências verificada.
- [x] Vulnerabilidade crítica eliminada.
- [x] Arquitetura, TypeScript e testes automatizados aprovados.
- [ ] Revisão de código e integração das alterações.
- [ ] Compilação do AAB de produção.

## 3. Identidade visual

| Material | Arquivo | Dimensões |
| --- | --- | --- |
| Ícone principal | `assets/branding/icon.png` | 1024 × 1024 |
| Ícone adaptativo | `assets/branding/adaptive-icon.png` | 1024 × 1024 |
| Ícone da loja | `docs/publicacao/play-store/play-store-icon.png` | 512 × 512 |
| Banner da loja | `docs/publicacao/play-store/feature-graphic.png` | 1024 × 500 |

As dimensões e os canais alfa foram verificados. O enquadramento do ícone adaptativo deverá ser confirmado no aplicativo instalado.

As capturas da ficha da loja devem representar a versão candidata real do aplicativo.

## 4. Segurança e privacidade

O perfil e o progresso são armazenados localmente. A configuração Android desativa o backup automático. A política detalhada está em [`politica-de-privacidade.html`](./politica-de-privacidade.html) e também pode ser consultada offline nas Configurações do Perfil.

Antes de preencher as declarações da Play Store, revisar o comportamento efetivo do aplicativo e das dependências incluídas no build. Não usar apenas esta política ou a inspeção do código como evidência de tráfego do AAB.

Permissões bloqueadas na configuração Expo:

- android.permission.READ_EXTERNAL_STORAGE
- android.permission.WRITE_EXTERNAL_STORAGE
- android.permission.SYSTEM_ALERT_WINDOW
- android.permission.RECORD_AUDIO

INTERNET e VIBRATE permanecem na configuração inspecionada.

A confirmação definitiva das permissões depende da inspeção do manifesto do AAB.

O npm audit ainda identifica 20 vulnerabilidades moderadas. A vulnerabilidade crítica foi eliminada. Monitorar atualizações compatíveis e não utilizar correções forçadas sem revisão.

Não versionar chaves privadas, keystores, senhas ou credenciais.

### Publicar a política no GitHub Pages

O arquivo público está em `docs/publicacao/politica-de-privacidade.html`. A fonte estruturada que também alimenta a tela offline está em `src/model/entities/privacyPolicyContent.json`. Para regenerar o HTML depois de editar a fonte:

    node scripts/generate-privacy-policy.mjs

O GitHub Pages está configurado para publicar a branch `main` a partir da pasta
`/docs`. Esta tarefa não altera configurações remotas. A URL pública preservada
é:

    https://pizzaria-das-fracoes.github.io/trabalho-final-pdm-ihc/publicacao/politica-de-privacidade.html

Na auditoria documentada no CHG-055, a política respondeu HTTP 200. O
responsável pelo projeto também confirmou manualmente que o acesso não exige
login; esse relato não é uma validação do AAB. O histórico de uma verificação
anterior com HTTP 404 foi preservado no CHG-054. A política deve ser atualizada
e republicada quando as práticas de dados ou o aplicativo mudarem.

## 5. Verificações antes do build

Executar na versão candidata:

    npx expo install --check
    npx expo-doctor
    npm run check
    npx jest --runInBand --coverage
    python3 scripts/check_harness.py
    git diff --check

Os resultados devem ser registrados no harness.

## 6. Gerar o AAB

Após revisão e integração das alterações na branch main:

    git switch main
    git pull --ff-only origin main
    git status --short
    eas whoami
    eas project:info
    eas build --platform android --profile production

O perfil production utiliza appVersionSource remoto e autoIncrement.

Preservar as credenciais de assinatura existentes.

O AAB não é um APK instalável diretamente. A distribuição para dispositivos será realizada pela Play Store ou por APKs gerados a partir do bundle.

Acompanhar os builds em:
https://expo.dev/accounts/niiilson/projects/fatiamatica/builds

## 7. Configuração da Google Play Console

- [ ] Criar o cadastro do aplicativo.
- [ ] Definir nome, idioma, categoria e distribuição.
- [ ] Preparar descrição curta e descrição completa.
- [ ] Inserir ícone, banner e capturas reais.
- [ ] Confirmar que a política publicada continua acessível, corresponde à versão vigente e mantém a URL pública preservada.
- [ ] Preencher segurança de dados.
- [ ] Preencher classificação indicativa.
- [ ] Declarar público-alvo e revisar políticas para crianças.
- [ ] Confirmar autorização para uso de identidade institucional e materiais.
- [ ] Verificar requisitos vigentes de API Android e publicação.
- [ ] Configurar assinatura pelo Google Play.
- [ ] Enviar o AAB.

## 8. Testes e publicação

- [ ] Distribuir a versão candidata em teste interno.
- [ ] Validar instalação, inicialização e funcionamento offline.
- [ ] Validar onboarding, Mapa, Arcade, Aventura e Perfil.
- [ ] Validar atividades, áudio, toque e persistência.
- [ ] Validar acessibilidade, TalkBack e diferentes tamanhos de tela.
- [ ] Corrigir falhas identificadas.
- [ ] Realizar teste fechado conforme requisitos aplicáveis à conta.
- [ ] Solicitar acesso à produção, quando exigido.
- [ ] Solicitar revisão para publicação.
- [ ] Aguardar aprovação da Google Play.

## 9. Pós-publicação

Monitorar falhas, avaliações e compatibilidade. Manter o identificador Android e a continuidade da assinatura nas próximas versões.

Atualizar a versão pública e incrementar o versionCode conforme necessário.

## 10. Referências oficiais

- Expo EAS Build: https://docs.expo.dev/build/introduction/
- Google Play Console: https://play.google.com/console/
- Central de ajuda: https://support.google.com/googleplay/android-developer/

## 11. Estado da publicação

Preparação técnica em andamento. A política está implementada no aplicativo e
publicada no GitHub Pages. A auditoria registrada no CHG-055 confirmou resposta
HTTP 200; o responsável confirmou manualmente o acesso sem login. A verificação
anterior que retornou HTTP 404 continua registrada no CHG-054.

AAB de produção, inspeção do manifesto final, envio à Play Store, testes da
versão candidata e publicação oficial ainda não executados. O aplicativo não
possui página oficial na Google Play.
