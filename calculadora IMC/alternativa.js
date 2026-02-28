/**
 * =========================================
 * CALCULADORA DE IMC COM LOCALSTORAGE
 * -----------------------------------------
 * - Captura dados do formulário
 * - Calcula IMC
 * - Classifica o resultado
 * - Salva no localStorage
 * - Renderiza tabela de usuários
 * =========================================
 */

/**
 * Chave única usada no localStorage
 * (evita erro de digitação em vários pontos)
 */
const STORAGE_KEY = "usuariosCadastrados";

/**
 * Aguarda o carregamento completo do DOM
 */
document.addEventListener("DOMContentLoaded", () => {
    const formulario = document.getElementById("formImc");

    // Evento de envio do formulário
    formulario.addEventListener("submit", handleSubmit);

    // Carrega usuários salvos ao iniciar a página
    carregarUsuarios();
});

/**
 * =========================================
 * EVENTO PRINCIPAL
 * =========================================
 */

/**
 * Controla o envio do formulário
 */
function handleSubmit(event) {
    event.preventDefault();

    // 1. Captura os valores do formulário
    const dadosUsuario = obterDadosFormulario();

    // 2. Calcula o IMC
    const imc = calcularImc(dadosUsuario.altura, dadosUsuario.peso);

    // 3. Classifica o IMC
    const classificacao = classificarImc(imc);

    // 4. Organiza os dados finais
    const usuarioFinal = montarUsuarioFinal(
        dadosUsuario,
        imc,
        classificacao
    );

    // 5. Salva no localStorage
    salvarUsuario(usuarioFinal);

    // 6. Atualiza a tabela
    carregarUsuarios();

    // 7. Limpa o formulário
    event.target.reset();
}

/**
 * =========================================
 * CAPTURA E ORGANIZAÇÃO DE DADOS
 * =========================================
 */

/**
 * Obtém os valores preenchidos no formulário
 */
function obterDadosFormulario() {
    return {
        nome: document.getElementById("nome").value.trim(),
        peso: parseFloat(document.getElementById("peso").value),
        altura: parseFloat(document.getElementById("altura").value)
    };
}

/**
 * Monta o objeto final do usuário
 */
function montarUsuarioFinal(dados, imc, classificacao) {
    return {
        ...dados,
        imc: imc.toFixed(2),
        classificacao: classificacao,
        dataCadastro: new Date().toLocaleDateString("pt-BR")
    };
}

/**
 * =========================================
 * REGRAS DE NEGÓCIO (IMC)
 * =========================================
 */

/**
 * Calcula o IMC
 */
function calcularImc(altura, peso) {
    return peso / (altura * altura);
}

/**
 * Classifica o IMC de acordo com a OMS
 */
function classificarImc(imc) {
    if (imc < 18.5) return "Abaixo do peso";
    if (imc < 25) return "Peso normal";
    if (imc < 30) return "Sobrepeso";
    return "Obesidade";
}

/**
 * =========================================
 * LOCALSTORAGE
 * =========================================
 */

/**
 * Salva um novo usuário no localStorage
 */
function salvarUsuario(usuario) {
    const lista = obterUsuarios();
    lista.push(usuario);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lista));
}

/**
 * Obtém todos os usuários salvos
 */
function obterUsuarios() {
    const dados = localStorage.getItem(STORAGE_KEY);
    return dados ? JSON.parse(dados) : [];
}

/**
 * =========================================
 * TABELA
 * =========================================
 */

/**
 * Carrega os usuários e decide o que renderizar
 */
function carregarUsuarios() {
    const tabela = document.getElementById("corpoTabela");
    const usuarios = obterUsuarios();

    if (usuarios.length === 0) {
        tabela.innerHTML = `
            <tr>
                <td colspan="6">Nenhum registro encontrado</td>
            </tr>
        `;
        return;
    }

    renderizarTabela(usuarios);
}

/**
 * Renderiza a tabela com os usuários
 */
function renderizarTabela(lista) {
    const tabela = document.getElementById("corpoTabela");

    tabela.innerHTML = lista.map(usuario => `
        <tr>
            <td data-cell="nome">${usuario.nome}</td>
            <td data-cell="peso">${usuario.peso}</td>
            <td data-cell="altura">${usuario.altura}</td>
            <td data-cell="imc">${usuario.imc}</td>
            <td data-cell="classificacao">${usuario.classificacao}</td>
            <td data-cell="data">${usuario.dataCadastro}</td>
        </tr>
    `).join("");
}