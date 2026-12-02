const express = require('express');
const pool = require('./db');

const app = express();
const port = Number(process.env.PORT || 3000);

app.disable('x-powered-by');
app.use(express.json({ limit: '20kb' }));

app.get('/api/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok', service: 'portfolio-api', database: 'connected' });
  } catch (error) {
    console.error('Healthcheck do banco falhou:', error.message);
    res.status(503).json({ status: 'error', database: 'unavailable' });
  }
});

app.get('/api/messages', async (_req, res) => {
  try {
    const { rows } = await pool.query(
      'SELECT id, name, message, created_at FROM messages ORDER BY created_at DESC LIMIT 12'
    );
    res.json(rows);
  } catch (error) {
    console.error('Erro ao listar mensagens:', error.message);
    res.status(500).json({ error: 'Não foi possível carregar as mensagens.' });
  }
});

app.post('/api/messages', async (req, res) => {
  const name = typeof req.body.name === 'string' ? req.body.name.trim() : '';
  const email = typeof req.body.email === 'string' ? req.body.email.trim() : '';
  const message = typeof req.body.message === 'string' ? req.body.message.trim() : '';

  if (name.length < 2 || name.length > 80) {
    return res.status(400).json({ error: 'O nome deve ter entre 2 e 80 caracteres.' });
  }
  if (email.length > 160 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Informe um e-mail válido.' });
  }
  if (message.length < 3 || message.length > 1500) {
    return res.status(400).json({ error: 'A mensagem deve ter entre 3 e 1500 caracteres.' });
  }

  try {
    const { rows } = await pool.query(
      'INSERT INTO messages (name, email, message) VALUES ($1, $2, $3) RETURNING id, name, message, created_at',
      [name, email, message]
    );
    res.status(201).json(rows[0]);
  } catch (error) {
    console.error('Erro ao salvar mensagem:', error.message);
    res.status(500).json({ error: 'Não foi possível salvar a mensagem.' });
  }
});

app.use((error, _req, res, _next) => {
  if (error instanceof SyntaxError && 'body' in error) {
    return res.status(400).json({ error: 'JSON inválido.' });
  }
  console.error('Erro inesperado:', error.message);
  res.status(500).json({ error: 'Erro interno do servidor.' });
});

const server = app.listen(port, '0.0.0.0', () => {
  console.log(`Portfolio API ouvindo na porta ${port}`);
});

async function shutdown() {
  server.close(async () => {
    await pool.end();
    process.exit(0);
  });
}
process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
