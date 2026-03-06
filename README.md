# 1º Checkpoint - 2º Semestre: Docker Compose - Projeto DimDim

Este projeto faz parte da disciplina de **DevOps Tools & Cloud Computing** na FIAP. O objetivo é realizar a migração de uma arquitetura tradicional para uma arquitetura moderna e eficiente utilizando containerização com Docker Compose.

## Estrutura do Projeto

O projeto está dividido em dois componentes principais para garantir a orquestração e isolamento de serviços:

```text
checkpoint-01/
├── api/                # API Node.js com usuário sem privilégios (Segurança)
│   ├── public/         # Interface Front-end Minimalista
│   ├── Dockerfile      # Configuração da imagem oficial Node
│   └── index.js        # Lógica da API e Logs de monitoramento
├── database/           # Componente de Banco de Dados
│   ├── Dockerfile      # Configuração da imagem oficial Postgres
│   └── init.sql        # Script de inicialização automática do banco
└── docker-compose.yml  # Orquestrador de serviços, redes e volumes
```

## Como Rodar o Projeto

### Pré-requisitos
* **Docker e Docker Compose** instalados.
* **IMPORTANTE (Windows):** Certifique-se de que o **Docker Desktop** está aberto e rodando antes de executar os comandos.

### Passo a Passo

1. Navegue até a pasta raiz do projeto (`checkpoint-01`).
2. Execute o comando abaixo para construir as imagens e subir os containers:

```bash
docker-compose up --build
```

3. Aguarde as mensagens de log no terminal indicando que a API e o Banco estão prontos.
4. Acesse o sistema pelo navegador em: `http://localhost:3000`.

## Tecnologias e Requisitos Atendidos

* **Imagens Oficiais:** Uso de Node:20-slim e Postgres:15-alpine para maior segurança e desempenho.
* **Persistência de Dados:** Configuração de volumes para que os dados do banco não sejam perdidos ao reiniciar os containers.
* **Segurança:** A API executa com um usuário sem privilégios administrativos (`node`).
* **Monitoramento:** Implementação de `healthchecks` no banco de dados para garantir a disponibilidade antes da conexão da API.
* **Rede Isolada:** Comunicação interna entre containers via Docker Network dedicada.

## Comandos Essenciais

* **Subir em background:** `docker-compose up -d`.
* **Parar os serviços:** `docker-compose down`.
* **Ver logs em tempo real:** `docker-compose logs -f`.

---

## Troubleshooting (Resolução de Problemas)

Caso encontre dificuldades ao rodar o projeto, verifique os pontos abaixo:

- **Porta 3000 ou 5432 já em uso:** Certifique-se de que não existem outras instâncias do Node ou PostgreSQL rodando localmente fora do Docker. Você pode parar tudo o que estiver no Docker com docker-compose down.

- **Erro de conexão com o Banco de Dados:** A API possui uma dependência do healthcheck do banco de dados. Se a API falhar ao iniciar, verifique se o container postgres-dimdim está saudável com o comando docker ps.

- **Containers não atualizam após mudanças no código:** Se você alterar o arquivo index.js ou o Dockerfile, force a reconstrução das imagens utilizando: docker-compose up --build.

- **Persistência de dados:** Se houver erro na estrutura das tabelas após alterar o init.sql, você deve remover o volume persistente para que o banco seja reiniciado do zero com: docker-compose down -v.

- **Docker Desktop (Windows/Mac):** Verifique se o serviço do Docker está efetivamente em execução antes de disparar os comandos no terminal.

---

## Grupo
- **RM561061** - Arthur Thomas Mariano de Souza
- **RM559873** - Davi Cavalcanti Jorge
- **RM559728** - Mateus da Silveira Lima
