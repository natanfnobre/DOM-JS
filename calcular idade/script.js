
/*
DOMContentLoaded
Garante que todo o HTML já existe antes do JS rodar

getElementById("formImc")
Pega o <form>

addEventListener("submit", handleSubmit)
Diz: quando clicar em Enviar, execute a função handleSubmit

📌 ETAPA 1 — Preparar o JS e capturar o submit
*/

// Definir uma chave única
const STORAGE_KEY = "usuariosIdade";


document.addEventListener("DOMContentLoaded", function () {

    const formulario = document.getElementById("formImc");
    formulario.addEventListener("submit", handleSubmit);

    carregarUsuarios();
});

/*
🔍 O que está acontecendo aqui?

event.preventDefault()
Impede o comportamento padrão do formulário (recarregar página)

console.log(...)
Serve apenas para teste, para confirmar que o evento funciona
*/

function handleSubmit(event) {
    event.preventDefault();

    const dados = obterDadosFormulario();
    const idade = calcularIdade(dados.anoNascimento);
    const usuarioFinal = montarUsuarioFinal(dados, idade)

    salvarUsuario(usuarioFinal)
    adicionarUsuarioNaTabela(usuarioFinal)

    event.target.reset();
}

// 📌 ETAPA 2 — Capturar os dados do formulário
function obterDadosFormulario() {
    const nome = document.getElementById("nome").value.trim();
    const anoNascimento = parseInt(document.getElementById("anoNascimento").value
    );

    return {
        nome: nome,
        anoNascimento: anoNascimento
    };
}
/*getElementById
Estamos pegando os inputs pelo id:
nome
anoNascimento
Isso conecta o JS diretamente ao HTML.

.value
Pega o valor digitado no campo.

trim()
Remove espaços extras antes/depois do nome

return { ... }
Criamos um objeto com os dados
*/

function calcularIdade(anoNascimento) {
    const anoAtual = new Date().getFullYear();
    return anoAtual - anoNascimento;
}
/*
new Date()
Cria um objeto com a data atual do sistema.

.getFullYear()
Retorna apenas o ano atual (ex: 2026).
*/

function montarUsuarioFinal(dados, idade) {
    return {
        nome: dados.nome,
        anoNascimento: dados.anoNascimento,
        idade: idade,
        dataCadastro: new Date().toLocaleDateString("pt-BR")
    }
}
/*
🔍 O que está acontecendo aqui?
1️⃣ Função recebe tudo pronto

Ela não calcula nada, só organiza:
dados → vem do formulário
idade → já calculada antes
*/


// 📌 ETAPA 5 — Mostrar o usuário na tabela (DOM)
function adicionarUsuarioNaTabela(usuario) {
    const tabela = document.getElementById("corpoTabela");

    const linha = document.createElement("tr");

    linha.innerHTML = `
        <td>${usuario.nome}</td>
        <td>${usuario.anoNascimento}</td>
        <td>${usuario.idade}</td>
        <td>${usuario.dataCadastro}</td>
    `

    tabela.appendChild(linha);
}


// PARTE DE STORAGE - SALVAR OS USUARIOS NO ARMAZENAMENTO DA WEB
function obterUsuarios(){
    const dados = localStorage.getItem(STORAGE_KEY)
    return dados ? JSON.parse(dados) : [];
}

function salvarUsuario(usuario){
    const lista = obterUsuarios();

    lista.push(usuario);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(lista));
}
// 📌 ETAPA 7 — Carregar usuários salvos ao abrir a página

function carregarUsuarios(){
    const usuarios = obterUsuarios();

   usuarios.forEach(usuario => {
    adicionarUsuarioNaTabela(usuario);
   });
}