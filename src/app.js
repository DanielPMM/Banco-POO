import Cliente from "./models/Cliente.js";
import ContaCorrente from "./models/ContaCorrente.js";
import ContaPoupanca from "./models/contaPoupanca.js";


const cliente1 = new Cliente("Daniel", "49557818110", "daniel20.pires@hotmail.com");

const contaCorrente1 = new ContaCorrente(
    "123456-0",
    cliente1
);

const contaPoupanca1 = new ContaPoupanca(
    "065432-1",
    cliente1
)


console.log(contaCorrente1.consultarSaldo());

contaCorrente1.depositar(20);

console.log(contaCorrente1.consultarSaldo());

contaCorrente1.sacar(10);

console.log(contaCorrente1.consultarSaldo());

console.log (cliente1.email);

/////////////////

console.log(contaPoupanca1.consultarSaldo());

contaPoupanca1.depositar(20);

console.log(contaPoupanca1.consultarSaldo());

contaPoupanca1.sacar(10);

console.log(contaPoupanca1.consultarSaldo());

console.log (cliente1.email);