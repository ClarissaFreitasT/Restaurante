// app.js
// Implementação inicial das classes em POO pedidas no trabalho.
// Inclua comentários pedindo ao Copilot explicações quando for usar (exemplos abaixo).

// Copilot, o que é o constructor?
// Copilot, por que o método render é útil?
// Copilot, o que significa 'this' neste contexto?

class Prato {
  constructor(id, nome, descricao, preco, imagem) {
    this.id = id
    this.nome = nome
    this.descricao = descricao
    this.preco = preco
    this.imagem = imagem
  }

  formatarPreco() {
    return `R$ ${Number(this.preco).toFixed(2)}`
  }
}

class Cliente {
  constructor(id, nome, email) {
    this.id = id
    this.nome = nome
    this.email = email
  }
}

class Pedido {
  constructor(id, cliente) {
    this.id = id
    this.cliente = cliente
    this.itens = [] // array de {prato, quantidade}
    this.status = 'novo'
  }

  adicionarItem(prato, quantidade = 1) {
    this.itens.push({ prato, quantidade })
  }

  total() {
    return this.itens.reduce((s, item) => s + item.prato.preco * item.quantidade, 0)
  }
}

class Restaurante {
  constructor(nome) {
    this.nome = nome
    this.cardapio = []
  }

  adicionarPrato(prato) {
    this.cardapio.push(prato)
  }

  buscarPratoPorId(id) {
    return this.cardapio.find(p => p.id === id)
  }
}

// Exemplo: dados falsos iniciais, substituídos por fetch quando conectar à MongoDB Data API
const restaurante = new Restaurante('Meu Restaurante')
restaurante.adicionarPrato(new Prato('p1', 'Hambúrguer', 'Delicioso hambúrguer artesanal', 25.0, '/images/burger.jpg'))
restaurante.adicionarPrato(new Prato('p2', 'Salada', 'Salada fresca com molho especial', 18.5, '/images/salad.jpg'))

// Função que no futuro fará fetch usando as variáveis de ambiente e a Data API
async function carregarCardapio() {
  // Em ambiente de servidor (ou build) use process.env.API_URL e process.env.API_KEY
  // No cliente (browser), a Vercel injeta variáveis no build; aqui mostramos o padrão para quando migrar:
  // const url = process.env.API_URL
  // const key = process.env.API_KEY

  // Para testes locais usamos dados estáticos acima
  return restaurante.cardapio
}

module.exports = { Restaurante, Prato, Cliente, Pedido, carregarCardapio }
