const form = document.getElementById("imcForm");
const peso = document.getElementById("peso");
const altura = document.getElementById("altura");
const edad = document.getElementById("edad");
const imcValue = document.getElementById("imcValue");
const imcCategory = document.getElementById("imcCategory");
const recommendationText = document.getElementById("recommendationText");
const resultSection = document.getElementById("resultSection");
const historyList = document.getElementById("historyList");
const clearBtn = document.getElementById("clearHistoryBtn");

let history = JSON.parse(localStorage.getItem("limberIMC")) || [];

function calcularIMC(p, a) {
    return p / Math.pow(a / 100, 2);
}

function categoriaIMC(imc) {
    if (imc < 18.5) return "Bajo peso";
    if (imc < 25) return "Normal";
    if (imc < 30) return "Sobrepeso";
    return "Obesidad";
}

function recomendacion(cat) {
    return {
        "Bajo peso": "Considera mejorar tu nutrición con ayuda profesional.",
        "Normal": "Excelente estado. Mantén tu estilo de vida.",
        "Sobrepeso": "Actividad física y alimentación balanceada recomendadas.",
        "Obesidad": "Consulta con un especialista para un plan de salud."
    }[cat];
}

form.addEventListener("submit", e => {
    e.preventDefault();

    const imc = calcularIMC(+peso.value, +altura.value);
    const cat = categoriaIMC(imc);

    imcValue.textContent = imc.toFixed(1);
    imcCategory.textContent = cat;
    recommendationText.textContent = recomendacion(cat);

    resultSection.classList.remove("hidden");

    history.unshift({
        imc: imc.toFixed(1),
        fecha: new Date().toLocaleString()
    });

    history = history.slice(0, 8);
    localStorage.setItem("limberIMC", JSON.stringify(history));
    renderHistory();
});

function renderHistory() {
    if (!history.length) {
        historyList.innerHTML = "<p class='muted'>Sin registros</p>";
        clearBtn.classList.add("hidden");
        return;
    }

    clearBtn.classList.remove("hidden");
    historyList.innerHTML = history.map(h =>
        `<div class="history-item">IMC ${h.imc} · ${h.fecha}</div>`
    ).join("");
}

clearBtn.addEventListener("click", () => {
    if (confirm("¿Eliminar historial?")) {
        history = [];
        localStorage.removeItem("limberIMC");
        renderHistory();
    }
});

renderHistory();
console.log("🚀 LIMBER IMC listo");
