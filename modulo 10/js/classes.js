export class Veiculo {
    constructor(nome, placa, entrada = new Date()) {
        this.nome = nome;
        this.placa = placa;
        this.entrada = entrada;
    }
}

export class Estacionamento {
    constructor() {
        this.veiculos = this.ler() || [];
    }

    adicionar(veiculo) {
        this.veiculos.push(veiculo);
        this.salvar();
    }

    remover(placa) {
        // Programação Funcional: filter para criar nova lista sem o veículo removido
        this.veiculos = this.veiculos.filter(v => v.placa !== placa);
        this.salvar();
    }

    buscar(placa) {
        // Programação Funcional: find para localizar um item específico
        return this.veiculos.find(v => v.placa === placa);
    }

    salvar() {
        localStorage.setItem("patio", JSON.stringify(this.veiculos));
    }

    ler() {
        return JSON.parse(localStorage.getItem("patio"));
    }
}