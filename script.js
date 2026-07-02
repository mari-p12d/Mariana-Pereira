const passwordInput = document.getElementById('password');
const lengthSlider = document.getElementById('length');
const lengthVal = document.getElementById('length-val');
const generateBtn = document.getElementById('generate-btn');
const strengthText = document.getElementById('strength-text');
const feedbackText = document.getElementById('feedback-text');
const barFill = document.getElementById('bar-fill');

// Atualiza o texto do tamanho da senha na tela
lengthSlider.addEventListener('input', () => {
    lengthVal.textContent = lengthSlider.value;
});

// Função para gerar a senha e avaliar a força
function gerenciarSenha() {
    const tamanho = parseInt(lengthSlider.value);
    
    const letrasMinusculas = "abcdefghijklmnopqrstuvwxyz";
    const letrasMaiusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numeros = "0123456789";
    const simbolos = "!@#$%^&*()_+-=[]{}|;':\",./<>?";
    
    // Junta tudo para gerar a senha de forma aleatória baseado no tamanho slider
    const todosOsCaracteres = letrasMinusculas + letrasMaiusculas + numeros + simbolos;
    let senhaGerada = "";
    
    for (let i = 0; i < tamanho; i++) {
        const indexAleatorio = Math.floor(Math.random() * todosOsCaracteres.length);
        senhaGerada += todosOsCaracteres[indexAleatorio];
    }
    
    passwordInput.value = senhaGerada;
    avaliarForca(senhaGerada, tamanho);
}

// Função que analisa a senha e dá as classificações
function avaliarForca(senha, tamanho) {
    let pontos = 0;

    // Critérios de avaliação
    if (tamanho >= 8) pontos++;
    if (tamanho >= 14) pontos++;
    if (/[A-Z]/.test(senha)) pontos++;
    if (/[0-9]/.test(senha)) bytes = pontos++;
    if (/[^A-Za-z0-9]/.test(senha)) pontos++; // Tem símbolos

    // Classificação com adjetivos complementares
    if (tamanho < 6) {
        // Bloqueio por segurança básica
        strengthText.textContent = "Força: Crítica / Inaceitável";
        strengthText.style.color = "#ef4444";
        feedbackText.textContent = "Muito curta! Hackers quebrariam em milissegundos.";
        barFill.style.width = "10%";
        barFill.style.backgroundColor = "#ef4444";
    } else if (pontos <= 2) {
        strengthText.textContent = "Força: Fraca";
        strengthText.style.color = "#f97316";
        feedbackText.textContent = "Previsível e vulnerável. Adicione letras maiúsculas ou símbolos.";
        barFill.style.width = "35%";
        barFill.style.backgroundColor = "#f97316";
    } else if (pontos === 3) {
        strengthText.textContent = "Força: Média";
        strengthText.style.color = "#eab308";
        feedbackText.textContent = "Razoável, mas pode melhorar aumentando o tamanho.";
        barFill.style.width = "60%";
        barFill.style.backgroundColor = "#eab308";
    } else if (pontos === 4) {
        strengthText.textContent = "Força: Forte";
        strengthText.style.color = "#22c55e";
        feedbackText.textContent = "Muito boa! Segura para a maioria das contas.";
        barFill.style.width = "85%";
        barFill.style.backgroundColor = "#22c55e";
    } else {
        strengthText.textContent = "Força: Blindada / Indestrutível";
        strengthText.style.color = "#a855f7";
        feedbackText.textContent = "Excelente! Uma fortaleza em forma de senha.";
        barFill.style.width = "100%";
        barFill.style.backgroundColor = "#a855f7";
    }
}

// Evento do botão
generateBtn.addEventListener('click', gerenciarSenha);

// Gera uma senha assim que a página carrega
gerenciarSenha();