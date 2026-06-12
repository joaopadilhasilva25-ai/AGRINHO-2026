const producao = document.getElementById("producao");
const sustentabilidade = document.getElementById("sustentabilidade");

producao.addEventListener("input", () => {
    document.getElementById("valorProducao").textContent = producao.value;
});

sustentabilidade.addEventListener("input", () => {
    document.getElementById("valorSustentabilidade").textContent = sustentabilidade.value;
});

function avaliar() {
    let p = Number(producao.value);
    let s = Number(sustentabilidade.value);

    let resultado = document.getElementById("resultado");

    if (Math.abs(p - s) <= 15) {
        resultado.innerHTML =
        "✅ Excelente! Há equilíbrio entre produção e preservação ambiental.";
        resultado.style.color = "green";
    }
    else if (p > s) {
        resultado.innerHTML =
        "⚠️ Produção alta, mas é preciso investir mais em práticas sustentáveis.";
        resultado.style.color = "orange";
    }
    else {
        resultado.innerHTML =
        "🌿 Sustentabilidade alta! É possível aumentar a produção de forma responsável.";
        resultado.style.color = "blue";
    }
}