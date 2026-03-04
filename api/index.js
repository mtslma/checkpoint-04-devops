const express = require('express');
const { Pool } = require('pg');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.static('public')); // Serve o front-end

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

// LISTAR TODAS (Read)
app.get('/api/frases', async (req, res) => {
  console.log('>>> [DOCKER API] Alguém abriu a página e pediu todas as frases!');
  try {
    const result = await pool.query('SELECT * FROM frases ORDER BY id ASC');
    console.log(`>>> [DATABASE] Sucesso! Retornando ${result.rows.length} frases do banco.`);
    res.json(result.rows);
  } catch (err) {
    console.error('>>> [ERRO] Deu ruim ao buscar no banco:', err.message);
    res.status(500).json({ erro: "Erro ao buscar frases" });
  }
});

// ADICIONAR (Create)
app.post('/api/frases', async (req, res) => {
  const { texto } = req.body;
  console.log(`>>> [DOCKER API] Tentando salvar uma frase nova: "${texto}"`);
  try {
    await pool.query('INSERT INTO frases (texto) VALUES ($1)', [texto]);
    console.log('>>> [DATABASE] Frase salva com sucesso no PostgreSQL!');
    res.status(201).send();
  } catch (err) {
    console.error('>>> [ERRO] Não consegui salvar a frase:', err.message);
    res.status(500).json({ erro: "Erro ao salvar" });
  }
});

// EDITAR (Update)
app.put('/api/frases/:id', async (req, res) => {
  const { id } = req.params;
  const { texto } = req.body;
  console.log(`>>> [DOCKER API] Mudando a frase ID ${id} para: "${texto}"`);
  try {
    await pool.query('UPDATE frases SET texto = $1 WHERE id = $2', [texto, id]);
    console.log(`>>> [DATABASE] Registro ${id} atualizado.`);
    res.send();
  } catch (err) {
    console.error('>>> [ERRO] Erro na atualização:', err.message);
    res.status(500).json({ erro: "Erro ao atualizar" });
  }
});

// EXCLUIR (Delete)
app.delete('/api/frases/:id', async (req, res) => {
  const { id } = req.params;
  console.log(`>>> [DOCKER API] Ordem de exclusão recebida para o ID: ${id}`);
  try {
    await pool.query('DELETE FROM frases WHERE id = $1', [id]);
    console.log(`>>> [DATABASE] O ID ${id} foi removido para sempre.`);
    res.send();
  } catch (err) {
    console.error('>>> [ERRO] Falha ao deletar:', err.message);
    res.status(500).json({ erro: "Erro ao excluir" });
  }
});

app.listen(3000, () => {
    console.log('--------------------------------------------------');
    console.log('  API DIMDIM ESTÁ VIVA DENTRO DO DOCKER (PORTA 3000) ');
    console.log('  PODE FAZER O CRUD QUE O TERMINAL VAI MOSTRAR TUDO  ');
    console.log('--------------------------------------------------');
});