const btn = document.getElementById("btn");
const resultado = document.getElementById("resultado");

function lerNumero(inputId) {
    const campo = document.getElementById(inputId);
    const texto = campo.value.trim();

    if (texto === "") return null; 

    const valor = Number(texto);
    if (Number.isNaN(valor)) return null; 

    return valor;
}

btn.addEventListener("click", () => {
    const n1 = lerNumero("n1");
    const n2 = lerNumero("n2");
    const n3 = lerNumero("n3");
    const freq = lerNumero("freq");

    // Validação de campos vazios
    if (n1 === null || n2 === null || n3 === null || freq === null) {
        resultado.className = "resultado erro";
        resultado.textContent = "Preencha todos os campos corretamente.";
        return;
    }

    // Validação de intervalos
    if (n1 < 0 || n1 > 10 || n2 < 0 || n2 > 10 || n3 < 0 || n3 > 10) {
        resultado.className = "resultado erro";
        resultado.textContent = "Notas devem estar entre 0 e 10.";
        return;
    }

    if (freq < 0 || freq > 100) {
        resultado.className = "resultado erro";
        resultado.textContent = "Frequência deve estar entre 0 e 100%.";
        return;
    }

    // Cálculo da média
    const media = (n1 + n2 + n3) / 3;
    let situacao;
    let classeCSS;

    // Lógica de Aprovação
    if (media >= 7 && freq >= 75) {
        situacao = "APROVADO";
        classeCSS = "aprovado";
    } else if (media >= 5 && freq >= 75) {
        situacao = "RECUPERAÇÃO";
        classeCSS = "recuperacao";
    } else {
        situacao = "REPROVADO";
        classeCSS = "reprovado";
    }

    // Exibição Final
    resultado.className = `resultado ${classeCSS}`;
    resultado.innerHTML = `
        <strong>Média:</strong> ${media.toFixed(1)} <br>
        <strong>Frequência:</strong> ${freq}% <br>
        <strong>Situação:</strong> ${situacao}
    `;
});
