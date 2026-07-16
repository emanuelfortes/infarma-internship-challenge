
function calcularSaldo(lista) {
  let saldo = 0;
  for (let t of lista){
    if (t.tipo === "entrada"){
      saldo += t.valor;
    } else if (t.tipo === "saida"){
      saldo -= t.valor
    }
  }
  return saldo;
}

