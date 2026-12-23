# Aplicativo de Treinos, Nutrição e Evolução

## Visão geral

Aplicativo web responsivo, com foco em dispositivos móveis, para organizar atividades físicas, acompanhar treinos, registrar alimentação e hidratação e acompanhar a evolução corporal.

O projeto começa como uma aplicação pessoal e também como oportunidade de aprendizado e desenvolvimento full-stack. A arquitetura deverá permitir a evolução para múltiplos usuários e eventual disponibilização pública, sem exigir que todas as funcionalidades futuras sejam implementadas desde o início.

## Objetivos

- Organizar treinos e exercícios.
- Registrar a execução dos treinos e acompanhar a progressão.
- Registrar alimentos, refeições, receitas e rotinas alimentares.
- Acompanhar ingestão de água.
- Acompanhar evolução de peso, medidas e fotografias corporais.
- Permitir compartilhamento e importação de treinos, refeições, receitas e rotinas alimentares conforme as regras deste projeto.

## Público e escopo inicial

- O aplicativo deverá poder atender qualquer pessoa interessada em organizar atividades físicas e alimentação.
- A primeira versão será desenvolvida para uso pessoal e aprendizado.
- A estrutura deverá considerar vários usuários desde o início.
- A versão inicial será gratuita, sem planos, assinaturas ou funcionalidades bloqueadas por pagamento.
- Não faz parte do escopo inicial publicar nas lojas Google Play ou App Store.

## Plataformas

- Aplicação web responsiva, com prioridade para celulares.
- PWA poderá permitir instalação da aplicação web em dispositivos compatíveis.
- Capacitor será considerado posteriormente, depois de existir uma versão web funcional, para empacotar a mesma aplicação para Android e, futuramente, iOS e acessar recursos nativos por plugins.
- Não integrar Capacitor desde o primeiro dia sem necessidade.

## Idioma e aparência

- Português do Brasil e inglês.
- O usuário escolhe manualmente o idioma.
- Tema escuro como padrão inicial, com alternância manual para tema claro.
- Não há necessidade definida de temas personalizados ou ajuste independente de cores.

## Desenvolvimento

O desenvolvimento será incremental:
1. Preparação do ambiente e estrutura.
2. Autenticação e conta.
3. Módulo de Treinos.
4. Módulo de Nutrição.
5. Evolução, configurações e funcionalidades gerais.
6. Testes integrados, ajustes e implantação.
7. Integração futura com Capacitor, se fizer sentido.

As funcionalidades devem ser testadas à medida que forem implementadas, sem deixar todos os testes apenas para o final.

## Documentos

- `REQUISITOS.md`: requisitos gerais e funcionais.
- `TREINOS.md`: especificação detalhada do módulo de Treinos.
- `NUTRICAO.md`: especificação detalhada do módulo de Nutrição.
- `EVOLUCAO.md`: evolução de treinos e corpo.
- `REGRAS-DE-NEGOCIO.md`: regras transversais e comportamentos.
- `ARQUITETURA.md`: tecnologias, responsabilidades e estrutura.
- `BANCO-DE-DADOS.md`: modelo conceitual e diretrizes de persistência.
- `ROADMAP.md`: etapas de desenvolvimento.
- `CLAUDE.md`: instruções para trabalhar com o projeto.

## Estado das decisões

Os documentos registram decisões já discutidas. Quando uma tecnologia, serviço ou detalhe estiver marcado como “a definir”, não presumir uma escolha. Propor alternativas explicando custos, vantagens e desvantagens antes de implementar algo que comprometa a arquitetura.
