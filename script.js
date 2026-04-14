let mes = 0;
let ano = 1;

const meses = [
    "Janeiro","Fevereiro","Março","Abril","Maio","Junho",
    "Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"
];

let eventos = JSON.parse(localStorage.getItem("eventos")) || {};

function salvarEventos() {
    localStorage.setItem("eventos", JSON.stringify(eventos));
}

function criarCalendario() {
    const calendario = document.getElementById("calendario");
    calendario.innerHTML = "";

    document.getElementById("mesAno").innerText = meses[mes] + " - Ano " + ano;

    for (let i = 1; i <= 31; i++) {
        let diaDiv = document.createElement("div");
        diaDiv.className = "dia";

        let chave = `${ano}-${mes}-${i}`;

        diaDiv.innerHTML = `<strong>${i}</strong>`;

        if (eventos[chave]) {
            eventos[chave].forEach(ev => {
                let e = document.createElement("div");
                e.className = "evento";
                e.innerText = ev;
                diaDiv.appendChild(e);
            });
        }

        diaDiv.onclick = () => {
            let texto = prompt("Adicionar evento:");
            if (texto) {
                if (!eventos[chave]) eventos[chave] = [];
                eventos[chave].push(texto);
                salvarEventos();
                criarCalendario();
            }
        };

        calendario.appendChild(diaDiv);
    }
}

function proximoMes() {
    mes++;
    if (mes > 11) {
        mes = 0;
        ano++;
    }
    criarCalendario();
}

function voltarMes() {
    mes--;
    if (mes < 0) {
        mes = 11;
        if (ano > 1) ano--;
    }
    criarCalendario();
}

criarCalendario();