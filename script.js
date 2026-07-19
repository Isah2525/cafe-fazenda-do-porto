let carrinho = [];

function toggleCarrinho() {
  document.getElementById('carrinho').classList.toggle('aberto');
}

function adicionarCarrinho(nome, preco) {
  const item = carrinho.find(p => p.nome === nome);

  if (item) {
    item.qtd++;
  } else {
    carrinho.push({ nome, preco, qtd: 1 });
  }

  atualizarCarrinho();
  document.getElementById('carrinho').classList.add('aberto');
}

function alterarQtd(index, valor) {
  carrinho[index].qtd += valor;

  if (carrinho[index].qtd <= 0) {
    carrinho.splice(index, 1);
  }

  atualizarCarrinho();
}

function atualizarCarrinho() {
  const itens = document.getElementById('itens');
  const totalEl = document.getElementById('total');
  const contador = document.getElementById('contador');

  itens.innerHTML = '';

  let total = 0;
  let qtdTotal = 0;

  carrinho.forEach((item, index) => {
    const subtotal = item.preco * item.qtd;
    total += subtotal;
    qtdTotal += item.qtd;

    itens.innerHTML += `
      <div class='item'>
        <div class='item-top'>
          <span>${item.nome}</span>
          <strong>R$ ${subtotal.toFixed(2)}</strong>
        </div>

        <div class='qtd'>
          <button onclick='alterarQtd(${index}, -1)'>−</button>
          <span>${item.qtd}</span>
          <button onclick='alterarQtd(${index}, 1)'>+</button>
        </div>
      </div>
    `;
  });

  totalEl.textContent = total.toFixed(2).replace('.', ',');
  contador.textContent = qtdTotal;
}

function finalizarPedido() {
  if (carrinho.length === 0) {
    alert('Seu carrinho está vazio!');
    return;
  }

  let mensagem = 'Olá! Vim pelo site do Café Fazenda do Porto e gostaria de finalizar este pedido:%0A%0A';

  let total = 0;

  carrinho.forEach(item => {
    const subtotal = item.preco * item.qtd;
    total += subtotal;

    mensagem += `☕ ${item.qtd}x ${item.nome} — R$ ${subtotal.toFixed(2)}%0A`;
  });

  mensagem += `%0A💰 Total do pedido: R$ ${total.toFixed(2)}%0A%0A`;
  mensagem += 'Nome:%0A';
  mensagem += 'Endereço:%0A';
  mensagem += 'Forma de pagamento:%0A';

  const telefone = '553599189553';

  window.open(`https://wa.me/${telefone}?text=${mensagem}`, '_blank');
}