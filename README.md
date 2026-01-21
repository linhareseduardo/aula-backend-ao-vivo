## Rotas Disponíveis

### GET /alunos
Retorna a lista completa de todos os alunos com suas médias.

**Resposta de sucesso:**
```json
[
  { "id": 1, "nome": "Maria Silva", "media": 8.5 },
  { "id": 2, "nome": "João Santos", "media": 7.2 },
  { "id": 3, "nome": "Ana Costa", "media": 9.1 },
  { "id": 4, "nome": "Pedro Oliveira", "media": 6.8 },
  { "id": 5, "nome": "Carla Souza", "media": 8.9 }
]
```

### GET /alunos/:id
Retorna as informações de um aluno específico pelo ID.

**Parâmetros:**
- `id`: ID do aluno (número inteiro)

**Resposta de sucesso:**
```json
{ "id": 1, "nome": "Maria Silva", "media": 8.5 }
```

**Resposta de erro (404):**
```json
{ "erro": "Aluno não encontrado" }
```

## Instalação

1. Instale as dependências:
```bash
npm install
```

2. Inicie o servidor:
```bash
npm start
```

Ou para desenvolvimento com auto-reload:
```bash
npm run dev
```

## Uso

O servidor estará disponível em `http://localhost:3000`

### Exemplos de requisições:

**Listar todos os alunos:**
```bash
curl http://localhost:3000/alunos
```

**Buscar aluno específico:**
```bash
curl http://localhost:3000/alunos/1
```

## Porta

A aplicação roda na porta 3000 por padrão.