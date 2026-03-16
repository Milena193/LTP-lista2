export default class Contador {
    valor
    constructor(valor){
        this.valor=valor
    }
    incrementar(){
        this.valor += 1
    }
    mostrar(){
        console.log(`Valor atual :${this.valor}`)
    }
}