
const formulario = document.getElementById('formCep');
const campoCep = document.getElementById('cep');
const botao = document.getElementById('btnConsultar');
const mensagem = document.getElementById('mensagem');
const resultado = document.getElementById('resultado');

// Capturar envio do formulário
formulario.addEventListener('submit', async (event) => {

    event.preventDefault();

    // Capturar CEP e remover caracteres não numéricos
    const cep = campoCep.value.replace(/\D/g, '');

    // Validar CEP
    if (cep.length !== 8) {
        mostrarMensagem(
            'Informe um CEP com exatamente 8 dígitos.',
            'erro'
        );

        resultado.hidden = true;
        return;
    }

    // Desabilitar botão durante a consulta
    botao.disabled = true;
    botao.textContent = 'Consultando...';

    resultado.hidden = true;

    mostrarMensagem('Buscando endereço...', 'carregando');

    try {

        // Consultar o backend
        const resposta = await fetch(`/api/cep/${cep}`);

        // Interpretar resposta JSON
        const dados = await resposta.json();

        // Verificar erros
        if (!resposta.ok) {
            throw new Error(
                dados.mensagem || 'Erro na consulta.'
            );
        }

        // Exibir informações do endereço
        document.getElementById('resCep').textContent =
            dados.cep || '-';

        document.getElementById('resLogradouro').textContent =
            dados.logradouro || 'Não informado';

        document.getElementById('resBairro').textContent =
            dados.bairro || 'Não informado';

        document.getElementById('resCidade').textContent =
            dados.cidade || 'Não informado';

        document.getElementById('resEstado').textContent =
            dados.estado || 'Não informado';

        resultado.hidden = false;

        mostrarMensagem(
            'Endereço encontrado com sucesso!',
            'sucesso'
        );

    } catch (erro) {

        resultado.hidden = true;

        mostrarMensagem(erro.message, 'erro');

    } finally {

        // Reabilitar botão após a consulta
        botao.disabled = false;
        botao.textContent = 'Consultar';

    }

});

// Função para apresentar mensagens
function mostrarMensagem(texto, tipo) {

    mensagem.textContent = texto;
    mensagem.className = tipo;

}

// Limitar e formatar o CEP automaticamente
campoCep.addEventListener('input', () => {

  let cep = campoCep.value.replace(/\D/g, '');

  cep = cep.slice(0, 8);

  if (cep.length > 5) {
      cep = cep.replace(/^(\d{5})(\d)/, '$1-$2');
  }

  campoCep.value = cep;

});