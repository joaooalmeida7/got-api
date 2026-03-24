const express = require('express');
const router = express.Router();

// BANCO DE DADOS EM MEMÓRIA — 12 personagens iniciais

let characters = [
  {
    id: 1,
    nome: 'Jon Snow',
    casa: 'Stark',
    titulo: 'Rei do Norte',
    status: 'vivo',
    habilidades: ['combate', 'liderança'],
  },
  {
    id: 2,
    nome: 'Daenerys Targaryen',
    casa: 'Targaryen',
    titulo: 'Mãe dos Dragões',
    status: 'morto',
    habilidades: ['dragões', 'liderança', 'estratégia'],
  },
  {
    id: 3,
    nome: 'Tyrion Lannister',
    casa: 'Lannister',
    titulo: 'Mão do Rei',
    status: 'vivo',
    habilidades: ['inteligência', 'diplomacia', 'política'],
  },
  {
    id: 4,
    nome: 'Arya Stark',
    casa: 'Stark',
    titulo: 'Sem Rosto',
    status: 'vivo',
    habilidades: ['assassinato', 'stealth', 'esgrima'],
  },
  {
    id: 5,
    nome: 'Cersei Lannister',
    casa: 'Lannister',
    titulo: 'Rainha dos Sete Reinos',
    status: 'morto',
    habilidades: ['política', 'manipulação', 'estratégia'],
  },
  {
    id: 6,
    nome: 'Sansa Stark',
    casa: 'Stark',
    titulo: 'Senhora de Winterfell',
    status: 'vivo',
    habilidades: ['política', 'diplomacia', 'liderança'],
  },
  {
    id: 7,
    nome: 'Jaime Lannister',
    casa: 'Lannister',
    titulo: 'Matador de Reis',
    status: 'morto',
    habilidades: ['combate', 'esgrima', 'cavalaria'],
  },
  {
    id: 8,
    nome: 'Ned Stark',
    casa: 'Stark',
    titulo: 'Lorde de Winterfell',
    status: 'morto',
    habilidades: ['combate', 'liderança', 'honra'],
  },
  {
    id: 9,
    nome: 'Melisandre',
    casa: 'Sem casa',
    titulo: 'A Mulher Vermelha',
    status: 'morto',
    habilidades: ['magia', 'profecia', 'necromancia'],
  },
  {
    id: 10,
    nome: 'Bran Stark',
    casa: 'Stark',
    titulo: 'Rei dos Seis Reinos',
    status: 'vivo',
    habilidades: ['greensight', 'warg', 'profecia'],
  },
  {
    id: 11,
    nome: 'Samwell Tarly',
    casa: 'Tarly',
    titulo: 'Maester',
    status: 'vivo',
    habilidades: ['medicina', 'conhecimento', 'magia'],
  },
  {
    id: 12,
    nome: 'Joffrey Baratheon',
    casa: 'Baratheon',
    titulo: 'Rei dos Sete Reinos',
    status: 'morto',
    habilidades: ['crueldade', 'política'],
  },
];

let nextId = characters.length + 1;

// FUNÇÕES AUXILIARES

/**
 * Valida os campos de um personagem.
 * Retorna array de erros.
 */
function validarPersonagem(dados, obrigatorio = true) {
  const erros = [];
  const statusPermitidos = ['vivo', 'morto', 'desaparecido'];
  const casasPermitidas = [
    'Stark', 'Lannister', 'Targaryen', 'Baratheon',
    'Greyjoy', 'Tyrell', 'Martell', 'Tully', 'Arryn',
    'Tarly', 'Sem casa',
  ];

  if (obrigatorio || dados.nome !== undefined) {
    if (!dados.nome || typeof dados.nome !== 'string' || dados.nome.trim().length < 2) {
      erros.push('nome: obrigatório, mínimo 2 caracteres.');
    }
  }

  if (obrigatorio || dados.casa !== undefined) {
    if (!dados.casa || !casasPermitidas.includes(dados.casa)) {
      erros.push(`casa: obrigatório. Valores aceitos: ${casasPermitidas.join(', ')}.`);
    }
  }

  if (obrigatorio || dados.titulo !== undefined) {
    if (!dados.titulo || typeof dados.titulo !== 'string' || dados.titulo.trim().length < 2) {
      erros.push('titulo: obrigatório, mínimo 2 caracteres.');
    }
  }

  if (obrigatorio || dados.status !== undefined) {
    if (!dados.status || !statusPermitidos.includes(dados.status)) {
      erros.push(`status: obrigatório. Valores aceitos: ${statusPermitidos.join(', ')}.`);
    }
  }

  if (obrigatorio || dados.habilidades !== undefined) {
    if (!Array.isArray(dados.habilidades) || dados.habilidades.length === 0) {
      erros.push('habilidades: obrigatório, deve ser um array com ao menos 1 item.');
    }
  }

  return erros;
}

// GET /api/characters — Lista todos (com filtro opcional por casa)

router.get('/', (req, res) => {
  const { casa, status } = req.query;

  let resultado = [...characters];

  // Filtro por casa
  if (casa) {
    resultado = resultado.filter(
      (c) => c.casa.toLowerCase() === casa.toLowerCase()
    );
  }

  // Filtro por status
  if (status) {
    resultado = resultado.filter(
      (c) => c.status.toLowerCase() === status.toLowerCase()
    );
  }

  res.status(200).json({
    total: resultado.length,
    personagens: resultado,
  });
});

// GET /api/characters/:id — Busca um personagem pelo ID

router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id);

  // Validação: ID deve ser número
  if (isNaN(id)) {
    return res.status(400).json({ erro: 'ID inválido. Deve ser um número inteiro.' });
  }

  const personagem = characters.find((c) => c.id === id);

  if (!personagem) {
    return res.status(404).json({ erro: `Personagem com ID ${id} não encontrado.` });
  }

  res.status(200).json(personagem);
});

// POST /api/characters — Cria um novo personagem

router.post('/', (req, res) => {
  const erros = validarPersonagem(req.body, true);

  if (erros.length > 0) {
    return res.status(400).json({ erro: 'Dados inválidos.', detalhes: erros });
  }

  const novoPersonagem = {
    id: nextId++,
    nome: req.body.nome.trim(),
    casa: req.body.casa,
    titulo: req.body.titulo.trim(),
    status: req.body.status,
    habilidades: req.body.habilidades,
  };

  characters.push(novoPersonagem);

  res.status(201).json({
    mensagem: 'Personagem criado com sucesso!',
    personagem: novoPersonagem,
  });
});

// PUT /api/characters/:id — Atualiza um personagem existente

router.put('/:id', (req, res) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({ erro: 'ID inválido. Deve ser um número inteiro.' });
  }

  const index = characters.findIndex((c) => c.id === id);

  if (index === -1) {
    return res.status(404).json({ erro: `Personagem com ID ${id} não encontrado.` });
  }

  // Validação parcial (só valida campos que foram enviados)
  const erros = validarPersonagem(req.body, false);
  if (erros.length > 0) {
    return res.status(400).json({ erro: 'Dados inválidos.', detalhes: erros });
  }

  // Mescla os campos enviados com os existentes
  const atualizado = {
    ...characters[index],
    ...req.body,
    id, // garante que o ID não seja alterado
    nome: req.body.nome ? req.body.nome.trim() : characters[index].nome,
    titulo: req.body.titulo ? req.body.titulo.trim() : characters[index].titulo,
  };

  characters[index] = atualizado;

  res.status(200).json({
    mensagem: 'Personagem atualizado com sucesso!',
    personagem: atualizado,
  });
});

// DELETE /api/characters/:id — Remove um personagem

router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({ erro: 'ID inválido. Deve ser um número inteiro.' });
  }

  const index = characters.findIndex((c) => c.id === id);

  if (index === -1) {
    return res.status(404).json({ erro: `Personagem com ID ${id} não encontrado.` });
  }

  const removido = characters.splice(index, 1)[0];

  res.status(200).json({
    mensagem: `Personagem "${removido.nome}" removido com sucesso.`,
    personagem: removido,
  });
});

module.exports = router;
