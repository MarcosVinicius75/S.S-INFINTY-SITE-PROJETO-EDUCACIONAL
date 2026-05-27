// BANCO DE DADOS FICTÍCIO DOS 6 PRODUTOS
const produtos = [
    { id: 1, categoria: 'futebol', nome: 'Chuteira Futsal Force X', preco: 179.90, img: 'img/Force X.png', desc: 'Desenvolvida para alta performance nas quadras, com grip aprimorado e amortecimento leve.' },
    { id: 2, categoria: 'futebol', nome: 'Chuteira Campo Galaxy Velocity', preco: 299.90, img: 'img/Galaxy Velocity.png', desc: 'Coleção Estrelas da Copa. Travas estratégicas para máxima tração em gramados naturais.' },
    { id: 3, categoria: 'volei', nome: 'Tênis Vôlei Kinect Rush', preco: 329.90, img: 'img/Kinetic Rush.png', desc: 'Estabilidade perfeita para saltos e pousos seguros. Absorção de impacto de última geração.' },
    { id: 4, categoria: 'basquete', nome: 'Tênis Basquete Mecha Legacy', preco: 499.90, img: 'img/Mecha Legacy.png', desc: 'Edição Limitada (1000 unidades) - Coleção Neon Genesis Evangelion. Design icônico e impulsão.' },
    { id: 5, categoria: 'basquete', nome: 'Tênis Basquete Crimson Armor', preco: 499.90, img: 'img/Crimson Armor.png', desc: 'Edição Limitada (1000 unidades) - Coleção Neon Genesis Evangelion. Conforto premium no garrafão.' },
    { id: 6, categoria: 'atletismo', nome: 'Sapatilha Profissional Velocity Infinita', preco: 449.90, img: 'img/Velocity Infinita.png', desc: 'Sapatilha com pregos de aço para pistas de atletismo. Leveza extrema para velocistas.' }
];

let carrinho = [];

// RENDERIZAR PRODUTOS NA TELA
function carregarProdutos(lista) {
    const vitrine = document.getElementById('vitrine-produtos');
    vitrine.innerHTML = '';
    
    lista.forEach(prod => {
        vitrine.innerHTML += `
            <div class="produto-card" onclick="abrirModal(${prod.id})">
                <img src="${prod.img}" alt="${prod.nome}">
                <h3>${prod.nome}</h3>
                <p class="preco">R$ ${prod.preco.toFixed(2)}</p>
            </div>
        `;
    });
}

// FILTRAR POR CATEGORIA
function filtrarProdutos(categoria) {
    if (categoria === 'todos') {
        carregarProdutos(produtos);
    } else {
        const filtrados = produtos.filter(p => p.categoria === categoria);
        carregarProdutos(filtrados);
    }
}

// LOGICA DO CARROSSEL
let slideIndex = 0;
function mostrarSlides() {
    const slides = document.getElementsByClassName("slide");
    for (let i = 0; i < slides.length; i++) {
        slides[i].classList.remove("active");
    }
    slideIndex++;
    if (slideIndex > slides.length) {slideIndex = 1}
    slides[slideIndex-1].classList.add("active");
    setTimeout(mostrarSlides, 4000); // Muda a cada 4 segundos
}

function mudarSlide(n) {
    const slides = document.getElementsByClassName("slide");
    slides[slideIndex-1].classList.remove("active");
    slideIndex += n - 1;
    if (slideIndex >= slides.length) {slideIndex = 0}
    if (slideIndex < 0) {slideIndex = slides.length - 1}
    slideIndex++;
    slides[slideIndex-1].classList.add("active");
}

// MODAL DE DETALHES
function abrirModal(id) {
    const produto = produtos.find(p => p.id === id);
    document.getElementById('modal-nome').innerText = produto.nome;
    document.getElementById('modal-desc').innerText = produto.desc;
    document.getElementById('modal-preco').innerText = `R$ ${produto.preco.toFixed(2)}`;
    document.getElementById('modal-img').src = produto.img;
    
    // Configura o botão do carrinho dentro do modal
    const btnCarrinho = document.getElementById('btn-adicionar-carrinho');
    btnCarrinho.onclick = function() {
        adicionarAoCarrinho(produto.id);
    };

    document.getElementById('modal-produto').style.display = 'flex';
}

function fecharModal() {
    document.getElementById('modal-produto').style.display = 'none';
}

// CONTROLE DO CARRINHO
function adicionarAoCarrinho(id) {
    const produto = produtos.find(p => p.id === id);
    carrinho.push(produto);
    atualizarCarrinho();
    fecharModal();
    alert(`${produto.nome} adicionado ao carrinho!`);
}

function atualizarCarrinho() {
    document.getElementById('contador-carrinho').innerText = carrinho.length;
    
    const itensDiv = document.getElementById('itens-carrinho');
    itensDiv.innerHTML = '';
    
    let total = 0;
    carrinho.forEach((item, index) => {
        total += item.preco;
        itensDiv.innerHTML += `
            <div class="item-carrinho">
                <span>${item.nome}</span>
                <strong>R$ ${item.preco.toFixed(2)}</strong>
            </div>
        `;
    });
    
    document.getElementById('valor-total').innerText = `R$ ${total.toFixed(2)}`;
}

function abrirCarrinho() {
    document.getElementById('modal-carrinho').style.display = 'flex';
}

function fecharCarrinho() {
    document.getElementById('modal-carrinho').style.display = 'none';
    document.getElementById('formas-pagamento').classList.add('escondido');
}

function mostrarPagamento() {
    document.getElementById('shapes-pagamento');
    const secaoPagamento = document.getElementById('formas-pagamento');
    secaoPagamento.classList.toggle('escondido');
}

// INICIALIZAÇÃO DO SITE
window.onload = function() {
    carregarProdutos(produtos);
    mostrarSlides();
};