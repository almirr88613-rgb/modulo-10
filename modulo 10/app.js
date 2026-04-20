import { Veiculo, Estacionamento } from './classes.js';
import { formatarData, calcularTempo } from './utils.js';

const patio = new Estacionamento();
const form = document.querySelector("#form-veiculo");
const tabela = document.querySelector("#patio");

const renderizar = () => {
    tabela.innerHTML = "";
    
    // Programação Funcional: map para transformar objetos em strings HTML
    patio.veiculos.map(veiculo => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${veiculo.nome}</td>
            <td>${veiculo.placa}</td>
            <td>${formatarData(veiculo.entrada)}</td>
            <td>
                <button class="btn-delete" data-placa="${veiculo.placa}">Encerrar</button>
            </td>
        `;
        tabela.appendChild(row);
    });
};

// Manipulação do DOM com addEventListener
form.addEventListener("submit", (e) => {
    e.preventDefault();
    const nome = document.querySelector("#nome").value;
    const placa = document.querySelector("#placa").value;

    if (patio.buscar(placa)) {
        alert("Este veículo já está no pátio!");
        return;
    }

    const novoVeiculo = new Veiculo(nome, placa);
    patio.adicionar(novoVeiculo);
    
    form.reset();
    renderizar();
});

tabela.addEventListener("click", (e) => {
    if (e.target.classList.contains("btn-delete")) {
        const placa = e.target.dataset.placa;
        const veiculo = patio.buscar(placa);
        const tempo = calcularTempo(veiculo.entrada);

        if (confirm(`O veículo ${veiculo.nome} permaneceu por ${tempo} minutos. Deseja encerrar?`)) {
            patio.remover(placa);
            renderizar();
        }
    }
});

// Inicialização
renderizar();