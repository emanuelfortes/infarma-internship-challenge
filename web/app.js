import transacoes from '../src/transacoes.js';
import { calcularSaldo, encontrarMaiorGasto } from '../src/logica.js';

const saldo = calcularSaldo(transacoes);
const maiorGasto = encontrarMaiorGasto(transacoes);

document.getElementById('saldo').textContent = `R$ ${saldo}`;
document.getElementById('maior-gasto').textContent = `R$ ${maiorGasto.valor}`;
document.getElementById('maior-gasto-descricao').textContent = maiorGasto.descricao;

const lista = document.getElementById('lista-transacoes');

for (let t of transacoes) {
  const entrada = t.tipo === 'entrada';

  const li = document.createElement('li');
  li.className = `transacao ${t.tipo}`;
  li.innerHTML = `
    <span class="seta">
      <i class="fa-solid ${entrada ? 'fa-arrow-down' : 'fa-arrow-up'}"></i>
    </span>
    <div class="info">
      <p class="descricao">${t.descricao}</p>
      <p class="tipo">${entrada ? 'Entrada' : 'Saída'}</p>
    </div>
    <span class="quantia">R$ ${t.valor}</span>
    <span class="etiqueta">${t.tipo}</span>
  `;
  lista.appendChild(li);
}
