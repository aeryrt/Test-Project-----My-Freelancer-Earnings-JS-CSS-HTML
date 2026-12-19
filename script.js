
// Recuperando o dinheiro da memoria
function carregarGanhos() {
    try {
        const saved = JSON.parse(
            localStorage.getItem("freelanceEarnings") || "[]"
        );
        return Array.isArray(saved) ? saved : [];
    } catch {
        return [];
    }
}

let listaDeGanhos = carregarGanhos();

const form = document.getElementById("earningsForm");
const tabela = document.getElementById("listaDoDinheiro");

const formatMoney = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
});

// A memoria do trabalhador brasileiro
function salvarNaMemoria() {
    localStorage.setItem(
        "freelanceEarnings",
        JSON.stringify(listaDeGanhos)
    );
}

// Fazendo as contas da sobrevivencia
function calcularTotais() {
    let dinheiroSuado = 0;
    let horasDeLuta = 0;

    listaDeGanhos.forEach(entry => {
        dinheiroSuado += entry.amount;
        horasDeLuta += entry.hours;
    });

    const hourlyRate = horasDeLuta > 0
        ? dinheiroSuado / horasDeLuta
        : 0;

    document.getElementById("dinheiroSuado").textContent =
        formatMoney.format(dinheiroSuado);

    document.getElementById("horasDeLuta").textContent =
        horasDeLuta.toFixed(2);

    document.getElementById("hourlyRate").textContent =
        formatMoney.format(hourlyRate);
}

// Cade o dinheiro que estava aqui?
function deleteEntry(id) {
    listaDeGanhos = listaDeGanhos.filter(
        entry => entry.id !== id
    );

    salvarNaMemoria();
    atualizarDashboard();
}

function formatDate(date) {
    return new Date(date + "T12:00:00").toLocaleDateString(
        "en-US",
        {
            month: "short",
            day: "numeric",
            year: "numeric"
        }
    );
}

// Organizando o caos financeiro
function renderHistory() {
    tabela.replaceChildren();

    if (listaDeGanhos.length === 0) {
        const row = tabela.insertRow();
        const cell = row.insertCell();

        cell.colSpan = 5;
        cell.textContent = "No earnings recorded yet.";
        cell.style.textAlign = "center";
        cell.style.color = "#94a3b8";

        return;
    }

    const ganhosOrdenados = [...listaDeGanhos].sort(
        (a, b) => b.date.localeCompare(a.date)
    );

    ganhosOrdenados.forEach(entry => {
        const row = tabela.insertRow();

        const dados = [
            formatDate(entry.date),
            entry.platform,
            formatMoney.format(entry.amount),
            entry.hours.toFixed(2)
        ];

        dados.forEach(value => {
            row.insertCell().textContent = value;
        });

        const actionCell = row.insertCell();
        const botaoDoAdeus = document.createElement("button");

        botaoDoAdeus.textContent = "Delete";
        botaoDoAdeus.className = "delete-btn";

        botaoDoAdeus.addEventListener("click", () => {
            deleteEntry(entry.id);
        });

        actionCell.appendChild(botaoDoAdeus);
    });
}

function atualizarDashboard() {
    calcularTotais();
    renderHistory();
}

// Mais um dia de luta, mais um pix
form.addEventListener("submit", event => {
    event.preventDefault();

    const plataforma = document.getElementById("plataforma").value;

    const grana = Number(
        document.getElementById("grana").value
    );

    const hours = Number(
        document.getElementById("hours").value
    );

    const dataDoCorre = document.getElementById("dataDoCorre").value;

    if (
        !Number.isFinite(grana) ||
        !Number.isFinite(hours) ||
        grana <= 0 ||
        hours <= 0 ||
        !dataDoCorre
    ) {
        alert("Please enter valid earnings, hours and date.");
        return;
    }

    const pixDosCria = {
        id: crypto.randomUUID(),
        platform: plataforma,
        amount: grana,
        hours: hours,
        date: dataDoCorre
    };

    listaDeGanhos.push(pixDosCria);

    salvarNaMemoria();
    atualizarDashboard();

    form.reset();
    definirDataAtual();
});

// Porque o tempo nao para
function definirDataAtual() {
    const hoje = new Date();

    const year = hoje.getFullYear();
    const month = String(hoje.getMonth() + 1).padStart(2, "0");
    const day = String(hoje.getDate()).padStart(2, "0");

    document.getElementById("dataDoCorre").value =
        `${year}-${month}-${day}`;
}

// Se tudo deu certo, temos um aplicativo
definirDataAtual();
atualizarDashboard();
