# Consulta de CEP

Aplicação web desenvolvida com **Node.js**, **Express.js** e **JavaScript**, que permite consultar endereços por meio do CEP utilizando a API externa ViaCEP.

## Funcionalidades

- Consulta de CEP com ou sem hífen.
- Validação de CEP com exatamente oito dígitos.
- Integração com a API ViaCEP utilizando Fetch API.
- Exibição de logradouro, bairro, cidade e estado.
- Tratamento de erros e respostas HTTP.
- Tempo limite de cinco segundos para requisições externas.
- Indicador de carregamento durante a consulta.
- Interface responsiva.

## Tecnologias utilizadas

- Node.js
- Express.js
- JavaScript
- HTML5
- CSS3
- Fetch API
- ViaCEP API

## Estrutura do projeto

```text
consulta-cep/
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── app.js
├── router.js
├── package.json
├── package-lock.json
└── .gitignore
```

## Como executar o projeto

**1. Clone o repositório**

```bash
git clone URL_DO_REPOSITORIO
```

**2. Entre na pasta do projeto**

```bash
cd consulta-cep
```

**3. Instale as dependências**

```bash
npm install
```

**4. Inicie o servidor**

```bash
npm start
```

**5. Acesse a aplicação**

http://localhost:3000

## Endpoint da API

**Consultar CEP**

```http
GET /api/cep/:cep
```

Exemplo:

```http
GET /api/cep/58400000
```

## Respostas HTTP

| Código | Descrição |
|---|---|
| 200 | Consulta realizada com sucesso |
| 400 | CEP inválido |
| 404 | CEP não encontrado |
| 502 | Falha na conexão com a API externa |
| 504 | Tempo limite da requisição excedido |

## API externa

Os dados dos endereços são obtidos por meio da [ViaCEP](https://viacep.com.br/).

---

**Projeto Prático 1**  
Desenvolvimento de uma aplicação de consulta de CEP utilizando Node.js e Express.js.
