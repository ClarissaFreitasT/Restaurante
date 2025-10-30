// script.js — comportamento mínimo para renderizar o cardápio usando dados estáticos
async function carregarDados() {
  // No futuro, substitua por fetch para a MongoDB Data API
  // Exemplo de fetch:
  // fetch(API_URL, { headers: { 'api-key': API_KEY }, method: 'POST', body: JSON.stringify({ dataSource: 'Cluster0', database: 'restaurante', collection: 'pratos' }) })

  // Para agora, buscamos os dados gerados por app.js via build/servidor; aqui usamos fallback estático
  return [
    { id: 'p1', nome: 'Hambúrguer', descricao: 'Delicioso hambúrguer', preco: 25.0, imagem: '' },
    { id: 'p2', nome: 'Salada', descricao: 'Salada fresca', preco: 18.5, imagem: '' }
  ]
}

function renderizarCardapio(pratos) {
  const lista = document.getElementById('lista-pratos')
  lista.innerHTML = ''
  pratos.forEach(p => {
    const el = document.createElement('div')
    el.className = 'card'
    el.innerHTML = `<h3>${p.nome}</h3><p>${p.descricao}</p><p><strong>R$ ${p.preco.toFixed(2)}</strong></p>`
    lista.appendChild(el)
  })
}

document.addEventListener('DOMContentLoaded', async () => {
  const pratos = await carregarDados()
  renderizarCardapio(pratos)

  document.getElementById('form-contato').addEventListener('submit', e => {
    e.preventDefault()
    alert('Mensagem enviada (simulada).')
    e.target.reset()
  })
})
