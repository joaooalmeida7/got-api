# 🐉 API de Game of Thrones

API REST para gerenciamento de personagens de Game of Thrones.  

## 🛠 Tecnologias utilizadas
- **Node.js**
- **Express**
- **JavaScript**
- **Postman (testes)**

## Modelo de dados — Personagem
| Campo        | Tipo     | Obrigatório | Regras                                                   |
|--------------|----------|-------------|----------------------------------------------------------|
| `id`         | number   | automático  | Gerado pelo servidor                                     |
| `nome`       | string   | ✅ sim       | Mínimo 2 caracteres                                      |
| `casa`       | string   | ✅ sim       | Deve ser uma das casas permitidas (ver abaixo)           |
| `titulo`     | string   | ✅ sim       | Mínimo 2 caracteres                                      |
| `status`     | string   | ✅ sim       | `vivo`, `morto` ou `desaparecido`                        |
| `habilidades`| string[] | ✅ sim       | Array com ao menos 1 item                                |

**Casas permitidas:** `Stark`, `Lannister`, `Targaryen`, `Baratheon`, `Greyjoy`, `Tyrell`, `Martell`, `Tully`, `Arryn`, `Tarly`, `Sem casa`

## Endpoints
### GET `/`
Retorna informações gerais da API.

**Resposta 200:**
```json
{
  "message": "API de Game of Thrones 🐉",
  "version": "1.0.0",
  "endpoints": { ... }
}
```

### GET `/api/characters`
Lista todos os personagens. Aceita filtros por query string.

| Query param | Exemplo                          | Descrição              |
|-------------|----------------------------------|------------------------|
| `casa`      | `?casa=Stark`                    | Filtra por casa        |
| `status`    | `?status=vivo`                   | Filtra por status      |

**Exemplo de requisição:**
```
GET http://localhost:3000/api/characters?casa=Stark
```

**Resposta 200:**
```json
{
  "total": 4,
  "personagens": [
    {
      "id": 1,
      "nome": "Jon Snow",
      "casa": "Stark",
      "titulo": "Rei do Norte",
      "status": "vivo",
      "habilidades": ["combate", "liderança"]
    }
  ]
}
```

### GET `/api/characters/:id`
Busca um personagem pelo ID.

**Exemplo de requisição:**
```
GET http://localhost:3000/api/characters/1
```

**Resposta 200:**
```json
{
  "id": 1,
  "nome": "Jon Snow",
  "casa": "Stark",
  "titulo": "Rei do Norte",
  "status": "vivo",
  "habilidades": ["combate", "liderança"]
}
```

**Resposta 404:**
```json
{ "erro": "Personagem com ID 99 não encontrado." }
```

### POST `/api/characters`
Cria um novo personagem.

**Body (JSON):**
```json
{
  "nome": "Theon Greyjoy",
  "casa": "Greyjoy",
  "titulo": "Príncipe de Pyke",
  "status": "morto",
  "habilidades": ["combate", "navegação", "redenção"]
}
```

**Resposta 201:**
```json
{
  "mensagem": "Personagem criado com sucesso!",
  "personagem": {
    "id": 13,
    "nome": "Theon Greyjoy",
    "casa": "Greyjoy",
    "titulo": "Príncipe de Pyke",
    "status": "morto",
    "habilidades": ["combate", "navegação", "redenção"]
  }
}
```

**Resposta 400 (validação):**
```json
{
  "erro": "Dados inválidos.",
  "detalhes": [
    "nome: obrigatório, mínimo 2 caracteres.",
    "status: obrigatório. Valores aceitos: vivo, morto, desaparecido."
  ]
}
```

### PUT `/api/characters/:id`
Atualiza um personagem existente. Envie apenas os campos que deseja alterar.

**Exemplo de requisição:**
```
PUT http://localhost:3000/api/characters/1
```

**Body (JSON — parcial):**
```json
{
  "status": "morto",
  "titulo": "Lorde Comandante"
}
```

**Resposta 200:**
```json
{
  "mensagem": "Personagem atualizado com sucesso!",
  "personagem": {
    "id": 1,
    "nome": "Jon Snow",
    "casa": "Stark",
    "titulo": "Lorde Comandante",
    "status": "morto",
    "habilidades": ["combate", "liderança"]
  }
}
```

### DELETE `/api/characters/:id`
Remove um personagem pelo ID.

**Exemplo de requisição:**
```
DELETE http://localhost:3000/api/characters/12
```

**Resposta 200:**
```json
{
  "mensagem": "Personagem \"Joffrey Baratheon\" removido com sucesso.",
  "personagem": { ... }
}
```

## Status codes utilizados
| Código | Significado                              |
|--------|------------------------------------------|
| 200    | Sucesso                                  |
| 201    | Criado com sucesso (POST)                |
| 400    | Dados inválidos (erro de validação)      |
| 404    | Recurso não encontrado                   |
| 500    | Erro interno do servidor                 |

## Validações implementadas
- **Campos obrigatórios:** `nome`, `casa`, `titulo`, `status`, `habilidades`
- **Tamanho mínimo:** `nome` e `titulo` com pelo menos 2 caracteres
- **Enum de status:** somente `vivo`, `morto` ou `desaparecido`
- **Enum de casas:** lista fixa de casas permitidas
- **Habilidades:** deve ser array com ao menos 1 item
- **ID:** validado como número inteiro em todos os endpoints que recebem `:id`
- **PUT parcial:** aceita atualização de um ou mais campos sem obrigatoriedade total

## ⚠️ Tratamento de erros
A API possui tratamento de erros para garantir respostas consistentes:
- **400**: dados inválidos
- **404:** recurso não encontrado
- **500:** erro interno do servidor

## 📦 Dados iniciais
A API possui pelo menos 10 personagens cadastrados para testes, garantindo o funcionamento completo das operações CRUD.

## 📸 Testes da API
Todos os endpoints foram testados utilizando o Postman, validando:
- **Criação de dados (POST)**
![POST](./prints/post-criar-personagem.PNG)
- **Consulta (GET)**
![GET](./prints/get-listar-todos.PNG)
![GET](./prints/get-listar-todos-personagens-adicionados.PNG)
- **Atualização (PUT)**
![PUT](./prints/put-atualizar-personagem.PNG)
- **Remoção (DELETE)**
![DELETE](./prints/delete-excluir-personagem.PNG)
- **Tratamento de erros**
![ERRO](./prints/erro-400.PNG)
![ERRO](./prints/erro-404.PNG)

## 📁 Collection do Postman
A collection da API está disponível no projeto:
`GoT-API.postman_collection.json`