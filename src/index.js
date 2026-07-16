import transacoes from './transacoes.js';
import { calcularSaldo, encontrarMaiorGasto } from './logica.js';

const saldoFinal = calcularSaldo(transacoes);
const maiorGasto = encontrarMaiorGasto(transacoes);

console.log(`O saldo final é ${saldoFinal}`);
console.log(`O maior gasto é ${maiorGasto.valor}: (${maiorGasto.descricao})`);