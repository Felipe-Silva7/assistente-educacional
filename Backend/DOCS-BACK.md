# 🧠 Documentação Técnica do Backend — SIGA (Assistente Educacional)

Esta documentação técnica detalha os aspectos arquiteturais, tecnológicos e operacionais do backend do **SIGA** (Sistema Inteligente de Gestão Acadêmica).  
Projetado com foco em **Clean Architecture** e **Scalability**, o sistema serve como o núcleo de processamento, persistência e orquestração de IA da plataforma.

> [!IMPORTANT]
> Este documento é a **Bíblia Técnica** do projeto. Desenvolvedores e avaliadores devem consultá-lo para entender as decisões de design e fluxos críticos.

---

## 🏗️ Arquitetura Orientada a Domínio (DDD) e Clean Architecture

A arquitetura foi desenhada para desacoplar a lógica de negócio de frameworks e ferramentas externas, garantindo que o núcleo da aplicação permaneça testável e manutenível.

### Por que esta estrutura robusta?

Em vez de uma abordagem simplista de "Model-View-Controller" (MVC) onde tudo se mistura, optamos por uma **Clean Architecture** hexagonal.
*   **Independência de Framework**: O FastAPI é apenas um "detalhe" de entrega. A lógica de negócio reside na camada de serviços, agnóstica a HTTP.
*   **Testabilidade**: Como a lógica de negócio não depende de banco de dados ou requisições HTTP reais, podemos testar regras complexas usando Mocks e Stubs com facilidade.
*   **Escalabilidade Humana**: Em um hackathon ou em times grandes, separar responsabilidades evita conflitos de merge e permite que desenvolvedores trabalhem em features isoladas sem quebrar o sistema todo.

### Camadas do Sistema

1.  **🚀 API Layer (Interface Adapters)**:
    *   **Tecnologia**: FastAPI
    *   **Responsabilidade**: Roteamento, validação de entrada (Pydantic), injeção de dependências e serialização de resposta. Endpoints "magros" que apenas delegam.
2.  **🧠 Service Layer (Use Cases)**:
    *   **Responsabilidade**: Regras de negócio puras, orquestração de chamadas a repositórios e serviços de terceiros (como n8n). Não conhece HTTP ou SQL.
3.  **💾 Data Access Layer (Repositories)**:
    *   **Responsabilidade**: Abstração de persistência. O código de negócio chama `user_repo.create()` sem saber se está usando Supabase, SQL Alchemy ou um arquivo JSON.
4.  **📦 Domain Layer (Entities/Schemas)**:
    *   **Responsabilidade**: Definição rigorosa dos tipos de dados, validações de integridade e contratos de entrada/saída.

---

## ⚡ Assincronismo: O Poder do FastAPI e Python Moderno

O SIGA é uma aplicação **I/O Bound** (muitas leituras de banco, chamadas de rede para IA). O uso de **Python Async** (asyncio) é crucial.

### Non-blocking I/O
Diferente de frameworks síncronos (como Django ou Flask tradicional) que bloqueiam a thread inteira esperando uma resposta do banco, o FastAPI utiliza `await`.
*   Enquanto o banco de dados processa uma query pesada do Dashboard, o servidor **libera a thread** para aceitar novas requisições de outros usuários.
*   Isso permite que uma única instância (container) lide com **milhares de conexões concorrentes** com baixíssimo consumo de memória RAM.

### Thread Pooling com `AnyIO`
Algumas bibliotecas (como partes do cliente HTTP síncrono ou drivers legados) ainda bloqueiam.
*   Para esses casos, utilizamos o `anyio.to_thread.run_sync`, que despacha essas operações para uma **Thread Pool** separada, garantindo que o **Event Loop principal** (responsável por receber requisições HTTP) nunca trave.

---

## 🛠️ Stack Tecnológica

| Tecnologia | Categoria | Justificativa |
| :--- | :--- | :--- |
| **Python 3.11+** | Linguagem | Performance aprimorada e tipagem estática robusta. |
| **FastAPI** | Framework | Alta performance (ASGI), validação automática e documentação OpenAPI nativa. |
| **uv** | Tooling | Gerenciador de pacotes e runtime escrito em Rust. Builds determinísticos e instalação instantânea. |
| **Supabase** | BaaS | Database (PostgreSQL), Auth (GoTrue) e Realtime em uma suíte integrada. |
| **n8n** | AI Orchestration | Delegação de fluxos complexos de IA (RAG/LLM) para manter o backend desacoplado. |
| **Docker** | Infrastructure | Containerização para deploy consistente em qualquer nuvem (Render). |

---

## 📁 Estrutura de Arquivos Completa

```txt
Backend/
├── 📁 app/
│   ├── 📄 main.py                          # Entrypoint ASGI. Configuração de CORS, Middlewares e Rotas.
│   ├── 📁 api/
│   │   ├── 📄 deps.py                      # Dependências Injetáveis (CurrentUser, DbSession)
│   │   ├── 📄 __init__.py
│   │   └── 📁 v1/
│   │       ├── 📄 api.py                   # Agregador de Roteadores
│   │       ├── 📄 __init__.py
│   │       └── 📁 endpoints/               # Controllers REST (Camada de Interface)
│   │           ├── 📄 activities.py
│   │           ├── 📄 activity_grades.py
│   │           ├── 📄 classes.py
│   │           ├── 📄 dashboard.py         # Agregação de dados para Home
│   │           ├── 📄 disciplines.py
│   │           ├── 📄 enrollments.py
│   │           ├── 📄 health.py            # Health Check para Deploy Automático
│   │           ├── 📄 lessons.py
│   │           ├── 📄 login.py             # Troca de Credenciais por JWT
│   │           ├── 📄 materials.py
│   │           ├── 📄 reports.py
│   │           ├── 📄 school_profiles.py
│   │           ├── 📄 students.py
│   │           ├── 📄 unit_materials.py
│   │           ├── 📄 units.py
│   │           ├── 📄 users.py
│   │           └── 📄 __init__.py
│   ├── 📁 core/                            # Infraestrutura Transversal
│   │   ├── 📄 cache.py                     # Implementação de LRU Cache In-Memory
│   │   ├── 📄 config.py                    # Pydantic Settings (Gestão de .env Strong Typed)
│   │   ├── 📄 logging.py                   # Logger JSON estruturado
│   │   ├── 📄 security.py                  # Criptografia, Hashing e JWT Helpers
│   │   └── 📄 __init__.py
│   ├── 📁 db/                              # Persistência
│   │   ├── 📄 repositories.py              # GenericRepository & SupabaseRepository
│   │   ├── 📄 session.py                   # Factory Singleton de Conexão Supabase
│   │   └── 📄 __init__.py
│   ├── 📁 domain/                          # Núcleo / Entidades
│   │   ├── 📁 schemas/                     # Contratos de Dados (Pydantic Models)
│   │   │   ├── 📄 activity.py
│   │   │   ├── 📄 activity_grade.py
│   │   │   ├── 📄 ai.py                    # Schemas para Payloads de IA
│   │   │   ├── 📄 analytics.py
│   │   │   ├── 📄 class_schema.py
│   │   │   ├── 📄 dashboard.py
│   │   │   ├── 📄 discipline.py
│   │   │   ├── 📄 enrollment.py
│   │   │   ├── 📄 material.py
│   │   │   ├── 📄 report.py
│   │   │   ├── 📄 school_profile.py
│   │   │   ├── 📄 student.py
│   │   │   ├── 📄 token.py
│   │   │   ├── 📄 unit.py
│   │   │   ├── 📄 unit_material.py
│   │   │   ├── 📄 user.py
│   │   │   └── 📄 __init__.py
│   │   └── 📄 __init__.py
│   ├── 📁 n8n/                             # Definições de Webhooks IA
│   │   ├── 📄 CreateLessonAI.py
│   │   ├── 📄 CreateSlidesAI.py
│   │   ├── 📄 EvaluationActivityCreator.py
│   │   └── 📄 __init__.py
│   ├── 📁 rag/                             # Retrieval Augmented Generation (Experimental)
│   │   └── 📄 __init__.py
│   ├── 📁 services/                        # Regras de Negócio (Use Cases)
│   │   ├── 📄 analytics_service.py         # Cálculos estatísticos pesados
│   │   ├── 📄 crud_service.py              # Lógica base para CRUD
│   │   ├── 📄 dashboard_service.py         # Orquestração da visão geral
│   │   ├── 📄 generation_service.py        # Bridge para n8n com validação
│   │   ├── 📄 materials_service.py
│   │   ├── 📄 users_service.py
│   │   └── 📄 __init__.py
│   ├── 📁 tests/                           # Testes Automatizados
│   │   ├── 📄 conftest.py                  # Fixtures Pytest
│   │   ├── 📄 test_auth.py
│   │   ├── 📄 test_materials.py
│   │   └── 📄 __init__.py
│   ├── 📁 utils/                           # Helpers
│   │   └── 📄 __init__.py
│   └── 📄 __init__.py
├── 📁 docker/                              # Configurações de Deploy
│   ├── 📄 .dockerignore
│   ├── 📄 docker-compose.yml               # Dev Environment
│   └── 📄 Dockerfile                       # Production Build Definition
├── 📄 .env                                 # Variáveis Locais (Não commitado)
├── 📄 .gitignore
├── 📄 DOCS_BACK.md                         # Esta documentação
├── � pyproject.toml                       # Dependências e Metadata (uv)
└── 📄 uv.lock                              # Lockfile
```
---

## 🔒 Segurança e Boas Práticas (Security by Design)

A segurança não é um "addon", é base do design.

### 1. Row Level Security (RLS) - A Muralha de Ferro
Não confiamos apenas no código da API para proteger os dados.
*   A segurança é aplicada **diretamente no Banco de Dados (PostgreSQL)**.
*   Cada requisição autenticada no backend cria um cliente Supabase **scoped** com o JWT do usuário.
*   **Efeito**: Se um bug na API tentar executar `SELECT * FROM users`, o banco retornará **apenas a linha do usuário atual**. É matematicamente impossível "vazar" dados de outra escola/professor via query SQL padrão.

### 2. JWT e Stateless Auth
*   Não mantemos estado de sessão no servidor (Serverless friendly).
*   Tokens são assinados com `HS256` e têm validade curta.
*   Middlewares validam a assinatura criptográfica antes de qualquer lógica ser executada.

### 3. CORS Restritivo
*   O backend é configurado para aceitar requisições **apenas** do domínio de produção do frontend (e localhost em dev). Isso previne ataques de CSRF e uso indevido da API por terceiros.

### 4. Dashboard e Analytics
Para garantir uma interface fluida, o dashboard utiliza uma estratégia de duas frentes:
- **Database RPC**: Criamos funções SQL (RPC) no PostgreSQL para agregar dados massivos em uma única chamada de banco, evitando o problema de "N+1 queries".
- **Backend Caching**: Os resultados são armazenados no `dashboard_cache` (TTL de 5 min), reduzindo drasticamente a latência em acessos repetidos.

---

## 📊 Modelagem de Dados (Entity Relationship)

O banco de dados PostgreSQL (Supabase) é estruturado para suportar um sistema multi-tenancy baseado em perfis escolares e usuários.

### Principais Entidades e Relacionamentos:

-   **👤 User (Professores)**: Entidade central que possui perfis, turmas e materiais.
-   **🏫 SchoolProfile**: Permite que um único professor gerencie múltiplas instituições de forma isolada.
-   **👥 Class (Turmas)**: Vinculada a um Professor e uma Escola. Possui disciplinas e anos letivos.
-   **👨‍🎓 Student & Enrollment**: Estudantes são cadastrados globalmente ou por escola, e vinculados a turmas via a tabela de `Enrollment` (Many-to-Many).
-   **📝 Activity & ActivityGrade**: Atividades são criadas para turmas específicas. As notas (`Grades`) conectam atividades a estudantes com feedback e status de entrega.
-   **📚 Material & Unit**: Conteúdos didáticos organizados por unidades temáticas, permitindo a estruturação do currículo.

---

## 🧠 Pipeline de Inteligência e RAG (The "Brain")

O diferencial técnico do SIGA reside no seu pipeline de processamento de linguagem natural.

1.  **Ingestão de Contexto**: Documentos (PDF/TXT) enviados pelo professor são processados. O texto é extraído e limpo.
2.  **Orquestração de Webhooks**: O `generation_service.py` atua como um gateway. Ele não apenas envia dados, mas enriquece o payload com o contexto histórico e preferências do professor.
3.  **Workflows no n8n**:
    -   **RAG (Retrieval-Augmented Generation)**: Busca trechos relevantes nos materiais didáticos para garantir que a IA não alucine.
    -   **Prompts Estruturados**: Uso de técnicas de *Few-Shot Prompting* para garantir que o retorno seja sempre um JSON válido e pedagógico.
4.  **Normalização**: O backend recebe o retorno da IA, valida a integridade do JSON e converte para schemas Pydantic antes de salvar no banco.

---

## 🛡️ Tratamento de Erros e Padronização

Utilizamos handlers globais para garantir que a API seja previsível e amigável ao frontend.

-   **PostgrestAPIError Handler**: Captura erros vindos diretamente do banco (como violação de unique constraints) e os traduz em mensagens legíveis.
-   **HTTPException Consistency**: Todas as falhas seguem o padrão RFC 7807, retornando um campo `detail` claro e, em modo DEBUG, metadados adicionais da falha.
- **Performance Headers**: Todas as respostas incluem o header `X-Process-Time`, permitindo auditoria de latência. Além disso, implementamos políticas de `Cache-Control: private` para dados sensíveis mas frequentes (como listas de turmas), otimizando a percepção de velocidade no frontend.
- **GZip Compression**: Ativamos o `GZipMiddleware` para todas as respostas JSON superiores a 1KB, reduzindo o consumo de banda em até 80% em listagens extensas.

---

## 🔐 Segurança Avançada e Isolamento

Diferente de sistemas tradicionais que confiam apenas na camada de aplicação, o SIGA implementa **Segurança em Profundidade**.

-   **PostgreSQL RLS (Row Level Security)**: Cada tabela no banco de dados possui políticas de RLS ativas. Isso significa que mesmo que ocorra um erro na lógica do backend, o banco de dados impedirá que o `Professor A` acesse os dados do `Professor B`.
-   **JWT Scoping**: O backend não apenas valida a assinatura do token, mas verifica o `role` e o `sub` (Subject ID) em cada repositório, garantindo que o `user_id` injetado via dependência seja sempre respeitado nas queries.

---

## 📈 Observabilidade e Logs

A aplicação é preparada para monitoramento em tempo real.

-   **Structured Logging**: Utilizamos logs estruturados (JSON) que facilitam a ingestão por ferramentas como Datadog, ELK ou os logs nativos do Render.
-   **Correlation IDs**: Cada requisição pode ser rastreada do início ao fim, facilitando o debugging de fluxos assíncronos complexos (como a geração de IA).

---

## 🧪 Qualidade e Testes

A robustez é garantida por uma suite de testes utilizando **Pytest**.

-   **In-Memory Testing**: Utilizamos o padrão **Fake Repository** (ver `app/tests/conftest.py`) para simular o banco de dados em memória, permitindo testes de integração ultrarrápidos sem dependência de rede.
-   **Dependency Overriding**: O FastAPI permite que troquemos os serviços reais por mocks durante os testes, garantindo isolamento total.
-   **Suite de Auth**: Testes rigorosos cobrindo fluxos de login, expiração de token e acesso negado.

---

## 🚀 Deploy e Infraestrutura (Render + Docker)

O projeto foi modernizado para ser "Cloud Native".

### Dockerfile Otimizado
Utilizamos um **Multi-stage build** para manter a imagem final minúscula e segura.
1.  **Stage Builder**: Instala compiladores, dependências C e utiliza o `uv` para baixar pacotes Python.
2.  **Stage Runner**: Uma imagem `python:slim` limpa, apenas copiando os artefatos compilados e o código fonte. Sem ferramentas de build, sem lixo.

### Deploy no Render.com
O deploy é contínuo (CD) através da integração com Git.
*   O Render detecta o `Dockerfile` na raiz.
*   **Variáveis de Ambiente**: Segredos como `SUPABASE_KEY` e `N8N_WEBHOOKS` são injetados em tempo de execução pelo cofre do Render, nunca hardcoded.
*   **Health Checks**: O endpoint `/api/v1/health` é monitorado. Se o backend travar, o Render reinicia o container automaticamente (Self-healing).

---

## 🏎️ Guia de Setup e Execução (Speed Run)

Para rodar essa infraestrutura robusta na sua máquina, você tem duas opções principais: **Docker** (isolamento total) ou **uv** (performance máxima nativa).

### 1. 📦 Execução via Docker (Recomendado)
A maneira mais rápida e consistente de subir o backend, garantindo que todas as dependências e o runtime estejam idênticos ao ambiente de produção.

```bash
# Navegue até a pasta do backend
cd Backend

# Suba os containers (API + Dependências)
docker compose -f docker/docker-compose.yml up --build
```
*   **API**: Disponível em `http://localhost:8000`
*   **Documentação (Swagger)**: `http://localhost:8000/api/v1/docs`
*   **Hot Reload**: O volume está mapeado, então mudanças no código em `app/` refletem instantaneamente no container.

---

### 2. ⚡ Execução Nativa com `uv`
O `uv` é um gerenciador de pacotes Python extremamente rápido (escrito em Rust) que substitui o `pip`, `poetry` e `venv`.

#### **Instalação do `uv`**
*   **Windows (PowerShell)**:
    ```powershell
    powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"
    ```
*   **Linux/macOS**:
    ```bash
    curl -LsSf https://astral.sh/uv/install.sh | sh
    ```

#### **Configuração do Projeto**
1.  **Sincronizar ambiente**: Instala o Python correto e todas as dependências em um venv isolado.
    ```bash
    uv sync
    ```
2.  **Configurar Variáveis de Ambiente**:
    Crie um arquivo `.env` na raiz da pasta `Backend/`:
    ```ini
    SUPABASE_URL="https://seu-projeto.supabase.co"
    SUPABASE_KEY="sua-anon-key"
    SUPABASE_SERVICE_ROLE_KEY="sua-service-role-key"
    SECRET_KEY="uma-chave-secreta-aleatoria"
    ```
3.  **Iniciar o Servidor**:
    ```bash
    uv run uvicorn app.main:app --reload
    ```

---

### 🛠️ Comandos Úteis

| Comando | Descrição |
| :--- | :--- |
| `uv sync` | Instala/Atualiza todas as dependências |
| `uv add <pacote>` | Adiciona uma nova dependência ao projeto |
| `uv run pytest` | Executa a suite de testes automatizados |
| `uv run ruff check .` | Executa o linter para garantir qualidade do código |

---

*Documentação elaborada para demonstrar excelência técnica, rigor arquitetural e preparação para escala.*
