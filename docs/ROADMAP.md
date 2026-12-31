# Plano de desenvolvimento

## Princípios

- Desenvolver em etapas pequenas e testáveis.
- Implementar e testar cada funcionalidade antes de avançar muito.
- Evitar construir todos os módulos de uma vez.
- Priorizar aprendizado e compreensão das decisões técnicas.
- Não adicionar bibliotecas, serviços ou abstrações sem necessidade.
- Manter a arquitetura compatível com múltiplos usuários, mesmo que o uso inicial seja pessoal.

## Etapa 1 — Preparação

- Preparar ambiente de desenvolvimento.
- Criar repositório Git.
- Criar estrutura inicial de frontend e backend.
- Configurar React, TypeScript e Tailwind CSS.
- Configurar Node.js, TypeScript e Express.
- Configurar PostgreSQL e Prisma.
- Configurar variáveis de ambiente e arquivos de exemplo.
- Verificar comunicação básica entre frontend e backend.

## Etapa 2 — Conta e autenticação

- Escolher provedor/estratégia de autenticação.
- Implementar cadastro e login por e-mail/senha e Google, conforme suporte do provedor.
- Garantir unicidade de e-mail.
- Implementar verificação de e-mail e recuperação de senha quando aplicável.
- Implementar sessão, logout e proteção de rotas.
- Implementar perfil e exclusão/exportação conforme prioridade definida.
- Testar autorização e isolamento dos dados.

## Ordem atual (decisão de 29/12/2026)

A autenticação (Etapa 2) foi adiada: o desenvolvimento segue para o módulo Treinos usando um usuário fixo. O app não deve ser publicado antes de ter login.

Passos do catálogo de exercícios:
1. ~~Listar e cadastrar exercícios.~~ (feito)
2. ~~Músculo principal como lista fixa.~~ (feito)
3. ~~Separar o frontend em componentes.~~ (feito)
4. ~~Criar o usuário e ligar os exercícios personalizados a ele.~~ (feito)
5. Editar e apagar exercícios personalizados, protegendo os modelos.
6. Cadastrar os exercícios-modelo (seed).
7. Busca por nome e filtro por músculo.
8. Favoritos.

## Etapa 3 — Módulo Treinos

Ordem sugerida:
1. Catálogo de exercícios.
2. Criação e organização de treinos.
3. Treinos preparados pelo sistema.
4. Execução de treino e registro de séries.
5. Temporizador de descanso.
6. Finalização parcial e completa.
7. Resumo e histórico.
8. Edição de sessões concluídas.
9. Estatísticas e calendário em Evolução → Treinos.
10. Compartilhamento/importação de treinos.
11. Dicas e FAQ relacionados.

Testar cada funcionalidade ao implementá-la.

## Etapa 4 — Módulo Nutrição

Ordem sugerida:
1. Estrutura de metas e questionário inicial.
2. Tela inicial de Nutrição.
3. Registro de refeições e alimentos.
4. Integração com API externa de alimentos.
5. Alimentos personalizados e recentes.
6. Leitura de código de barras com consulta exclusivamente à base externa e opção de cadastro manual quando não encontrar.
7. Receitas.
8. Refeições favoritas.
9. Rotinas alimentares.
10. Hidratação.
11. Resumo semanal.
12. Compartilhamento/importação.
13. Geração de PDFs.
14. Dicas e FAQ.

## Etapa 5 — Evolução corporal e configurações

- Peso e histórico.
- Medidas corporais.
- Metas e fotografias.
- Observações.
- Configurações gerais, idioma, tema e notificações.
- FAQ e dicas gerais.

## Etapa 6 — Testes integrados e ajustes

- Testar fluxos completos entre frontend, backend e banco.
- Testar regras de propriedade e autorização.
- Testar cálculos nutricionais e históricos.
- Testar edição e exclusão de registros.
- Testar compartilhamento e cópias independentes.
- Testar responsividade em diferentes tamanhos de tela.
- Verificar acessibilidade básica, desempenho e segurança.
- Corrigir erros e inconsistências.

## Etapa 7 — Implantação web

- Escolher hospedagem para frontend, backend e PostgreSQL.
- Configurar domínio e HTTPS.
- Configurar variáveis de ambiente de produção.
- Configurar backups e monitoramento compatíveis com o orçamento.
- Publicar a versão web.
- Avaliar instalação PWA nos dispositivos suportados.

## Etapa 8 — Offline e aplicativo móvel (futuro)

- Avaliar viabilidade de suporte offline sem custo adicional relevante.
- Se implementado, definir armazenamento local, fila de operações, sincronização e resolução de conflitos.
- Após a versão web funcional, avaliar Capacitor para Android/iOS.
- Adicionar plugins nativos apenas quando houver necessidade concreta.
- Publicação em lojas permanece fora do escopo inicial.

## Critério de conclusão de cada etapa

Uma etapa não deve ser considerada concluída apenas porque a tela existe. É necessário validar o fluxo funcional, estados de erro, persistência dos dados e permissões aplicáveis.
