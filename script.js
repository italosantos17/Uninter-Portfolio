/**
 * LÓGICA DE ALTERNÂNCIA DE TEMA (DARK/LIGHT MODE)
 */
const botaoTema = document.getElementById("toggle-tema");

// Função para aplicar o tema correto baseado no que está salvo
function aplicarTema() {
    const preferenciaTema = localStorage.getItem("tema");
    if (preferenciaTema === "claro") {
        document.body.classList.add("light-mode");
        document.documentElement.classList.add("light-mode");
        botaoTema.textContent = "🌙 Modo Escuro";
    } else {
        document.body.classList.remove("light-mode");
        document.documentElement.classList.remove("light-mode");
        botaoTema.textContent = "☀️ Modo Claro";
    }
}

// Evento de clique para trocar o tema
botaoTema.addEventListener("click", function () {
    const isLight = document.body.classList.contains("light-mode");
    
    // Inverte o estado atual
    if (isLight) {
        localStorage.setItem("tema", "escuro");
    } else {
        localStorage.setItem("tema", "claro");
    }
    aplicarTema(); // Atualiza a interface
});

// Inicializa o tema ao carregar a página
aplicarTema();

/**
 * VALIDAÇÃO E SIMULAÇÃO DO FORMULÁRIO DE CONTATO
 */
document.getElementById('formulario').addEventListener('submit', function(event) {
    // Impede o envio real do formulário para processar via JS
    event.preventDefault();

    // Captura e limpa espaços extras nos valores dos inputs
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();

    // Requisito: Validação de campos obrigatórios preenchidos
    if (nome === "" || email === "" || mensagem === "") {
        alert("Por favor, preencha todos os campos obrigatórios.");
        return;
    }

    // Requisito: Validação de formato de E-mail usando Regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert("O formato do e-mail é inválido. Ex: usuario@dominio.com");
        return;
    }

    // Requisito: Simulação de sucesso
    console.log("Sucesso no envio:", { nome, email, mensagem });
    alert("Mensagem enviada com sucesso! (Simulação)");

    // Limpa os campos após o envio
    this.reset();
});