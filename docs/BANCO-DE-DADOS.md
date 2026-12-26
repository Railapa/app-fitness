# Banco de dados e persistência

## 1. Tecnologias

- PostgreSQL como banco de dados relacional.
- Prisma ORM para definir o modelo, realizar operações e gerenciar migrações.
- A modelagem detalhada será feita gradualmente durante a implementação do backend.

## 2. Grupos conceituais de dados

### 2.1. Usuários e contas
- Conta e identificador do usuário.
- Dados básicos de perfil.
- Preferências e configurações.
- Referência ao provedor/identidade de autenticação, conforme a solução escolhida.
- Registro da versão dos termos aceitos, quando aplicável.

### 2.2. Treinos
- Exercícios do sistema e exercícios criados pelo usuário.
- Treinos preparados pelo sistema e treinos pessoais.
- Relação entre treinos e exercícios.
- Sessões executadas.
- Exercícios e séries registrados em cada sessão.
- Notas e informações necessárias ao histórico.

### 2.3. Nutrição
- Alimentos personalizados.
- Referências a alimentos consultados em API externa, quando necessário.
- Refeições e itens alimentares registrados por data.
- Receitas e ingredientes.
- Refeições favoritas.
- Rotinas alimentares e seus itens.
- Metas nutricionais por data, incluindo metas distintas para treino e descanso.
- Registros de água.
- Notas e fotos associadas a refeições, quando utilizadas.

### 2.4. Evolução corporal
- Registros de peso por data.
- Registros de medidas corporais.
- Metas de peso e medidas.
- Fotografias datadas.
- Observações associadas aos registros.

### 2.5. Compartilhamento
- Conteúdos publicados.
- Identificação do autor e tipo de conteúdo.
- Importações/contagens, conforme necessário.
- Cópias importadas independentes dos originais.

## 3. Persistência: o que vai em cada lugar

- Dados estruturados e persistentes: PostgreSQL.
- Imagens, fotos e arquivos: serviço de armazenamento de arquivos; o banco guarda referências/URLs e metadados necessários.
- Estado temporário da interface: memória/estado do frontend.
- Dados locais para eventual suporte offline: armazenamento local do dispositivo, somente se o recurso for implementado com estratégia de sincronização segura.

## 4. Integridade e relacionamentos

- Registros pertencem a um usuário quando forem privados.
- Relações entre treinos e exercícios devem permitir recuperar a composição do treino.
- Sessões devem preservar os dados necessários para reconstruir o que foi executado.
- Registros alimentares históricos devem preservar os valores nutricionais do momento do registro.
- Receitas devem relacionar ingredientes e quantidades.
- Cópias importadas devem ser independentes do conteúdo original.
- Regras de exclusão devem evitar apagar dados independentes ou deixar referências inválidas.

## 5. Modelagem gradual

Não é necessário decidir agora todas as tabelas, colunas, índices e relacionamentos. Durante a implementação:
1. Definir a funcionalidade que será desenvolvida.
2. Identificar quais dados precisam ser persistidos.
3. Definir entidades, campos, chaves e relacionamentos necessários.
4. Criar/ajustar o schema Prisma.
5. Criar migração.
6. Testar criação, consulta, atualização e exclusão.
7. Revisar integridade e autorização.

Evitar criar tabelas ou campos sem necessidade funcional clara.

## 6. Exclusão e retenção

- Exclusão de conta deverá remover dados pessoais conforme política definida.
- Conteúdo publicado pelo usuário deverá deixar de estar disponível na biblioteca pública.
- Cópias independentes já importadas por outros usuários permanecem.
- Histórico alimentar deve manter snapshots nutricionais para que mudanças em receitas/alimentos não alterem registros antigos.

## 7. Modelo para a montagem de treinos (26/12/2026)

Primeira versão do recorte descrito em `TREINOS.md`, seção 9. Sessões executadas ainda serão modeladas, em tabelas separadas do planejamento.

```text
User:             id, name
Exercise:         id, userId (pode ser nulo), name, muscle, equipment, observation
Workout:          id, userId, name, observation
WorkoutExercise:  id, workoutId, exerciseId, position, restSeconds, observation
ExerciseSet:      id, workoutExerciseId, position, type, minReps, maxReps
FavoriteExercise: userId, exerciseId
```

- `Exercise.userId` nulo indica um exercício-modelo: todos podem ver, ninguém altera pelo aplicativo.
- `WorkoutExercise` e `ExerciseSet` não têm `userId`: o dono é o do treino, e a API deve conferi-lo por esse caminho.
- A chave de `FavoriteExercise` é o par `userId` + `exerciseId`.
- `position` define a ordem dos exercícios no treino e das séries no exercício.
- `type` é aquecimento, preparatória ou válida. `minReps` não pode ser maior que `maxReps`.
