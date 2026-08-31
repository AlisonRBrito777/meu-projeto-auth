// auth.js - Lógica de Autenticação JWT

function autenticarUsuario(usuario, senha) {
    if (usuario === "admin" && senha === "1234") {
        return {
            sucesso: true,
            token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.exemplo"
        };
    }
    return { sucesso: false, mensagem: "Credenciais inválidas" };
}

module.exports = { autenticarUsuario };

//Alteração para o pull request
