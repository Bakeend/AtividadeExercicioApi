import express from 'express';
import db from './db.js';

const app = express();
app.use(express.json());

// 📌 Função para calcular média
function calcularMedia(notas) {
  const soma = notas.reduce((a, b) => a + b, 0);
  return parseFloat((soma / notas.length).toFixed(2));
}

// 📍 Rota para cadastrar aluno
app.post('/alunos', (req, res) => {
  const { nome, serie, idade, matematica, geografia, historia } = req.body;

  if (!nome || !serie || !idade || !matematica || !geografia || !historia) {
    return res.status(400).json({ erro: 'Campos obrigatórios ausentes.' });
  }

  // Calcular média de cada matéria
  const mediaMatematica = calcularMedia(matematica);
  const mediaGeografia = calcularMedia(geografia);
  const mediaHistoria = calcularMedia(historia);

  // Média geral
  const mediaGeral = parseFloat(
    ((mediaMatematica + mediaGeografia + mediaHistoria) / 3).toFixed(2)
  );

  db.run(
    `INSERT INTO alunos (nome, serie, idade, matematica, geografia, historia, mediaGeral)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [nome, serie, idade, mediaMatematica, mediaGeografia, mediaHistoria, mediaGeral],
    function (err) {
      if (err) return res.status(500).json({ erro: err.message });
      res.status(201).json({
        id: this.lastID,
        nome,
        serie,
        idade,
        mediaMatematica,
        mediaGeografia,
        mediaHistoria,
        mediaGeral
      });
    }
  );
});

// 📍 Rota para listar todos os alunos
app.get('/alunos', (req, res) => {
  db.all('SELECT * FROM alunos', [], (err, rows) => {
    if (err) return res.status(500).json({ erro: err.message });
    res.json(rows);
  });
});

app.listen(3000, () => console.log('✅ API rodando em http://localhost:3000'));
