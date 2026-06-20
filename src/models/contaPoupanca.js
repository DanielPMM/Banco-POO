import ContaAbstrata from "./ContaAbstrata.js";

class ContaPoupanca extends ContaAbstrata {
    aplicarRendimentoper(percentual) {
        const saldoAtual = this.consultarSaldo();
        const rendimento = saldoAtual * (percentual / 100);
        this.depositar(rendimento);

    }
}

export default ContaPoupanca;