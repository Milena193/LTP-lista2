export default class ContaBancaria {
    titular
    saldo
    constructor(titular, saldo){
        this.titular=titular
        this.saldo=saldo
    }
    depositar(valor){
        this.saldo += valor
    }
    sacar(valor){
        this.saldo -= valor
    }

}