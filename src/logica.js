
function calcularSaldo(lista) {
  let saldo = 0;
  for (let t of lista) {
    if (t.tipo === "entrada") {
      saldo += t.valor;
    } else if (t.tipo === "saida") {
      saldo -= t.valor;
    }
  }
  return saldo;
}

function encontrarMaiorGasto(lista) {
  let maior = null;
  for (let t of lista) {
    if (t.tipo !== "saida") continue;
    if (maior === null || t.valor > maior.valor) {
      maior = t;
    }
  }
  return maior;
}

module.exports = { calcularSaldo, encontrarMaiorGasto };

