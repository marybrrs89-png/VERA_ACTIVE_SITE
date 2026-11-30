// =====================================================
// VÉRA ACTIVE - JavaScript da loja
// =====================================================

// ----- 1. DADOS DA LOJA -----

// Lista de produtos (cada produto é um objeto)
const produtos = [
  { id: 1, nome: "Legging Seamless",      preco: 189.90, foto: "imagens/legging-seamless.svg",
    cores: ["Preto", "Nude", "Marrom"],           tamanhos: ["P", "M", "G", "GG"] },
  { id: 2, nome: "Legging Cintura Alta",  preco: 169.90, foto: "imagens/legging-cintura-alta.svg",
    cores: ["Preto", "Vinho", "Verde oliva"],     tamanhos: ["P", "M", "G", "GG"] },
  { id: 3, nome: "Top Essential",         preco: 99.90,  foto: "imagens/top-essential.svg",
    cores: ["Preto", "Nude", "Cinza"],            tamanhos: ["P", "M", "G", "GG"] },
  { id: 4, nome: "Top Sculpt",            preco: 119.90, foto: "imagens/top-sculpt.svg",
    cores: ["Marrom", "Vinho", "Preto"],          tamanhos: ["P", "M", "G", "GG"] },
  { id: 5, nome: "Short Fitness",         preco: 109.90, foto: "imagens/short-fitness.svg",
    cores: ["Preto", "Verde oliva", "Cinza"],     tamanhos: ["P", "M", "G", "GG"] },
  { id: 6, nome: "Conjunto Flow",         preco: 289.90, foto: "imagens/conjunto-flow.svg",
    cores: ["Nude", "Marrom", "Verde oliva"],     tamanhos: ["P", "M", "G", "GG"] },
  { id: 7, nome: "Macacão Fitness",       preco: 249.90, foto: "imagens/macacao-fitness.svg",
    cores: ["Preto", "Vinho", "Cinza"],           tamanhos: ["P", "M", "G", "GG"] },
  { id: 8, nome: "Jaqueta Sport",         preco: 229.90, foto: "imagens/jaqueta-sport.svg",
    cores: ["Preto", "Nude", "Verde oliva"],      tamanhos: ["P", "M", "G", "GG"] }
];

// Código de cor (hexadecimal) para desenhar as bolinhas
const coresHex = {
  "Preto": "#1c1a18",
  "Nude": "#d9b9a0",
  "Marrom": "#6b4630",
  "Verde oliva": "#6b6b3a",
  "Vinho": "#6d1f2f",
  "Cinza": "#9a9a9a"
};

// Variáveis que mudam durante o uso do site
let carrinho = [];            // produtos adicionados
let escolhas = {};            // cor e tamanho escolhidos em cada produto
let pagamentoEscolhido = "";  // Pix, Cartão ou Boleto


// ----- 2. FUNÇÕES AUXILIARES -----

// Transforma 189.9 em "R$ 189,90"
function formatarPreco(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

// Começa cada produto com a primeira cor selecionada e nenhum tamanho
function iniciarEscolhas() {
  for (let i = 0; i < produtos.length; i++) {
    const produto = produtos[i];
    escolhas[produto.id] = { cor: produto.cores[0], tamanho: "" };
  }
}


// ----- 3. CATÁLOGO -----

// Cria o HTML de todos os cards de produtos
function mostrarProdutos() {
  const lista = document.getElementById("lista-produtos");
  let html = "";

  for (let i = 0; i < produtos.length; i++) {
    const produto = produtos[i];
    const escolha = escolhas[produto.id];

    // Bolinhas de cor
    let htmlCores = "";
    for (let j = 0; j < produto.cores.length; j++) {
      const cor = produto.cores[j];
      let classe = "bolinha-cor";
      if (cor === escolha.cor) {
        classe = classe + " selecionado";
      }
      htmlCores += `<button class="${classe}" title="${cor}"
        style="background-color: ${coresHex[cor]}"
        onclick="escolherCor(${produto.id}, '${cor}')"></button>`;
    }

    // Botões de tamanho
    let htmlTamanhos = "";
    for (let j = 0; j < produto.tamanhos.length; j++) {
      const tamanho = produto.tamanhos[j];
      let classe = "botao-tamanho";
      if (tamanho === escolha.tamanho) {
        classe = classe + " selecionado";
      }
      htmlTamanhos += `<button class="${classe}"
        onclick="escolherTamanho(${produto.id}, '${tamanho}')">${tamanho}</button>`;
    }

    // Card completo do produto
    html += `
      <article class="card-produto">
        <div class="foto-produto">
          <img src="${produto.foto}" alt="${produto.nome}" onerror="this.style.display='none'">
        </div>
        <div class="info-produto">
          <h3 class="nome-produto">${produto.nome}</h3>
          <p class="preco-produto">${formatarPreco(produto.preco)}</p>

          <p class="rotulo-pequeno">Cor: ${escolha.cor}</p>
          <div class="opcoes">${htmlCores}</div>

          <p class="rotulo-pequeno">Tamanho</p>
          <div class="opcoes">${htmlTamanhos}</div>

          <p class="aviso" id="aviso-${produto.id}"></p>
          <button class="botao-adicionar" onclick="adicionarAoCarrinho(${produto.id})">
            Adicionar ao carrinho
          </button>
        </div>
      </article>`;
  }

  lista.innerHTML = html;
}

// Guarda a cor clicada e redesenha os cards
function escolherCor(idProduto, cor) {
  escolhas[idProduto].cor = cor;
  mostrarProdutos();
}

// Guarda o tamanho clicado e redesenha os cards
function escolherTamanho(idProduto, tamanho) {
  escolhas[idProduto].tamanho = tamanho;
  mostrarProdutos();
}


// ----- 4. CARRINHO -----

function adicionarAoCarrinho(idProduto) {
  const escolha = escolhas[idProduto];

  // Não deixa adicionar sem tamanho
  if (escolha.tamanho === "") {
    document.getElementById("aviso-" + idProduto).textContent = "Escolha um tamanho.";
    return;
  }

  // Procura o produto na lista
  let produto = null;
  for (let i = 0; i < produtos.length; i++) {
    if (produtos[i].id === idProduto) {
      produto = produtos[i];
    }
  }

  // Se o mesmo produto (mesma cor e tamanho) já está no carrinho, só aumenta a quantidade
  let jaExiste = false;
  for (let i = 0; i < carrinho.length; i++) {
    const item = carrinho[i];
    if (item.id === idProduto && item.cor === escolha.cor && item.tamanho === escolha.tamanho) {
      item.quantidade = item.quantidade + 1;
      jaExiste = true;
    }
  }

  // Se não existe, cria um item novo
  if (jaExiste === false) {
    carrinho.push({
      id: produto.id,
      nome: produto.nome,
      preco: produto.preco,
      cor: escolha.cor,
      tamanho: escolha.tamanho,
      quantidade: 1
    });
  }

  mostrarCarrinho();
}

function aumentarQuantidade(indice) {
  carrinho[indice].quantidade = carrinho[indice].quantidade + 1;
  mostrarCarrinho();
}

function diminuirQuantidade(indice) {
  // A quantidade mínima é 1; para tirar o produto use "Remover"
  if (carrinho[indice].quantidade > 1) {
    carrinho[indice].quantidade = carrinho[indice].quantidade - 1;
  }
  mostrarCarrinho();
}

function removerItem(indice) {
  carrinho.splice(indice, 1);   // apaga 1 item a partir da posição "indice"
  mostrarCarrinho();
}

// Soma preço x quantidade de todos os itens
function calcularSubtotal() {
  let soma = 0;
  for (let i = 0; i < carrinho.length; i++) {
    soma = soma + carrinho[i].preco * carrinho[i].quantidade;
  }
  return soma;
}

// Desenha o carrinho na tela e atualiza os valores
function mostrarCarrinho() {
  const area = document.getElementById("itens-carrinho");

  if (carrinho.length === 0) {
    area.innerHTML = `<p class="carrinho-vazio">Nenhum produto foi adicionado ao carrinho.</p>`;
  } else {
    let html = "";
    for (let i = 0; i < carrinho.length; i++) {
      const item = carrinho[i];
      html += `
        <div class="item-carrinho">
          <div class="info-item">
            <strong>${item.nome}</strong>
            <span>Cor: ${item.cor} | Tamanho: ${item.tamanho}</span>
            <span>${formatarPreco(item.preco)} cada</span>
          </div>
          <div class="controle-quantidade">
            <button onclick="diminuirQuantidade(${i})">-</button>
            <span>${item.quantidade}</span>
            <button onclick="aumentarQuantidade(${i})">+</button>
          </div>
          <p class="valor-item">${formatarPreco(item.preco * item.quantidade)}</p>
          <button class="botao-remover" onclick="removerItem(${i})">Remover</button>
        </div>`;
    }
    area.innerHTML = html;
  }

  // Subtotal e total (sem frete, pois a loja é demonstrativa)
  const subtotal = calcularSubtotal();
  document.getElementById("subtotal").textContent = formatarPreco(subtotal);
  document.getElementById("total").textContent = formatarPreco(subtotal);

  // Número que aparece no botão do carrinho
  let quantidadeTotal = 0;
  for (let i = 0; i < carrinho.length; i++) {
    quantidadeTotal = quantidadeTotal + carrinho[i].quantidade;
  }
  document.getElementById("contador-carrinho").textContent = quantidadeTotal;
}


// ----- 5. FINALIZAÇÃO DA COMPRA -----

// Marca visualmente o método de pagamento clicado
function escolherPagamento(metodo) {
  pagamentoEscolhido = metodo;

  const botoes = document.getElementsByClassName("botao-pagamento");
  for (let i = 0; i < botoes.length; i++) {
    botoes[i].classList.remove("selecionado");
    if (botoes[i].textContent.trim() === metodo) {
      botoes[i].classList.add("selecionado");
    }
  }

  document.getElementById("pagamento-selecionado").textContent = "Pagamento selecionado: " + metodo;
}

function finalizarPedido() {
  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const cpf = document.getElementById("cpf").value.trim();
  const endereco = document.getElementById("endereco").value.trim();
  const cidade = document.getElementById("cidade").value.trim();
  const cep = document.getElementById("cep").value.trim();
  const erro = document.getElementById("erro-checkout");

  erro.textContent = "";

  // Validações
  if (carrinho.length === 0) {
    erro.textContent = "Seu carrinho está vazio. Adicione um produto antes de finalizar.";
    return;
  }
  if (nome === "" || email === "" || cpf === "" || endereco === "" || cidade === "" || cep === "") {
    erro.textContent = "Preencha todos os campos obrigatórios.";
    return;
  }
  if (email.indexOf("@") === -1) {
    erro.textContent = "Digite um e-mail válido.";
    return;
  }
  if (pagamentoEscolhido === "") {
    erro.textContent = "Escolha um método de pagamento.";
    return;
  }

  // Monta a lista de produtos comprados
  let listaProdutos = "";
  for (let i = 0; i < carrinho.length; i++) {
    const item = carrinho[i];
    listaProdutos += `<li>${item.quantidade}x ${item.nome} (${item.cor}, ${item.tamanho})</li>`;
  }

  // Mostra a mensagem de sucesso
  const caixa = document.getElementById("mensagem-sucesso");
  caixa.innerHTML = `
    <h3>Pedido realizado com sucesso!</h3>
    <p>Obrigada, <strong id="sucesso-nome"></strong>.</p>
    <p>Produtos comprados:</p>
    <ul>${listaProdutos}</ul>
    <p>Valor total: <strong>${formatarPreco(calcularSubtotal())}</strong></p>
    <p>Pagamento: <strong>${pagamentoEscolhido}</strong> (demonstrativo)</p>`;
  document.getElementById("sucesso-nome").textContent = nome;
  caixa.classList.remove("escondido");

  // Limpa o carrinho depois da compra
  carrinho = [];
  mostrarCarrinho();
  caixa.scrollIntoView({ behavior: "smooth" });
}


// ----- 6. INÍCIO -----
// Quando a página abre, desenhamos os produtos e o carrinho
iniciarEscolhas();
mostrarProdutos();
mostrarCarrinho();
