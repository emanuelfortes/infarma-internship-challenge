const transacoes = require('./transacoes.js');
const { calcularSaldo , encontrarMaiorGasto } = require('./logica.js');

const saldoFinal = calcularSaldo(transacoes);
const maiorGasto = encontrarMaiorGasto(transacoes);

console.log("Saldo final:", saldoFinal);
console.log("Maior gasto:", maiorGasto.valor);