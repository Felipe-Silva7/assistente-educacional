<h1 align="center">
  <img src="./Frontend/src/assets/images/logo-clean-removebg.png" width="60" align="center" />
  <span>SIGA - Sistema Inteligente de Gestão Acadêmica</span>
</h1>

<p align="center">
  <img src="https://img.shields.io/static/v1?label=React&message=Frontend&color=blue&style=for-the-badge&logo=react"/>
  <img src="https://img.shields.io/static/v1?label=FastAPI&message=Backend&color=009688&style=for-the-badge&logo=fastapi"/>
  <img src="https://img.shields.io/static/v1?label=Bun&message=Runtime&color=fbf0df&style=for-the-badge&logo=bun"/>
  <img src="https://img.shields.io/static/v1?label=Supabase&message=Database&color=3ecf8e&style=for-the-badge&logo=supabase"/>
  <img src="https://img.shields.io/static/v1?label=TailwindCSS&message=CSS%20Framework&color=38B2AC&style=for-the-badge&logo=tailwind-css"/>
  <img src="https://img.shields.io/static/v1?label=Python&message=Language&color=3776AB&style=for-the-badge&logo=python"/>
  <img src="https://img.shields.io/static/v1?label=TypeScript&message=Language&color=3178C6&style=for-the-badge&logo=typescript"/>
  <img src="https://img.shields.io/static/v1?label=n8n&message=Automation&color=ea4b71&style=for-the-badge&logo=n8n"/>
  <img src="https://img.shields.io/static/v1?label=Docker&message=Container&color=2496ED&style=for-the-badge&logo=docker"/>
  <img src="https://img.shields.io/static/v1?label=Gemini&message=LLM&color=4285F4&style=for-the-badge&logo=google"/>
  <img src="https://img.shields.io/static/v1?label=Uvicorn&message=ASGI%20Server&color=499848&style=for-the-badge&logo=python"/>
</p>

> Hackathon Cultura Digital - Projeto em desenvolvimento.

---

### 📋 Tópicos

:small_blue_diamond: [Descrição do Projeto](#descrição-do-projeto)  
:small_blue_diamond: [O Papel da IA](#o-papel-da-ia-no-projeto-robot)  
:small_blue_diamond: [Funcionalidades e Requisitos](#funcionalidades-e-requisitos-heavy_check_mark)  
:small_blue_diamond: [Tecnologias Utilizadas](#tecnologias-utilizadas-books)  
:small_blue_diamond: [Como Rodar a Aplicação](#como-rodar-a-aplicação-arrow_forward)  
:small_blue_diamond: [Boas Práticas de Desenvolvimento](#boas-práticas-de-desenvolvimento-pushpin)  
:small_blue_diamond: [Equipe](#desenvolvedores-octocat)

---

## Descrição do Projeto

<p align="justify">
  O <strong>SIGA (Sistema Inteligente de Gestão Acadêmica)</strong> é uma aplicação web desenvolvida para apoiar professores da educação básica no planejamento e criação de materiais didáticos.
</p>

<p align="justify">
  Atendendo ao proposto no <strong>Hackathon de Cultura Digital</strong>, o sistema é focado no usuário único (o professor) e utiliza <strong>Inteligência Artificial Generativa</strong> para automatizar a criação de disciplinas, unidades de ensino, planos de aula, atividades avaliativas e slides, tudo estritamente alinhado à <strong>Base Nacional Comum Curricular (BNCC)</strong>.
</p>

---

## Uso de IA Assistida no Desenvolvimento :robot:

Conforme estabelecido no edital do Hackathon, é necessário esclarecer o papel da Inteligência Artificial no desenvolvimento desta solução. A equipe utilizou ferramentas de IA generativa como **assistente de desenvolvimento**, atuando como um "segundo cérebro" para otimizar o processo de criação do sistema.

### Como a IA foi utilizada pela equipe:

1. **Aceleração de Tarefas Repetitivas**: Utilizamos IA para gerar código boilerplate, estruturas de componentes React, configurações de API e scripts de automação, reduzindo significativamente o tempo gasto em tarefas mecânicas.

2. **Auxílio na Resolução de Problemas**: A IA foi consultada para debugging, sugestões de otimização de código e esclarecimento de dúvidas técnicas sobre bibliotecas e frameworks utilizados no projeto.

3. **Documentação e Padronização**: Parte da documentação técnica e comentários de código foram elaborados com assistência de IA, garantindo clareza e consistência na comunicação técnica.

4. **Prototipagem Rápida**: Durante a fase inicial, a IA auxiliou na criação de protótipos de interface e na estruturação da arquitetura do sistema.

### Domínio Total da Solução

É importante ressaltar que, embora a IA tenha sido uma ferramenta valiosa no processo de desenvolvimento, **toda a equipe possui domínio completo sobre a solução implementada**. Cada membro é capaz de explicar, modificar e expandir qualquer parte do código, desde a arquitetura do backend até os componentes do frontend. A IA foi utilizada como ferramenta de produtividade, não como substituta do conhecimento técnico da equipe.

---

## Arquitetura de IA do Sistema :gear:

O SIGA utiliza uma arquitetura sofisticada de Inteligência Artificial para gerar materiais didáticos personalizados e fornecer assistência completa aos professores. O sistema combina **n8n** (automação de workflows), **Gemini API** (modelo de linguagem), **RAG** (Retrieval-Augmented Generation) e **Supabase** (banco vetorial).

### Fluxo de Geração de Conteúdo

```mermaid
graph LR
    A[Frontend - Dados do Usuário] --> B[n8n Workflow]
    B --> C[Validação e Extração]
    C --> D[Busca Vetorial - Supabase]
    D --> E[Embeddings - HuggingFace]
    E --> F[Gemini API + Prompt Contextualizado]
    F --> G[Validação 1 - Estrutura]
    G --> H[Validação 2 - BNCC]
    H --> I[Retorno ao Frontend]
```

#### Etapas do Processo:

1. **Captura de Dados**: O professor preenche informações no frontend (disciplina, série, tema da aula, etc.).

2. **Orquestração n8n**: Os dados são enviados para um workflow automatizado no n8n, que valida e extrai as informações mais relevantes.

3. **Busca Vetorial (RAG)**: O sistema realiza uma busca semântica no Supabase utilizando embeddings gerados pelo HuggingFace. Essa busca recupera trechos relevantes da BNCC e diretrizes do MEC relacionados ao tema solicitado.

4. **Geração com Gemini**: O contexto recuperado é combinado com um prompt especializado e enviado para a Gemini API, que gera o conteúdo didático (plano de aula, atividade avaliativa ou slides).

5. **Validações**: O conteúdo gerado passa por duas camadas de validação:
   - **Validação de Estrutura**: Verifica se o formato está correto (seções obrigatórias, campos preenchidos).
   - **Validação BNCC**: Confirma o alinhamento com as competências e habilidades da Base Nacional Comum Curricular.

6. **Entrega**: O material validado é retornado ao frontend e apresentado ao professor, que pode editar, salvar ou exportar.

### Assistente de Documentos Inteligente

Além da geração de materiais, o SIGA conta com um **assistente de IA conversacional** especializado na análise de documentos enviados (PDFs e materiais didáticos), que atua como um suporte direto ao professor:

#### Funcionalidades do Assistente:

- **Análise de Documentos PDF**: 
  - *Exemplo*: "Resuma os pontos principais deste PDF sobre BNCC"
  - *Resposta*: Extrai e resume as competências e habilidades principais do documento.

- **Consulta a Materiais Enviados**:
  - *Exemplo*: "Com base no material que enviei, crie 3 perguntas de múltipla escolha"
  - *Resposta*: Gera questões contextualizadas diretamente do conteúdo do seu arquivo.

- **Extração de Informações**:
  - *Exemplo*: "Quais são as metas de aprendizagem citadas no plano de ensino anexo?"
  - *Resposta*: Identifica e lista as metas específicas encontradas no documento.

- **Suporte Pedagógico sobre Arquivos**:
  - Esclarecimento de dúvidas sobre conteúdos de PDFs.
  - Sugestões de atividades baseadas nos materiais enviados.
  - Adaptação de textos complexos para diferentes níveis de ensino.

O assistente utiliza um pipeline RAG especializado para processar os arquivos enviados pelo professor, garantindo que as respostas sejam baseadas estritamente nos documentos fornecidos.

---

## Automação com n8n :link:

O **n8n** é a plataforma de automação que orquestra a inteligência do sistema, atuando como o intermediário entre o Frontend e os modelos de IA (Gemini).

- **Orquestração de Workflows**: Gerencia fluxos complexos, desde a validação de entrada até a entrega de conteúdo estruturado.
- **Integração BNCC**: Realiza a busca vetorial no Supabase para garantir que todo conteúdo gerado esteja alinhado às habilidades da BNCC.
- **Processamento de Respostas**: Limpa e valida os dados retornados pela IA, garantindo que o frontend receba informações prontas para uso.

Para mais detalhes sobre a configuração e funcionamento dos fluxos, veja a [documentação dedicada ao n8n](n8n-workflows/n8n.md).

---

## Funcionalidades e Requisitos :heavy_check_mark:

O sistema atende integralmente aos Requisitos Funcionais (RF) do edital:

| Código | Funcionalidade | Implementação no SIGA |
| :---: | :--- | :--- |
| **RF01** | **Gerenciamento de Disciplinas** | Cadastro de disciplinas (ex: Matemática, História) e associação com séries escolares. |
| **RF02** | **Criação Manual de Unidades** | Interface para o professor definir temas de aula manualmente e gerar conteúdo a partir deles. |
| **RF03** | **Sugestão Automática (IA)** | O sistema sugere trilhas de unidades/aulas baseadas na disciplina e ano selecionados, usando a BNCC. |
| **RF04** | **Geração de Planos de Aula** | Geração detalhada de roteiros de aula com objetivos, duração e metodologia. |
| **RF05** | **Atividades Avaliativas** | Criação automática de provas e exercícios com gabarito, contextualizados com a unidade. |
| **RF06** | **Geração de Slides (Opcional)** | Geração de estrutura de slides e conteúdo visual para suporte em sala de aula (Recurso Extra). |

---

## Tecnologias Utilizadas :books:

### Frontend

- **React**: Interface moderna e reativa.
- **Bun**: Runtime e bundler de alta performance.
- **Tailwind CSS**: Estilização responsiva e tema dark/light mode.

### Backend

- **Python 3.11+**: Linguagem base.
- **FastAPI**: Framework web de alta performance para a API.
- **Supabase**: Banco de dados (PostgreSQL) e Vetor Store para RAG.
- **LangChain / LlamaIndex**: Orquestração da IA e fluxos de RAG.
- **Docker**: Containerização da aplicação.

---

## Pré-requisitos

Antes de começar, você precisará ter instalado em sua máquina:

- [Bun](https://bun.sh/) (para o Frontend).
- Uma chave de API do Gemini(configurada no `.env`).

---

## Como Rodar a Aplicação :arrow_forward:

### 1. Configuração do Ambiente

Clone o repositório:

```bash
git clone https://github.com/Felipe-Silva7/assistente-educacional
cd assistente-educacional
```

### 2. Executando o Backend (API)

O backend utiliza **FastAPI** e **uv** para gerenciamento de dependências.

#### Opção A: Usando Docker (Recomendado)

```bash
cd Backend
docker compose -f docker/docker-compose.yml up --build
```

#### Opção B: Execução Local com `uv`

1. Instale o [uv](https://github.com/astral-sh/uv).
2. Navegue até a pasta do backend e instale as dependências:
   ```bash
   cd Backend
   uv sync
   ```
3. Configure o arquivo `.env` com suas credenciais (Supabase, OpenAI/Gemini, etc).
4. Inicie o servidor:
   ```bash
   uv run uvicorn app.main:app --reload
   ```

> O Backend estará rodando em `http://localhost:8000`. Acesse a documentação interativa em `/api/v1/docs`.

### 3. Executando o Frontend

O frontend utiliza **React**, **TypeScript** e **Bun**.

1. Instale o [Bun](https://bun.sh/).
2. Navegue até a pasta do frontend:
   ```bash
   cd Frontend
   ```
3. Instale as dependências e rode o servidor de desenvolvimento:
   ```bash
   bun install
   bun dev
   ```

> O Frontend estará acessível em `http://localhost:3000`.

### 4. Acesso Remoto e Mobile (Ngrok)

O **Ngrok** é uma ferramenta que cria um túnel seguro do seu ambiente local para a internet, permitindo que você acesse seu projeto de qualquer lugar (como um celular) sem precisar configurar firewalls ou IPs públicos.

#### Configuração do Token
Antes de começar, você precisa configurar seu token de autenticação (authtoken) para liberar recursos como o uso de arquivos de configuração e evitar limites restritos:
1. Obtenha seu token em [dashboard.ngrok.com](https://dashboard.ngrok.com/get-started/your-authtoken).
2. Configure o token no arquivo `Frontend/ngrok.yml` ou via terminal:
   ```bash
   ngrok config add-authtoken SEU_TOKEN_AQUI
   ```

#### Como Rodar
Para testar a aplicação em dispositivos móveis ou redes externas utilizando o **Ngrok**, é necessário utilizar o **Proxy Educacional** incluído no projeto para garantir a compatibilidade de CORS e HMR.

1. **Inicie o Backend e Frontend** normalmente (portas 8000 e 3000).
2. **Inicie o Proxy** (em um novo terminal na pasta Frontend):
   ```bash
   bun run proxy.ts
   ```
   > O proxy rodará em `http://localhost:8080` e gerenciará o tráfego para ambos os servidores.
3. **Inicie o Ngrok** usando o arquivo de configuração (na pasta Frontend):
   ```bash
   ngrok start app --config=ngrok.yml
   ```
4. **Acesse a URL HTTPS** gerada pelo Ngrok no seu celular ou dispositivo externo.

O sistema detectará automaticamente o ambiente e ajustará as rotas da API para funcionar perfeitamente através do túnel.
 
---
 
## Boas Práticas de Desenvolvimento :pushpin:
 
Para garantir a organização e a qualidade do código durante o desenvolvimento do projeto, seguimos um fluxo de trabalho baseado em **GitFlow Simplificado**:
 
- **Branch `main`**: Reservada exclusivamente para o código em produção. É a versão estável e final entregue aos usuários.
- **Branch `develop`**: Branch principal de desenvolvimento. Todas as novas funcionalidades e correções são integradas aqui antes de irem para a `main`.
- **Fluxo de Trabalho**:
  - Não criamos branches adicionais a partir da `develop`. O desenvolvimento é feito diretamente ou integrado nela para manter a agilidade necessária.
- **Commits**:
  - Mensagens de commit claras e objetivas em **Português**.
  - Exemplos: `feat: adicionei suporte a geração de slides`, `fix: corrigi erro de login no mobile`.
 
---
 
## Layout da Aplicação

### Homepage

<p align="center">
  <img src="Frontend/docs/img/homepage.png" width="700"/>
</p>

### Login

<p align="center">
  <img src="Frontend/docs/img/login.png" width="700"/>
</p>

### Dashboard

<p align="center">
  <img src="Frontend/docs/img/dashboard.png" width="700"/>
</p>

### Modals

<p align="center">
  <img src="Frontend/docs/img/modals.png" width="700"/>
</p>

### Config

<p align="center">
  <img src="Frontend/docs/img/config.png" width="700"/>
</p>

---

## Desenvolvedores :octocat:

| [<img src="https://github.com/yMatheusFernandes.png" width=115><br><sub>Matheus Fernandes</sub>](https://github.com/yMatheusFernandes) |  [<img src="https://github.com/Felipe-Silva7.png" width=115><br><sub>Felipe Silva</sub>](https://github.com/Felipe-Silva7) |  [<img src="https://github.com/brennovic.png" width=115><br><sub>Brenno Victor</sub>](https://github.com/brennovic) |
| :---: | :---: | :---: |

---

## Licença

Este projeto está sob a licença [MIT](./LICENSE).

Copyright :copyright: 2026 - SIGA Team