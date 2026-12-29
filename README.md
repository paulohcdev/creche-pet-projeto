# 🐾 Casa Família Pet - Sistema Integrado de Gestão e Creche

Projeto Integrador (PI) desenvolvido para a disciplina de ADS - FATEC Ipiranga.  
**Autores:** Paulo Henrique da Silva & Guilherme Oliveira Penillo  
**Gestora Parceira:** Larissa Zanolini

---

## 🌟 Visão Geral da Arquitetura

O sistema é composto por uma arquitetura full-stack desacoplada, moderna e escalável:

- **Front-end:** Angular 22 + Bootstrap 5 + FontAwesome (SPA responsiva e moderna)
- **Back-end:** Java 21 + Spring Boot 4 + Spring Data JPA + Hibernate (API RESTful)
- **Banco de Dados:** MariaDB 11.4 / MySQL (WampServer na porta `3307`, banco `creche_pet`)

```mermaid
graph LR
    User[Navegador Web / Usuário] -->|HTTP / JSON :4200| Front[Angular 22 SPA]
    Front -->|REST API :8080| Back[Spring Boot API]
    Back -->|JDBC :3307| DB[(MariaDB creche_pet)]
```

---

## 🚀 Como Iniciar o Projeto em 1 Clique (Para a Apresentação)

Na pasta raiz `casa-familia-pet`:

1. Dê um duplo clique no arquivo **`INICIAR_PROJETO_COMPLETO.bat`**.
2. O script irá automaticamente:
   - ✅ Inicializar o serviço do Banco MariaDB (porta 3307).
   - ✅ Abrir uma janela e compilar/executar o Back-end Spring Boot (porta 8080).
   - ✅ Abrir uma janela e iniciar o Front-end Angular (porta 4200).
   - ✅ Abrir o navegador em **`http://localhost:4200`**.

3. **Para encerrar tudo após a apresentação:**
   - Dê um duplo clique no arquivo **`PARAR_PROJETO.bat`**.

---

## 📂 Estrutura Organizada do Repositório

```text
casa-familia-pet/
├── INICIAR_PROJETO_COMPLETO.bat   <-- Inicializador mestre de 1 clique
├── PARAR_PROJETO.bat              <-- Encerra todos os serviços
├── 1-iniciar-banco.bat            <-- Inicia apenas MariaDB :3307
├── 2-iniciar-backend.bat          <-- Inicia apenas Spring Boot :8080
├── 3-iniciar-frontend.bat         <-- Inicia apenas Angular :4200
├── creche-front/                  <-- Front-end Angular 22
│   ├── src/app/pages/cadastro     <-- Registo de Tutor e Pet conectado à API
│   ├── src/app/pages/dashboard    <-- Área da Gestora com tabela do MariaDB e Check-in
│   ├── src/app/pages/home         <-- Página inicial e triagem sanitária
│   └── src/app/services           <-- TutorService integrado via HttpClient
├── creche-back/                   <-- Back-end Spring Boot (Java 21 + Maven)
│   ├── src/main/java/.../model    <-- Entidades JPA Tutor e Pet
│   ├── src/main/java/.../controller<-- TutorController e PetController
│   └── src/main/resources         <-- application.properties (:3307 creche_pet)
├── banco-de-dados/                <-- Modelos brModelo e Dump SQL (.sql)
└── documentacao/                  <-- Documentação Técnica, BPMN, Diário de Bordo
```

---

## 📡 Endpoints da API REST (Back-end :8080)

| Método | Endpoint | Descrição |
|---|---|---|
| `GET` | `/api/tutores` | Lista todos os tutores cadastrados e seus respectivos pets |
| `POST` | `/api/tutores` | Cadastra um novo tutor e salva seus pets em cascata |
| `GET` | `/api/tutores/{id}` | Busca os dados de um tutor específico |
| `DELETE` | `/api/tutores/{id}` | Exclui um tutor e seus pets |
| `GET` | `/api/pets` | Lista todos os animais de estimação registados |
| `GET` | `/api/pets/{id}` | Busca um pet específico pelo ID |

---

## 🧪 Testes Automatizados

- **Front-end (Vitest / Angular Unit Tests):**
  ```bash
  cd creche-front
  npm test -- --watch=false
  ```
  *Todos os 9 testes unitários passam com 100% de sucesso.*

- **Back-end (JUnit / Spring Test):**
  ```bash
  cd creche-back
  .\mvnw.cmd test
  ```

---

## 🎤 Roteiro Sugerido para Apresentação (Segunda-feira)

1. **Abertura (1 minuto):**
   - Apresente o tema: Automatização dos fluxos operacionais da *Casa Família Pet*.
   - Explique o levantamento feito com a gestora Larissa Zanolini.

2. **Fluxo do Tutor (2 minutos):**
   - Acesse `http://localhost:4200`.
   - Mostre a **Home**: regras da creche, política de vacinação (FA01) e solicitação de reserva via WhatsApp.
   - Clique em **Registar-se** (`/cadastro`).
   - Preencha os dados de um Tutor e de um Pet ao vivo e clique em **Concluir Registo**.
   - Destaque o feedback visual e o redirecionamento automático para a Área da Gestora.

3. **Área da Gestora / Dashboard (2 minutos):**
   - Na página `/admin`, mostre que o Tutor e o Pet recém-cadastrados já aparecem na tabela puxados diretamente do banco de dados MariaDB via Spring Boot.
   - Demonstre a funcionalidade de **Check-in Presencial (UC03)**: clique em "Fazer Check-in" para alterar o estado para "Em Atendimento".

4. **Visão Técnica / Arquitetura (1 a 2 minutos):**
   - Destaque a separação de responsabilidades (Angular SPA -> Spring Boot REST API -> MariaDB relacional com chaves estrangeiras).
   - Mencione os testes automatizados cobrindo os componentes do front-end.
   - Encerre abrindo para perguntas da banca!
