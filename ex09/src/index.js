import ContaBancaria from "./ContaBancaria.js";

const conta = new ContaBancaria("Poliana", 0)
conta.depositar(500)
conta.sacar(200)
console.log(` Saldo: ${conta.saldo}`)