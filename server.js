// Importa as bibliotecas
import express from 'express';
import cors from 'cors';

// Cria o servidor
const app = express();

// Configurações
app.use(cors()); // Permite o front acessar
app.use(express.json()); // Entende JSON no body

// Sua API key (fica escondida aqui no servidor)
const API_KEY = 'b8a89f9b67ccfcf4a87a8a57788b8519';
const BUBBLE_URL = 'https://app.flashguyscleaning.com/version-test/api/1.1/wf/listaclientes';

// Rota que o front vai chamar
app.post('/buscar-clientes', async (req, res) => {
    try {
        // Pega o nome que veio do front
        const { texto } = req.body;

        // Chama o Bubble com a API key
        const response = await fetch(BUBBLE_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${API_KEY}`
            },
            body: JSON.stringify({ texto })
        });

        const data = await response.json();
        res.json(data);

    } catch (error) {
        console.error('Erro:', error);
        res.status(500).json({ error: 'Erro no servidor' });
    }
});

// Liga o servidor na porta 3000
app.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000');
});