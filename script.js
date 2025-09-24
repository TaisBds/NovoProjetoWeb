/* Crie um código capaz de criar elementos HTML de maneira dinâmica, por 
exemplo, parágrafo, listas, links e tabelas, de acordo com a escolha do usuário. */

    const tipoSelect = document.getElementById("tipo");
    const conteudoInput = document.getElementById("conteudo");
    const criarBtn = document.getElementById("criar");
    const resultado = document.getElementById("resultado");

    criarBtn.addEventListener("click", () => {
      const tipo = tipoSelect.value;
      const conteudo = conteudoInput.value.trim();

      if (!conteudo) {
        alert("Digite algum conteúdo!");
        return;
      }

      let elemento;

      if (tipo === "p") {
        elemento = document.createElement("p");
        elemento.innerText = conteudo;

      } else if (tipo === "ul") {
        elemento = document.createElement("ul");
        const items = conteudo.split(","); // separa por vírgula
        items.forEach(texto => {
          const li = document.createElement("li");
          li.innerText = texto.trim();
          elemento.appendChild(li);
        });

      } else if (tipo === "a") {
        elemento = document.createElement("a");
        elemento.href = conteudo.startsWith("http") ? conteudo : "#";
        elemento.innerText = "Clique aqui";
        elemento.target = "_blank";

      } else if (tipo === "table") {
        elemento = document.createElement("table");
        elemento.border = "1";
        const linhas = conteudo.split(";"); //  linhas 
        linhas.forEach(linha => {
          const tr = document.createElement("tr");
          const colunas = linha.split(","); //  colunas 
          colunas.forEach(col => {
            const td = document.createElement("td");
            td.innerText = col.trim();
            tr.appendChild(td);
          });
          elemento.appendChild(tr);
        });
      }

      resultado.appendChild(elemento);
      conteudoInput.value = "";
    });

    /*Crie um código no qual é possível adicionar eventos a página HTML, como clique, 
pressionar uma tecla, preencher os dados e apresentar o resultado em tela. 
Organize o código em funções.  */

    const botao = document.getElementById("botaoClique");
    const inputTecla = document.getElementById("inputTecla");
    const form = document.getElementById("formDados");
    const resultado2 = document.getElementById("resultado2");

    // Função para lidar com o clique do botão
    function cliqueBotao() {
      const p = document.createElement("p");
      p.innerText = "Você clicou no botão!";
      resultado2.appendChild(p);
    }

    // Função para lidar com tecla pressionada
    function teclaPressionada(event) {
      if(event.key === "Enter") {
        const p = document.createElement("p");
        p.innerText = `Você pressionou Enter e digitou: "${inputTecla.value}"`;
        resultado2.appendChild(p);
        inputTecla.value = "";
      }
    }

    // Função para lidar com envio do formulário
    function enviarFormulario(event) {
      event.preventDefault(); // Evita recarregar a página
      const nome = document.getElementById("nome").value.trim();
      const idade = document.getElementById("idade").value.trim();
      if(nome && idade) {
        const p = document.createElement("p");
        p.innerText = `Nome: ${nome}, Idade: ${idade}`;
        resultado2.appendChild(p);
        form.reset();
      } else {
        alert("Preencha todos os campos!");
      }
    }

    // Adicionando os eventos
    botao.addEventListener("click", cliqueBotao);
    inputTecla.addEventListener("keypress", teclaPressionada);
    form.addEventListener("submit", enviarFormulario);

    /*Crie um pequeno sistema que gerencie um carrinho de compras, permitindo o 
usuário adicionar ou remover itens do carrinho. Utilize array para o 
desenvolvimento da questão e aplique a interatividade através do DOM. */

  // Array que vai armazenar os itens do carrinho
let carrinho = [];

// Função para atualizar a lista do carrinho no DOM
function atualizarCarrinho() {
    const lista = document.getElementById("carrinhoLista");
    lista.innerHTML = ""; // Limpa a lista antes de atualizar

    if (carrinho.length === 0) {
        const p = document.createElement("p");
        p.textContent = "O carrinho está vazio.";
        lista.appendChild(p);
        return;
    }

    carrinho.forEach((item, index) => {
        const li = document.createElement("li");

        // Texto do item
        const spanItem = document.createElement("span");
        spanItem.textContent = item;
        li.appendChild(spanItem);

        // Botão de remover
        const btnRemover = document.createElement("button");
        btnRemover.textContent = "Remover";
        btnRemover.className = "remove-btn";
        btnRemover.onclick = () => removerItem(index);
        li.appendChild(btnRemover);

        lista.appendChild(li);
    });
}

// Função para adicionar item ao carrinho
function adicionarItem() {
    const input = document.getElementById("itemInput");
    const item = input.value.trim();

    if (item !== "") {
        carrinho.push(item);
        input.value = "";
        atualizarCarrinho();
    } else {
        alert("Digite um item válido!");
    }
}

// Função para remover item do carrinho
function removerItem(index) {
    carrinho.splice(index, 1);
    atualizarCarrinho();
}
