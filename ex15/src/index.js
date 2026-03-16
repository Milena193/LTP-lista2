import Produto from "./Produto.js";

const num = new Produto("colar", 100)
console.log(`Preco com desconto: ${num.aplicarDesconto(20)}`)