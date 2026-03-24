// ==========================
// CAPTURANDO ELEMENTOS HTML
// ==========================

//estamos pegando o formulário pelo id
const form = document.getElementById("formCadastro") 

// pegando o nome digitado no campo input
const inputNome = document.getElementById("nome") 

// lista para a exebição dos nomes cadstrados
const listaAlunos = document.getElementById("listaAlunos") 

// =======================
// VARIÁVEIS DE CONTROLE
// =======================

// Array que vai armazenar os dados (nosso "banco de dados")
let alunos = [];

//Variavelpara saber se estamos editando alguém
// null = não está editando

let indiceEdicao = null;

// =================================
// EVENTO DE ENVIO DO FORMULARIO
// =================================

form.addEventListener("submit", function(event){
//Impede que a página recarregue
event.preventDefault();

//Pegamos o valor digitado e removemos espaços extras

const nomeDigitado = inputNome.value.trim();

// ===================================
// VALIDAÇÃO
// ===================================

// se estiver vazio, mostra alerta e para o codigo
if (nomeDigitado === ""){
    alert("Digite um valor válido.");
    return;
}

// ==========================
// CREATE ou UPDATE
//===========================
if (indiceEdicao === null) {
    //Adiciona o nome na Array
    alunos.push(nomeDigitado);
} else {

// se estamos editando -> UPDATE

// Substitui o valor antigo pelo novo
alunos[indiceEdicao] = nomeDigitado;

indiceEdicao = null;
}

//Limpa o campo após salvar
inputNome.value = "";

renderizarLista();

});


// ======================
// FUNÇÃO: LISTAR (READ)
// ======================
function renderizarLista() {
//Limpar a lista antes de redesenhar
listaAlunos.innerHTML = "";

//percorre o array de pessoas
alunos.forEach(function(aluno, indice){
    // para cada item, adicionamos um elemento na Lista
    listaAlunos.innerHTML +=`
    <li>

        <!-- Mostra o nome -->
        <span>${aluno}</span>

        <!-- Botões de ação -->
        <div class="acoes">

        <!-- Botão de editar -->
        <button onclick= "editarAlunos(${indice})">
        Editar
        </button>

        <!-- Botão de excluir -->
        <button onclick="excluirAluno(${indice})">
        Excluir
        </button>

        </div>

    </li> 
    `;
}) ;

}

// ==========================
// FUNÇÃO: EDITAR (UPDATE)
// ==========================

function editarAlunos(indice){
    // Coloca o nome selecionado dentro do input
    inputNome.value = alunos[indice];

    // Guarda o índice para saber qual item será atualizado
    indiceEdicao = indice;
}
// ==========================
// FUNÇÃO: EXCLUIR (DELETE)
// ==========================

function excluirAluno(indice){
    //Remover 1 item do Array a partir do índice
    alunos.splice(indice, 1);

    //Atualiza a lista na tela
    renderizarLista();
}