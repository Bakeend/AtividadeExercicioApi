# 🎓 Aluno API — Sistema de Cadastro e Média Escolar

API simples desenvolvida em **Node.js + Express + SQLite**, executada via **Docker**, para cadastrar alunos, armazenar notas de diferentes matérias e calcular médias automaticamente.

---

## 🚀 Funcionalidades

- 📚 Cadastro de alunos (nome, série, idade)  
- ✏️ Registro de notas por matéria  
- 📊 Cálculo automático da média (8 provas por matéria)  
- 💾 Armazenamento em banco de dados SQLite  
- 🐳 Suporte completo ao Docker (Dockerfile + docker-compose)

---

## 🧱 Estrutura do Projeto

```
aluno-api/
 ┣ 📄 Dockerfile
 ┣ 📄 docker-compose.yml
 ┣ 📄 package.json
 ┣ 📄 server.js
 ┗ 📄 db.js
```

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Função |
|-------------|--------|
| **Node.js** | Ambiente de execução JavaScript |
| **Express.js** | Framework para criação de rotas HTTP |
| **SQLite3** | Banco de dados local e leve |
| **Docker / Docker Compose** | Containerização e orquestração |

---

## ⚙️ Instalação com Docker

### 1️⃣ Clonar o repositório
```bash
git clone https://github.com/Bakeend/AtividadeExercicioApi.git
cd aluno-api
```

### 2️⃣ Construir a imagem
```bash
docker-compose build
```

### 3️⃣ Subir o container
```bash
docker-compose up
```

A API ficará disponível em:  
👉 **http://localhost:3000**

---

## 🧪 Testando a API

### ➕ Criar um aluno
```bash
curl -X POST http://localhost:3000/alunos -H "Content-Type: application/json" -d '{
  "nome": "Maria Souza",
  "serie": "8º ano",
  "idade": 13,
  "matematica": [8,7,9,10,6,8,9,7],
  "geografia": [6,7,8,6,7,6,8,7],
  "historia": [9,8,10,9,8,10,9,9]
}'
```

📤 **Resposta esperada:**
```json
{
  "id": 1,
  "nome": "Maria Souza",
  "serie": "8º ano",
  "idade": 13,
  "mediaMatematica": 8,
  "mediaGeografia": 6.88,
  "mediaHistoria": 9,
  "mediaGeral": 7.96
}
```

---

### 📋 Listar todos os alunos
```bash
curl http://localhost:3000/alunos
```

📥 **Exemplo de resposta:**
```json
[
  {
    "id": 1,
    "nome": "Maria Souza",
    "serie": "8º ano",
    "idade": 13,
    "matematica": 8,
    "geografia": 6.88,
    "historia": 9,
    "mediaGeral": 7.96
  }
]
```

---

## 💻 Rodar sem Docker (opcional)

Se preferir rodar direto no Node.js:

```bash
npm install
node server.js
```

Acesse:  
👉 [http://localhost:3000](http://localhost:3000)

---

## 🧰 Comandos úteis do Docker

| Comando | Descrição |
|----------|------------|
| `docker-compose up` | Inicia os containers |
| `docker-compose down` | Para e remove containers |
| `docker-compose build` | Reconstrói a imagem |
| `docker ps` | Lista containers ativos |
| `docker logs aluno_api` | Mostra logs da API |
| `docker exec -it aluno_api /bin/sh` | Acessa o container |

---

## 🗄️ Banco de Dados

O banco de dados **SQLite (`alunos.db`)** é criado automaticamente.

**Estrutura da tabela:**
```sql
CREATE TABLE IF NOT EXISTS alunos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nome TEXT,
  serie TEXT,
  idade INTEGER,
  matematica REAL,
  geografia REAL,
  historia REAL,
  mediaGeral REAL
);
```

---

## 🧩 Próximos Passos

- [ ] Adicionar rotas `PUT` e `DELETE`
- [ ] Implementar autenticação JWT
- [ ] Criar painel web para visualização de alunos
- [ ] Adicionar exportação CSV das médias

---

## 👨‍💻 Autor

**Cláudio Vinícius (2510639)**  
**Bruno Rigone (2503268)**

