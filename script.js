function calcularIMC() {
    let peso = document.getElementById("peso").value;
    let altura = document.getElementById("altura").value;

    if (!peso || !altura) {
        alert("Preencha peso e altura!");
        return;
    }

    // Se a pessoa digitar 170 vira 1.70
    if (altura > 3) {
        altura = altura / 100;
    }

    let imc = peso / (altura * altura);
    imc = Number(imc).toFixed(2); // garante número com 2 casas

    document.getElementById("imc").innerText = imc;

    // Converter pra número primeiro (ANTES de usar)
    let imcNum = parseFloat(imc);

    // cor base (todos iguais, mais escuro)
    document.getElementById("abaixo").style.background = "#1e293b";
    document.getElementById("ideal").style.background = "#1e293b";
    document.getElementById("acima").style.background = "#1e293b";

    // destaque (mais claro)
    if (imcNum < 18.5) {
    document.getElementById("abaixo").style.background = "#fbbf24"; // amarelo claro
    } 
    else if (imcNum < 25) {
    document.getElementById("ideal").style.background = "#4ade80"; // verde claro
    } 
    else {
    document.getElementById("acima").style.background = "#f87171"; // vermelho claro
    }
    }   