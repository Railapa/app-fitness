# Módulo de Nutrição

## 1. Objetivo

Permitir registrar alimentos e refeições, acompanhar calorias e macronutrientes, organizar receitas e rotinas alimentares e registrar ingestão de água.

## 2. Configuração inicial

- Ao entrar em Nutrição pela primeira vez, apresentar uma tela de boas-vindas e botão para iniciar questionário.
- Utilizar idade, peso, altura e sexo já informados no perfil.
- Perguntar nível de atividade física e objetivo nutricional.
- Calcular uma estimativa de calorias e macronutrientes.
- Permitir que o usuário personalize os valores sugeridos.
- Permitir metas diferentes para dias de treino e dias de descanso.
- Permitir definir manualmente metas para qualquer data, inclusive datas futuras.
- Alterações nos dados de perfil que participam dos cálculos deverão atualizar os cálculos pertinentes.
- Exibir aviso discreto de que os valores são estimativas e não substituem orientação profissional.

## 3. Tela inicial de Nutrição

A tela inicial deverá apresentar:
- Cartão de calorias com meta, consumo e saldo restante.
- Indicadores compactos de macronutrientes e indicação quando ultrapassar a meta.
- Cartão de hidratação com total e progresso da meta diária.
- Atalhos rápidos para adicionar água.
- Cartões das refeições do dia, com alimentos registrados e totais nutricionais.
- Acesso rápido para adicionar alimentos/refeições.

A meta de calorias deverá aparecer na área de Nutrição, não na tela geral do aplicativo.

### 3.1. Hidratação rápida

- Água será o único tipo de bebida acompanhado.
- Permitir adicionar quantidades rápidas de 200 ml, 300 ml e 500 ml.
- Permitir informar uma quantidade personalizada.
- Exibir total e progresso em relação à meta diária.

## 4. Registro alimentar e refeições

- Permitir registrar quantas refeições forem necessárias por dia.
- Exibir seletor semanal de dias na parte superior, com navegação entre semanas.
- Permitir selecionar dias passados, atuais e futuros; as opções de registro deverão ser equivalentes.
- Oferecer inicialmente refeições como café da manhã, almoço, lanche e jantar.
- Permitir adicionar, renomear, excluir e reordenar refeições.
- Preservar a ordem personalizada escolhida pelo usuário.
- Permitir observação e foto opcional por refeição.
- Exibir totais de calorias e macronutrientes por refeição e por dia.
- Não exibir horário de consumo dos alimentos.
- Não criar uma observação geral separada para o dia; notas poderão ser associadas a uma refeição ou ao dia conforme o fluxo de registro definido.

## 5. Catálogo de alimentos

- Disponibilizar pesquisa e filtros.
- Integrar uma API externa para consultar alimentos e informações nutricionais, como calorias, proteínas, carboidratos e gorduras.
- Calcular valores nutricionais proporcionalmente à quantidade consumida.
- Disponibilizar seção de alimentos recentes.
- Disponibilizar área separada para alimentos personalizados.
- Permitir cadastrar alimentos manualmente, informando nome, porção e valores nutricionais.
- Permitir leitura de código de barras para pesquisar o produto **somente na base de dados externa**.
- Se o produto não for encontrado pela leitura do código de barras, oferecer cadastro manual.
- Não pesquisar o código de barras entre os alimentos personalizados do usuário.
- Produtos encontrados na base externa não poderão ter seus dados nutricionais editados diretamente; o usuário poderá ajustar a quantidade consumida.

## 6. Receitas personalizadas

- Criar receitas com nome, ingredientes e quantidades.
- Calcular valores nutricionais com base nos ingredientes.
- Informar número de porções e calcular valores por porção.
- Registrar quantidade de porções consumidas.
- Permitir ajustar quantidade de porções após adicionar ao registro alimentar.
- Permitir foto e descrição opcionais.
- Disponibilizar categorias, incluindo “Outra”.
- Pesquisar por nome e filtrar por categoria.
- Listar em ordem alfabética.
- Exibir calorias na prévia da lista.
- Permitir favoritar receitas.
- Permitir editar e excluir receitas.
- Edição/exclusão da receita não deverá alterar registros alimentares históricos, que preservam os valores nutricionais registrados originalmente.
- Quando um alimento utilizado em receita for alterado, somente as receitas afetadas deverão ter seus cálculos atualizados.

## 7. Refeições favoritas

- Permitir favoritar refeições completas.
- Permitir definir nome personalizado.
- Permitir editar e excluir favoritas.
- Adicionar uma refeição favorita a qualquer refeição/dia.
- Ao reutilizar, criar um novo registro independente.
- Alterações ou exclusões da favorita não deverão modificar registros alimentares anteriores.

## 8. Rotinas alimentares

- Permitir salvar várias rotinas alimentares.
- Uma rotina poderá ter nome, descrição e imagem de capa.
- Rotinas não terão categorias de refeições obrigatórias.
- Permitir adicionar, remover, substituir e editar refeições dentro da rotina.
- Permitir metas personalizadas na rotina; caso não existam, utilizar metas gerais aplicáveis.
- Exibir totais nutricionais da rotina.
- Permitir pesquisar por nome, listar alfabeticamente e favoritar.
- Rotinas compartilhadas deverão aparecer na lista sem selo especial de “importada”.
- Permitir compartilhar rotinas completas, inclusive rotinas vazias.
- Ao aplicar rotina a um dia, avisar se já existem refeições registradas para evitar duplicações.
- Permitir selecionar quais refeições da rotina serão adicionadas.
- Adicionar as refeições selecionadas sem substituir as já existentes.
- O resumo antes da aplicação deverá considerar apenas as refeições selecionadas.
- Permitir salvar um dia alimentar como rotina, incluindo refeições, alimentos, receitas, quantidades e metas personalizadas.
- Permitir revisar/editar a rotina antes de salvá-la.
- Permitir renomear rotinas.
- Rotinas importadas serão cópias independentes; alterações ou exclusões não afetarão o original nem registros já realizados.

## 9. Resumo semanal

- Resumo de segunda-feira a domingo.
- Navegação entre semanas por setas.
- Apresentar totais de calorias e macronutrientes.
- Comparar o acumulado da semana com as metas acumuladas correspondentes.
- Mostrar metas, consumido e saldo restante ou excedido.
- Permitir nota semanal opcional.
- Atualizar automaticamente conforme os registros forem alterados.
- Não incluir médias diárias, gráficos ou mensagens automáticas nesta seção.

## 10. Relatórios em PDF

Permitir gerar PDF de:
- Registro alimentar de 7 dias, 30 dias ou período personalizado.
- Alimentos, receitas, quantidades, calorias e macronutrientes por data e refeição.
- Notas de refeições de forma opcional e discreta.
- Totais nutricionais.
- Totais diários de água.
- Resumo semanal.
- Evolução corporal, incluindo gráfico de peso, medidas, metas, fotos datadas e notas.

Preferências:
- Orientação retrato ou paisagem.
- Sem página de capa.
- Cabeçalho discreto, com nome e demais informações no topo.
- O relatório deverá ser legível e não visualmente poluído.

## 11. Dicas de Nutrição

- Lista de aproximadamente 15 a 20 dicas fixas.
- Temas: alimentação equilibrada, macronutrientes, hidratação, leitura de rótulos e organização alimentar.
- Texto curto com ícones simples.
- Sem pesquisa, categorias, favoritos ou sugestões dos usuários.

## 12. Compartilhamento

- Permitir compartilhar receitas personalizadas, refeições completas e rotinas alimentares completas.
- Não permitir compartilhar alimentos individuais.
- Importações serão cópias independentes.
- Alterar ou excluir uma cópia importada não deverá afetar o original.
- Exibir quantidade de importações conforme definido para os conteúdos compartilháveis.

## 13. Histórico e limites

- Navegação entre dias será feita pela tela de Nutrição.
- Não criar uma página de histórico separada dentro do módulo.
- Não haverá mudança automática de metas de um dia para outro; metas por data serão definidas manualmente.
- Não haverá opção de apagar todos os registros de um dia de uma só vez; exclusões serão individuais.
- Não haverá seção de conquistas ou gamificação nutricional.
- Não incluir outros tipos de bebidas além de água no acompanhamento de hidratação.
