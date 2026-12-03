
const express = require('express');
const router = express.Router();

// GET /api/cep/:cep
router.get('/cep/:cep', async (req, res) => {
    try {
        // Receber CEP informado
        const cep = req.params.cep;

        // Remover hífen
        const cepLimpo = cep.replace(/-/g, '').trim();

        // Validar exatamente oito dígitos
        if (!/^\d{8}$/.test(cepLimpo)) {
            return res.status(400).json({
                erro: true,
                mensagem: 'CEP inválido. Informe exatamente 8 números.'
            });
        }

        // Consultar API ViaCEP com timeout de 5 segundos
        const resposta = await fetch(
            `https://viacep.com.br/ws/${cepLimpo}/json/`,
            {
                signal: AbortSignal.timeout(5000)
            }
        );

        // Verificar status HTTP
        if (!resposta.ok) {
            return res.status(502).json({
                erro: true,
                mensagem: 'Erro ao consultar o serviço ViaCEP.'
            });
        }

        // Interpretar resposta JSON
        const dados = await resposta.json();

        // Verificar se o CEP existe
        if (dados.erro) {
            return res.status(404).json({
                erro: true,
                mensagem: 'CEP não encontrado.'
            });
        }

        // Retornar somente os dados solicitados
        return res.status(200).json({
            cep: dados.cep,
            logradouro: dados.logradouro,
            bairro: dados.bairro,
            cidade: dados.localidade,
            estado: dados.uf
        });

    } catch (erro) {

        // Verificar timeout
        if (
            erro.name === 'TimeoutError' ||
            erro.name === 'AbortError'
        ) {
            return res.status(504).json({
                erro: true,
                mensagem: 'Tempo limite de 5 segundos excedido.'
            });
        }

        // Outros erros de conexão
        console.error(erro);

        return res.status(502).json({
            erro: true,
            mensagem: 'Falha na conexão com o serviço externo.'
        });
    }
});

module.exports = router;
