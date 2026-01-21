const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

const alunos = [
  { id: 1, nome: 'Maria Silva', media: 8.5 },
  { id: 2, nome: 'João Santos', media: 7.2 },
  { id: 3, nome: 'Ana Costa', media: 9.1 },
  { id: 4, nome: 'Pedro Oliveira', media: 6.8 },
  { id: 5, nome: 'Carla Souza', media: 8.9 }
];

app.get('/', (req, res) => {
  res.json({ 
    mensagem: 'API de Alunos',
    rotas: {
      listar_todos: '/alunos',
      buscar_por_id: '/alunos/:id'
    }
  });
});

app.get('/alunos', (req, res) => {
  res.json(alunos);
});

app.get('/alunos/:id', (req, res) => {
  const aluno = alunos.find(a => a.id === parseInt(req.params.id));
  if (!aluno) {
    return res.status(404).json({ erro: 'Aluno não encontrado' });
  }
  res.json(aluno);
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
