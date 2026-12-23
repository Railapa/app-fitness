# Regras de negócio transversais

Este documento reúne regras que afetam mais de um módulo. Os requisitos específicos continuam detalhados nos arquivos `TREINOS.md`, `NUTRICAO.md` e `EVOLUCAO.md`.

## 1. Propriedade e isolamento dos dados

- Cada usuário deve acessar e alterar somente seus próprios dados privados.
- Dados privados não devem ser expostos em conteúdos compartilhados.
- A API deverá validar a propriedade dos registros em todas as operações relevantes.
- A interface não é uma barreira de segurança; a autorização deve ser aplicada no backend.

## 2. Histórico e preservação de registros

- Registros históricos devem preservar os dados relevantes existentes no momento em que foram registrados.
- Alterar ou excluir uma receita não deve reescrever registros alimentares anteriores.
- Alterar ou excluir uma refeição favorita não deve alterar refeições já registradas.
- Alterar ou excluir uma rotina não deve modificar registros alimentares já realizados nem cópias independentes.
- Sessões de treino finalizadas podem ser editadas nos exercícios e séries; estatísticas e históricos derivados devem refletir os dados atualizados.
- Excluir uma sessão deve remover sua contribuição dos indicadores derivados.

## 3. Conteúdo compartilhado e importado

- Compartilhamento é destinado a unidades completas: treinos, receitas, refeições completas e rotinas alimentares.
- Não compartilhar exercícios isolados nem alimentos individuais.
- Exceção: um treino contendo somente um exercício pode ser compartilhado.
- Importar exige conta.
- Compartilhamento/importação gratuitos e sem prazo de expiração enquanto o conteúdo original estiver publicado.
- Importações são cópias independentes.
- Alterações e exclusões no original não alteram cópias já importadas.
- Excluir a conta do criador remove seu conteúdo original da biblioteca pública, mas não remove cópias independentes já importadas.
- Não compartilhar informações privadas do criador.

## 4. Datas e metas

- O usuário poderá registrar alimentação em datas passadas, atuais e futuras.
- Metas nutricionais poderão ser ajustadas manualmente para qualquer data, inclusive futura.
- Não alterar metas automaticamente com base no dia anterior.
- Peso poderá ser registrado em qualquer data, com no máximo um registro por data.
- O histórico de treinos e evolução deve preservar as datas originais dos registros.

## 5. Exclusões e confirmações

- Operações destrutivas relevantes, como excluir sessão ou conta, devem solicitar confirmação.
- Não oferecer exclusão em massa de todos os registros de um dia alimentar.
- A exclusão da conta deverá explicar o impacto sobre os dados pessoais e conteúdo compartilhado.

## 6. Cálculos e dados nutricionais

- Valores de calorias e macronutrientes sugeridos são estimativas.
- O usuário pode personalizar metas.
- Quantidades consumidas devem gerar cálculo proporcional a partir dos dados nutricionais cadastrados.
- Dados de produtos consultados em API externa não poderão ser editados diretamente na ficha externa; o usuário pode alterar a quantidade consumida.
- Alimentos personalizados podem ser cadastrados manualmente.
- Mudanças em alimento utilizado em receitas devem atualizar apenas as receitas afetadas, sem reescrever logs históricos.

## 7. Funcionamento offline e sincronização

- Suporte offline é desejável apenas se viável sem custo adicional relevante.
- Se implementado, operações locais pendentes devem ser sincronizadas quando a conexão retornar.
- Definir tratamento de conflito, duplicação, falha parcial e reenvio seguro antes de habilitar escrita offline.
- Recursos dependentes de serviços externos, como busca na API de alimentos, compartilhamento e importação, podem exigir conexão.
- Não anunciar suporte offline completo se apenas algumas telas ou dados estiverem disponíveis localmente.

## 8. Privacidade, conta e autenticação

- Um endereço de e-mail corresponde a uma única conta.
- Se o provedor de autenticação gerenciar credenciais, o backend deverá integrar-se a ele sem duplicar armazenamento de senhas.
- Se futuramente for implementada autenticação própria, armazenar apenas hashes de senha produzidos com algoritmo apropriado; nunca armazenar senhas em texto puro.
- Dados pessoais e fotos devem ser protegidos por permissões e controles de acesso.
