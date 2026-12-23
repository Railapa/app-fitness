# Requisitos gerais

## 1. Requisitos funcionais gerais

### 1.1. Navegação principal

A navegação principal deverá oferecer acesso às áreas:
- **Início**: visão geral e atalhos.
- **Treinos**: organização e execução de treinos.
- **Nutrição**: alimentação, receitas, rotinas e hidratação.
- **Evolução**: duas áreas internas, **Treinos** e **Corpo**.
- **Perfil/Configurações**: dados da conta e preferências.

A disposição visual exata da navegação poderá ser definida durante a implementação da interface, respeitando a prioridade mobile-first.

### 1.2. Conta e autenticação

- Cadastro e login por e-mail e senha ou Google.
- Uma única conta por endereço de e-mail, independentemente do método de cadastro.
- Usuários que utilizarem e-mail e senha deverão verificar o endereço de e-mail.
- Para login Google, considerar a verificação fornecida pelo provedor.
- Recuperação de senha por link enviado por e-mail para contas com senha.
- Manter sessão ativa até logout ou expiração conforme política de autenticação.
- Confirmar antes de encerrar sessão.
- Aceitar Termos de Uso e Política de Privacidade no cadastro e registrar a versão aceita.

### 1.3. Perfil

- Informações básicas: idade, peso, altura e sexo.
- Esses dados poderão ser utilizados nos cálculos da Nutrição.
- Alterações posteriores deverão refletir nos cálculos que dependem dessas informações.
- Foto de perfil opcional, com possibilidade de adicionar, alterar ou remover.
- Não haverá biografia ou descrição de perfil.
- Conteúdo compartilhado não deverá expor dados privados do perfil.

### 1.4. Exclusão e portabilidade da conta

- Exclusão permanente da conta mediante confirmação.
- A exclusão deverá remover os dados pessoais associados, incluindo treinos, exercícios personalizados, dados de nutrição, receitas, fotos e evolução corporal.
- Conteúdos originalmente compartilhados pelo usuário deverão ser removidos da biblioteca pública.
- Cópias já importadas por outras pessoas permanecerão independentes.
- Disponibilizar exportação dos dados pessoais em arquivo ZIP.
- Não foi definida exclusão isolada de todos os registros mantendo a conta.

### 1.5. Configurações gerais

- Idioma: português do Brasil ou inglês, selecionado manualmente.
- Aparência: tema escuro padrão e opção manual de tema claro.
- Controle global para ativar/desativar notificações.
- Lembrete de hidratação configurável: ativar/desativar, intervalo e horário inicial/final.
- Notificações serão notificações do dispositivo/navegador, sujeitas ao suporte e às permissões da plataforma.
- Som padrão do sistema; não foi solicitada prévia de sons.
- Restaurar configurações gerais e preferências de treino para os padrões mediante confirmação, sem apagar dados pessoais.
- Alterações de configuração devem ser aplicadas imediatamente.
- Não oferecer limpeza manual de cache.

### 1.6. Ajuda e dicas

- FAQ com tópicos organizados, pesquisa e respostas fixas.
- Não foi definida função de contato com suporte dentro do aplicativo.
- Dicas de Treinos e Nutrição serão listas fixas, sem sistema de sugestões dos usuários.
- Dicas de Nutrição: aproximadamente 15 a 20 conteúdos curtos sobre alimentação equilibrada, macronutrientes, hidratação, leitura de rótulos e organização.
- Dicas de Treinos: lista fixa, sem categorias, pesquisa, favoritos ou compartilhamento.

## 2. Requisitos não funcionais

### 2.1. Usabilidade e responsividade

- Abordagem mobile-first.
- Layout adaptável a celulares, tablets e computadores.
- Priorizar uso em celular, sem prejudicar telas maiores.
- Interface simples, moderna, organizada e consistente.
- Formulários, mensagens, estados vazios e carregamentos claros.
- Acessibilidade: contraste adequado, textos legíveis, rótulos e não depender apenas de cores.

### 2.2. Desempenho e confiabilidade

- Carregamento e navegação eficientes.
- Evitar complexidade desnecessária.
- Tratar erros de forma previsível e apresentar mensagens compreensíveis.
- Preservar consistência dos dados em operações de criação, edição, exclusão e sincronização.

### 2.3. Segurança e privacidade

- Usuários só podem acessar e alterar os próprios dados privados.
- Validar dados no frontend e, obrigatoriamente, no backend.
- Proteger rotas e operações da API.
- Utilizar HTTPS em produção.
- Não expor segredos no código do frontend ou no repositório.
- Minimizar dados pessoais coletados e respeitar a Política de Privacidade.

### 2.4. Conectividade e funcionamento offline

- A aplicação deverá funcionar normalmente conectada à internet.
- É desejável oferecer algum funcionamento offline, desde que seja viável sem gerar custos adicionais relevantes.
- Se implementado, priorizar recursos que possam ser armazenados localmente com segurança e sincronizados quando a conexão retornar.
- A sincronização deverá tratar conflitos e evitar duplicação ou perda de registros.
- Não assumir que todas as funções estarão disponíveis offline: autenticação inicial, consultas a APIs externas, compartilhamento e sincronização dependem de conexão.
- Se o suporte offline aumentar muito a complexidade ou o custo, priorizar uma experiência online confiável e documentar a limitação antes de implementar.

### 2.5. Compatibilidade

- Suporte aos navegadores modernos.
- PWA quando suportada.
- Capacitor futuramente, após a versão web funcional, se houver necessidade de distribuição/recursos nativos.

## 3. Restrições e decisões de escopo

- A versão inicial será gratuita, sem assinaturas ou planos.
- Não há publicação em lojas na primeira etapa.
- Não adicionar recursos não aprovados sem discutir sua necessidade.
- Não implementar geração automática de treinos personalizados a partir do questionário inicial.
- Não sugerir automaticamente aumento de carga quando o usuário atingir o topo da faixa de repetições.
- Não adicionar recursos de gamificação, conquistas ou rankings que não foram definidos.
