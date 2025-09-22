let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

function salvar() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function renderizar() {
    const lista = document.getElementById("lista");
    lista.innerHTML = "";

    tarefas.forEach((item, index) => {
        const li = document.createElement("li");
        li.className = item.feito ? "feito" : "";

        const span = document.createElement("span");
        span.textContent = item.texto;
        span.onclick = () => toggleFeito(index);
        li.appendChild(span);

        const divBotoes = document.createElement("div");
        divBotoes.className = "botoes";

        const btnEditar = document.createElement("button");
        btnEditar.textContent = "Editar";
        btnEditar.onclick = () => editarTarefas(index);

        const btnRemover = document.createElement("button");
        btnRemover.textContent = "Remover";
        btnRemover.onclick = () => removerTarefa(index);

        divBotoes.appendChild(btnEditar);
        divBotoes.appendChild(btnRemover);
        li.appendChild(divBotoes);

        lista.appendChild(li); // <- ADICIONA o <li> na lista!
    });

    salvar();
}

function adicionarTarefa() {
    const input = document.getElementById("tarefa");
    const texto = input.value.trim(); // Corrigido de ariaValueMax para value

    if (texto === "") return alert("Digite algo!");
    tarefas.push({ texto: texto, feito: false });
    input.value = "";
    renderizar();
}

function editarTarefas(index) {
    const novoTexto = prompt("Edite a tarefa", tarefas[index].texto);
    if (novoTexto !== null && novoTexto.trim() !== "") {
        tarefas[index].texto = novoTexto.trim(); // Corrigido: .trim()
        renderizar();
    }
}

function removerTarefa(index) {
    if (confirm("Tem certeza que deseja remover esta tarefa?")) {
        tarefas.splice(index, 1);
        renderizar();
    }
}

function toggleFeito(index) {
    tarefas[index].feito = !tarefas[index].feito;
    renderizar();
}

function limparTudo() {
    if (confirm("Deseja apagar toda a lista???")) {
        tarefas = [];
        renderizar();
    }
}
