import Calculadora from "./Calculadora.js";

const calc1 = new Calculadora(10,5);

console.log(`Soma: ${calc1.somar()}`);
console.log(`Subtração: ${calc1.subtrair()}`);
console.log(`Multiplicação: ${calc1.multiplicar()}`);
console.log(`Divisão: ${calc1.dividir()}`);