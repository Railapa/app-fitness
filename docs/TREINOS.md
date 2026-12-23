# Módulo de Treinos

## 1. Objetivo

Permitir organizar treinos, consultar exercícios, executar sessões, registrar séries e acompanhar o histórico e a progressão.

## 2. Organização dos treinos

- Permitir criar, visualizar, editar, organizar e excluir treinos pessoais.
- Disponibilizar treinos previamente preparados pelo sistema, com exercícios selecionados.
- Haverá inicialmente um treino preparado para cada divisão definida no catálogo.
- O usuário poderá adicionar um treino preparado à sua lista pessoal.
- Os treinos preparados serão inicialmente modelos; a cópia adicionada à lista pessoal poderá ser gerenciada pelo usuário conforme as regras definidas para treinos pessoais.
- Não gerar automaticamente treinos personalizados com base nas respostas de configuração inicial.
- O usuário poderá misturar exercícios e divisões livremente dentro de um treino.
- Permitir notas opcionais no treino e/ou em exercícios.

## 3. Catálogo de exercícios

- Disponibilizar catálogo de exercícios do sistema.
- Permitir criar exercícios personalizados.
- Exercícios criados pelo usuário serão privados inicialmente.
- Permitir substituir um exercício por outro.
- Considerar imagens ou vídeos demonstrativos quando viável.
- Exercícios utilizados em treinos livres também deverão compor o histórico geral daquele exercício, assim como exercícios de treinos planejados.
- Compartilhamento será de treinos completos, não de exercícios soltos. Exceção: um treino composto por apenas um exercício poderá ser compartilhado.

## 4. Execução do treino

O usuário poderá iniciar:
- Um treino previamente organizado.
- Um treino livre, para registrar exercícios sem precisar escolher um treino salvo.

Durante a execução:
- Adicionar, remover e reordenar exercícios.
- Registrar séries preparatórias/aquecimento e séries válidas.
- Registrar carga e repetições por série.
- Registrar RIR ou indicação de falha nas séries válidas, conforme o modelo de registro definido na interface.
- Suportar técnicas previamente definidas: drop set, bi-set e rest-pause.
- Disponibilizar cronômetro de descanso.
- Permitir configurar o descanso por exercício.
- Oferecer controles de som e vibração do temporizador, respeitando suporte do dispositivo.
- Exibir como referência os últimos dados registrados para o exercício, como carga e repetições.
- Não recomendar automaticamente aumento de carga ao atingir o topo da faixa de repetições.
- Permitir encerrar um treino parcialmente concluído.
- Em encerramentos parciais, registrar somente exercícios e séries efetivamente concluídos.

## 5. Finalização e histórico de sessões

Ao finalizar, apresentar resumo com:
- Duração.
- Exercícios realizados.
- Séries válidas.
- Repetições.
- Volume total, conforme regra de cálculo definida na implementação.

Outros comportamentos:
- Permitir salvar/compartilhar o resumo como imagem.
- O resumo deverá ter aparência consistente para treinos completos e parciais.
- Sessões finalizadas poderão ser editadas posteriormente nos exercícios e nas séries.
- Permitir adicionar, editar e excluir observações/notas da sessão.
- Permitir excluir sessões antigas mediante confirmação.
- A exclusão deverá refletir nas estatísticas e históricos derivados.
- Permitir pesquisar sessões por exercício e filtrar por treino.

## 6. Dicas e ajuda

- Disponibilizar lista fixa de dicas de treino.
- Não haverá categorias, pesquisa, favoritos ou compartilhamento de dicas.
- FAQ geral organizado por tópicos e com pesquisa.

## 7. Compartilhamento de treinos

- Permitir compartilhar treinos completos.
- Não permitir compartilhar exercícios isolados.
- Exceção: treino com apenas um exercício pode ser compartilhado.
- Conteúdo compartilhado poderá ser visualizado por qualquer pessoa.
- Importação exigirá uma conta existente.
- Compartilhamento e importação serão gratuitos.
- Conteúdo compartilhado não terá prazo de expiração enquanto permanecer publicado e elegível.
- Treinos importados serão cópias independentes.
- Alterações ou exclusão do original não deverão modificar cópias já importadas.
- A contagem de importações poderá ser exibida conforme o recurso de compartilhamento definido no projeto; preservar a decisão de exibir a quantidade de vezes que o conteúdo foi importado.

## 8. Evolução dos treinos

O histórico, calendário e estatísticas dos treinos ficarão na área principal **Evolução → Treinos**, e não como uma página separada dentro do módulo Treinos.

Ver `EVOLUCAO.md` para os detalhes de calendário, filtros e indicadores.
