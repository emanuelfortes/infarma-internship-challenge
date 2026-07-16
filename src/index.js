const transacoes = require('./transacoes.js');
const { calcularSaldo , encontrarMaiorGasto } = require('./logica.js');

const saldoFinal = calcularSaldo(transacoes);
const maiorGasto = encontrarMaiorGasto(transacoes);

console.log(`O saldo final é ${saldoFinal}`);
console.log(`O maior gasto é ${maiorGasto.valor}: (${maiorGasto.descricao})`);