// Lista de produtos
const produtos = [
  { nome: "Camisa Oficial", categoria:"Roupa", descricao:"Tecido Dry Fit", imagens:["img/camisa atleticaf.jpeg","img/camisa atletica.jpeg"], valor:55 },
  { nome: "Camisa 1", categoria:"Roupa", descricao:"Tecido Dry Fit", imagens:["img/camisaEF.jpeg","img/camisaEC.jpeg"], valor:55 },
  { nome: "Camisa 2", categoria:"Roupa", descricao:"Tecido Dry Fit", imagens:["img/camisaCF.jpeg","img/camisaCC.jpeg"], valor:55 },
  { nome: "Copo Granada", categoria:"Acessório", descricao:"Copo preto fosco", imagens:["img/copo.jpg"], valor:30 },
  { nome: "Uniforme 1", categoria:"Roupa", descricao:"Tecido Dry Fit", imagens:["img/f.jpeg","img/c.jpeg"], valor:80 },
  { nome: "Uniforme 2", categoria:"Roupa", descricao:"Tecido Dry Fit", imagens:["img/f2.jpeg","img/c2.jpeg"], valor:80 },
  { nome: "Tirante Granada", categoria:"Acessório", descricao:"Perfeito para segurar seu copo", imagens:["img/tirante.jpg"], valor:15 }
];

// Mostra cards com carousel
function mostrarCards(listaProdutos){
  const container = document.getElementById("cardsContainer");
  container.innerHTML="";
  listaProdutos.forEach(prod=>{
    const card = document.createElement("div");
    card.classList.add("card","m-2","produto-card");
    card.style.width="18rem";
    card.dataset.nome = prod.nome;
    card.dataset.categoria = prod.categoria;
    card.dataset.tamanho = "";
    card.dataset.valor = prod.valor;

    let imagemHTML = prod.imagens.length>1 ?
      `<div id="carousel-${prod.nome.replace(/\s+/g,'')}" class="carousel slide" data-ride="carousel" data-interval="4300">
        <div class="carousel-inner">
          ${prod.imagens.map((img,idx)=>`<div class="carousel-item ${idx===0?'active':''}"><img class="d-block w-100" src="${img}" alt="${prod.nome}"></div>`).join("")}
        </div>
        <a class="carousel-control-prev" href="#carousel-${prod.nome.replace(/\s+/g,'')}" role="button" data-slide="prev"><span class="carousel-control-prev-icon"></span></a>
        <a class="carousel-control-next" href="#carousel-${prod.nome.replace(/\s+/g,'')}" role="button" data-slide="next"><span class="carousel-control-next-icon"></span></a>
      </div>` : `<img class="card-img-top" src="${prod.imagens[0]}" alt="${prod.nome}">`;

    card.innerHTML=`
      ${imagemHTML}
      <div class="card-body d-flex flex-column">
        <h5 class="card-title">${prod.nome}</h5>
        <p class="card-text">${prod.descricao}</p>
        <p><b>R$ ${prod.valor.toFixed(2)}</b></p>
        <button class="btn btn-outline-primary btn-selecionar">Selecionar</button>
        ${prod.categoria==="Roupa"?`
          <div class="tamanhos mt-2">
            <button class="btn btn-outline-secondary btn-sm btn-tamanho">P</button>
            <button class="btn btn-outline-secondary btn-sm btn-tamanho">M</button>
            <button class="btn btn-outline-secondary btn-sm btn-tamanho">G</button>
            <button class="btn btn-outline-secondary btn-sm btn-tamanho">GG</button>
          </div>`:""}
      </div>
    `;

    const btnSelecionar = card.querySelector(".btn-selecionar");
    const botoesTamanho = card.querySelectorAll(".btn-tamanho");

    btnSelecionar.addEventListener("click",()=>{
      card.classList.toggle("selecionado");
      if(!card.classList.contains("selecionado")){
        card.dataset.tamanho="";
        botoesTamanho.forEach(b=>b.classList.remove("active"));
      }
      atualizarSelecionados();
    });

    botoesTamanho.forEach(b=>{
      b.addEventListener("click",()=>{
        botoesTamanho.forEach(bt=>bt.classList.remove("active"));
        b.classList.add("active");
        card.dataset.tamanho = b.textContent;
        atualizarSelecionados();
      });
    });

    container.appendChild(card);
  });
}

// Atualiza lista de selecionados e valor total
function atualizarSelecionados(){
  const selecionados = Array.from(document.querySelectorAll(".produto-card.selecionado"));
  const nomes = selecionados.map(c=>c.dataset.categoria==="Roupa"?`${c.dataset.nome} - ${c.dataset.tamanho||"Sem tamanho"}`:c.dataset.nome);
  document.getElementById("produtosSelecionados").innerHTML = nomes.map(n=>`<li class="list-group-item">${n}</li>`).join("");
  const total = selecionados.reduce((sum,c)=>sum+parseFloat(c.dataset.valor),0);
  document.getElementById("totalPedido").textContent=`Valor total: R$ ${total.toFixed(2)}`;
}

// Inicializa cards
mostrarCards(produtos);

// Função de busca
function pesquisarProduto(event){
  event.preventDefault();
  const query = document.getElementById("searchInput").value.trim().toLowerCase();
  const resultados = produtos.filter(p=>p.nome.toLowerCase().includes(query)||p.categoria.toLowerCase().includes(query));
  mostrarCards(resultados.length>0?resultados:produtos);
}
