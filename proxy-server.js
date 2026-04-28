// examples/proxy-server.js
// Servidor Node.js simples para usar em produção
// Injeta a API key no servidor, nunca expõe ao frontend
//
// Instalar: npm install express node-fetch dotenv
// Rodar:    node proxy-server.js

require('dotenv').config();
const express = require('express');
const app = express();

app.use(express.json());
app.use(express.static('..')); // serve o index.html

app.post('/api/generate', async (req, res) => {
  const { prompt } = req.body;

  if (!prompt) return res.status(400).json({ error: 'prompt required' });

  const systemPrompt = `Você é um gerador de componentes React + Tailwind CSS.
Retorne SOMENTE o código JSX, sem markdown, sem backticks.
Comece com: export default function Component() {
Use apenas Tailwind para estilo. Dados de exemplo realistas.`;

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 2000,
        stream: true,
        system: systemPrompt,
        messages: [{ role: 'user', content: `Gere um componente React + Tailwind para: ${prompt}` }]
      })
    });

    // Pipe SSE diretamente para o cliente
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    response.body.pipe(res);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`UI Generator rodando em http://localhost:${PORT}`));
