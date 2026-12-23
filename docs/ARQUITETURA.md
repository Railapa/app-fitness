# Arquitetura e tecnologias

## 1. Direção arquitetural

A aplicação será desenvolvida primeiro como uma aplicação web com frontend e backend próprios. O objetivo é aprender desenvolvimento full-stack e manter controle sobre as regras de negócio, evitando serviços gerenciados que escondam toda a lógica central.

A arquitetura deve ser simples no início, organizada por responsabilidades e preparada para múltiplos usuários. Não antecipar abstrações ou infraestrutura que ainda não sejam necessárias.

## 2. Tecnologias escolhidas

### Frontend
- React.
- TypeScript.
- Tailwind CSS.
- PWA como possibilidade para instalação da aplicação web.

### Backend
- Node.js.
- TypeScript.
- Express.
- API própria para autenticação integrada, regras de negócio, validações e acesso aos dados.

### Banco de dados
- PostgreSQL.
- Prisma ORM para modelagem, consultas e migrações.
- Conhecimento de SQL continua relevante; Prisma não substitui os conceitos de SQL.

### Aplicativo móvel futuro
- Capacitor após a versão web funcional.
- Reutilizar a mesma base de código web.
- Plugins Capacitor poderão fornecer acesso a recursos nativos, como câmera, notificações, vibração e compartilhamento, conforme necessidade e compatibilidade.
- Não há necessidade de integrar Capacitor desde o início.
- Publicação nas lojas não faz parte do escopo inicial.

## 3. Responsabilidades

### Frontend
- Exibir telas e componentes.
- Gerenciar estado visual e interações.
- Validar campos para melhorar a experiência, sem substituir validação do backend.
- Consumir a API própria.
- Gerenciar estados de carregamento, erro, vazio e sucesso.
- Manter no estado do frontend apenas dados temporários de interface, quando apropriado.

### Backend
- Expor endpoints da API.
- Autenticar/autorizar solicitações por meio da estratégia de autenticação escolhida.
- Validar dados e aplicar regras de negócio.
- Controlar acesso aos registros de cada usuário.
- Utilizar Prisma para acessar PostgreSQL.
- Integrar serviços externos quando necessário.
- Tratar erros de forma consistente.

### Banco de dados
- Persistir dados estruturados e relacionais.
- Garantir integridade e relacionamentos.
- Armazenar referências para arquivos em serviço de armazenamento, em vez de guardar arquivos grandes diretamente em tabelas sem necessidade.

## 4. Integrações externas previstas

Ainda não foram escolhidos fornecedores específicos:
- API de alimentos e dados nutricionais.
- Provedor de autenticação (incluindo Google).
- Serviço de envio de e-mails.
- Serviço de armazenamento de imagens e fotografias.
- Hospedagem do frontend, backend e banco de dados.

Critérios para escolha:
- Custo gratuito ou baixo no início.
- Documentação clara.
- Segurança e confiabilidade.
- Facilidade de integração com TypeScript.
- Possibilidade de substituição futura sem reescrever toda a aplicação.

## 5. Fluxo geral

1. O frontend React apresenta a interface.
2. O frontend envia solicitações à API própria.
3. O backend Express autentica/autoriza e valida a solicitação.
4. A lógica de negócio é executada no backend.
5. Prisma acessa PostgreSQL quando há dados persistentes.
6. O backend consulta serviços externos quando necessário.
7. A resposta retorna ao frontend.

O frontend não deverá acessar diretamente o banco de dados.

## 6. Organização do código

Estrutura inicial sugerida, ajustável conforme o projeto crescer:

```text
projeto/
  frontend/
    src/
      components/
      pages/
      modules/
        training/
        nutrition/
        evolution/
      services/
      hooks/
      contexts/
      types/
      assets/
  backend/
    src/
      routes/
      controllers/
      services/
      middlewares/
      config/
      utils/
      types/
    prisma/
      schema.prisma
      migrations/
  .gitignore
  README.md
```

Não criar todas as pastas vazias antecipadamente. Adicionar estruturas quando forem necessárias.

## 7. Ambiente e segredos

- Utilizar variáveis de ambiente para configurações sensíveis.
- Manter arquivos de segredo fora do Git.
- Disponibilizar exemplos de configuração sem valores secretos.
- Separar configurações de desenvolvimento e produção.
- Não colocar chaves privadas ou credenciais no bundle do frontend.

## 8. Testes

- Testar cada funcionalidade durante sua implementação.
- Criar testes de lógica de negócio e API conforme a complexidade.
- Testar autenticação, autorização e isolamento de dados.
- Fazer testes integrados entre frontend, backend e banco.
- Verificar responsividade e compatibilidade.
- Avaliar desempenho e segurança antes da implantação.

## 9. Critérios técnicos

Preferir soluções:
- Com custo inicial baixo.
- Bem documentadas.
- Compatíveis com TypeScript.
- Fáceis de manter e aprender.
- Com complexidade proporcional ao estágio do projeto.
