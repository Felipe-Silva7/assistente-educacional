# 📁 Documentação do Backend

## Visão Geral

Este backend é uma API em **FastAPI** organizada por módulos (camadas) para manter responsabilidades bem separadas:

- 📁 **API (Interface HTTP)**: roteamento, validação de entrada/saída e dependências.
- 📁 **Core (Config/Security)**: configurações, autenticação/autorização e logging.
- 📁 **Domain**: contratos (schemas) usados pela API e serviços.
- 📁 **Services**: regras de negócio e casos de uso.
- 📁 **DB**: acesso a dados (Supabase/Postgres) via repositórios.
- 📁 **RAG/LLM**: ingestão/indexação, retrieval e adaptação de provedores de LLM.

O projeto usa **uv** para dependências/venv e possui setup para execução local e via Docker.

## Estrutura do Projeto 

```text
📁 Backend/
├─ 📄 DOCS-BACK.md
├─ 📄 pyproject.toml
├─ 📄 uv.lock
├─ 📁 docker/
│  ├─ 📄 Dockerfile
│  ├─ 📄 docker-compose.yml
│  └─ 📄 .dockerignore
└─ 📁 app/
   ├─ 📄 __init__.py
   ├─ 📄 main.py
   ├─ 📁 api/
   │  ├─ 📄 __init__.py
   │  ├─ 📄 deps.py
   │  └─ 📁 v1/
   │     ├─ 📄 __init__.py
   │     ├─ 📄 api.py
   │     └─ 📁 endpoints/
   │        ├─ 📄 __init__.py
   │        ├─ 📄 entities.py
   │        ├─ 📄 health.py
   │        ├─ 📄 login.py
   │        ├─ 📄 materials.py
   │        └─ 📄 users.py
   ├─ 📁 core/
   │  ├─ 📄 __init__.py
   │  ├─ 📄 config.py
   │  ├─ 📄 logging.py
   │  └─ 📄 security.py
   ├─ 📁 domain/
   │  ├─ 📄 __init__.py
   │  └─ 📄 schemas.py
   ├─ 📁 db/
   │  ├─ 📄 __init__.py
   │  ├─ 📄 repositories.py
   │  └─ 📄 session.py
   ├─ 📁 llm/
   │  ├─ 📄 __init__.py
   │  ├─ 📄 base.py
   │  ├─ 📄 fallback_adapter.py
   │  └─ 📄 openai_adapter.py
   ├─ 📁 rag/
   │  ├─ 📄 __init__.py
   │  ├─ 📄 ingest.py
   │  ├─ 📄 index.py
   │  ├─ 📄 prompts.py
   │  └─ 📄 retriever.py
   ├─ 📁 services/
   │  ├─ 📄 __init__.py
   │  ├─ 📄 crud_service.py
   │  ├─ 📄 generation_service.py
   │  ├─ 📄 history_service.py
   │  ├─ 📄 ingestion_service.py
   │  ├─ 📄 materials_service.py
   │  └─ 📄 users_service.py
   ├─ 📁 tests/
   │  ├─ 📄 __init__.py
   │  ├─ 📄 conftest.py
   │  ├─ 📄 test_auth.py
   │  └─ 📄 test_materials.py
   └─ 📁 utils/
      ├─ 📄 __init__.py
```

## Aplicação por Módulo

### 📄 app/main.py

- Responsabilidade: entrypoint da API (FastAPI), configuração de CORS e montagem do router.
- Exposição de docs: `/api/v1/docs` e OpenAPI em `/api/v1/openapi.json`.

### 📁 app/api/

- Responsabilidade: camada HTTP (rotas, dependências de autenticação e injeção de serviços).
- 📄 deps.py: centraliza dependências (cliente Supabase, repositórios, services e `get_current_user` via JWT).
- 📁 v1/: versionamento da API.
- 📄 v1/api.py: agrega e registra os routers de endpoints.
- 📁 v1/endpoints/: endpoints organizados por domínio.
- 📄 v1/endpoints/health.py: healthcheck da API.
- 📄 v1/endpoints/login.py: autenticação e emissão de access token.
- 📄 v1/endpoints/users.py: operações relacionadas a usuários.
- 📄 v1/endpoints/materials.py: operações relacionadas a materiais.
- 📄 v1/endpoints/entities.py: operações de entidades (CRUD/consultas).

### 📁 app/core/

- Responsabilidade: configurações e cross-cutting concerns (segurança e logging).
- 📄 config.py: configurações (API prefix, CORS, SUPABASE_URL/KEY, OPENAI_API_KEY, SECRET_KEY).
- 📄 security.py: hash/verify de senha e geração de JWT.
- 📄 logging.py: setup de logging da aplicação.

### 📁 app/domain/

- Responsabilidade: schemas/contratos (Pydantic) para requests/responses e payloads internos.
- 📄 schemas.py: modelos como usuário público, token e demais estruturas usadas por API/services.

### 📁 app/db/

- Responsabilidade: integração com Supabase e repositórios (data access).
- 📄 session.py: inicialização/obtenção do cliente Supabase.
- 📄 repositories.py: repositórios por agregado/tabela (ex.: usuários, materiais, turmas, etc.).

### 📁 app/services/

- Responsabilidade: casos de uso e regra de negócio, orquestrando repositórios e módulos auxiliares.
- 📄 users_service.py: operações e validações relacionadas a usuários.
- 📄 materials_service.py: operações de materiais (ex.: cadastro, listagem, etc.).
- 📄 crud_service.py: serviço genérico de CRUD para entidades suportadas.
- 📄 ingestion_service.py: orquestra ingestão de conteúdo para RAG.
- 📄 generation_service.py: geração/resposta (integração com LLM + contexto).
- 📄 history_service.py: histórico e rastreabilidade de interações (quando aplicável).

### 📁 app/rag/

- Responsabilidade: pipeline de RAG (ingestão, indexação, prompts e retrieval).
- 📄 ingest.py: ingestão/preparação de dados para index.
- 📄 index.py: construção/atualização de índice.
- 📄 retriever.py: busca/recuperação de contexto.
- 📄 prompts.py: templates e instruções de prompt.

### 📁 app/llm/

- Responsabilidade: adaptação de provedores de LLM (abstração para trocar backend facilmente).
- 📄 base.py: contrato/base de adapter.
- 📄 openai_adapter.py: implementação do adapter OpenAI.
- 📄 fallback_adapter.py: estratégia de fallback quando o provider principal falha.

### 📁 app/tests/

- Responsabilidade: testes automatizados.
- 📄 conftest.py: fixtures e setup de testes.
- 📄 test_auth.py: cobertura de autenticação.
- 📄 test_materials.py: cobertura de materiais.

### 📁 app/utils/

- Responsabilidade: utilitários compartilhados (helpers pequenos e reutilizáveis).
- 📄 __init__.py: expõe utilidades do módulo (quando houver).

### 📁 docker/

- Responsabilidade: empacotamento/execução via containers.
- 📄 Dockerfile: build da imagem e comando de execução (uvicorn).
- 📄 docker-compose.yml: execução local com variáveis via `.env` e bind mount do `app/`.

## Como Rodar

### Com Docker (Recomendado)

Execute a partir da raiz `Backend/`:

```bash
docker compose -f docker/docker-compose.yml up --build
```

- API: `http://localhost:8000`
- Swagger: `http://localhost:8000/api/v1/docs`

### Localmente com uv

1. Instale dependências e crie o venv:
   ```bash
   uv sync
   ```

2. Configure o `.env` (na raiz `Backend/`).

3. Rode a aplicação:
   ```bash
   uv run uvicorn app.main:app --reload
   ```

## Variáveis de Ambiente

As principais variáveis lidas via `.env`/ambiente (ver `app/core/config.py` e `docker/docker-compose.yml`):

- `SUPABASE_URL`
- `SUPABASE_KEY`
- `OPENAI_API_KEY`
- `SECRET_KEY`

## Comandos Úteis (uv)

- Adicionar dependência: `uv add pacote`
- Rodar testes: `uv run python -m pytest`
- Rodar lint: `uv run flake8`
- Formatador: `uv run black .`
- Imports: `uv run isort .`

## Princípios Adotados

- Separação por camadas e módulos (API/Core/Domain/Services/DB).
- Dependências via FastAPI `Depends` para composição e testes.
- Repositórios para isolar acesso a dados (facilita mock e troca de backend).
- Pydantic para validação e contratos.
