class ContaAbstrata{
    numero;
    cliente;
    #saldo;

    constructor(numero, cliente){
        this.numero = numero;
        this.cliente = cliente;
        this.#saldo = 0;

    }

    depositar(valor) {
        if(valor <= 0){
            throw new Error("Valor invalido.")

        }

        this.#saldo += valor;
    }
    sacar(valor){
        if(valor <= 0){
            throw new Error("informe um valor positivo para o saque.")
        }

        if(valor > this.#saldo){
            throw new Error ("Saldo insulficente");
        }

        this.#saldo -= valor;
    }

    transferir(valor, contaDestino){
        this.sacar(valor);
        contaDestino.depositar(valor)
        }
    
    consultarSaldo(){
        return this.#saldo;
    }
}

export default ContaAbstrata;