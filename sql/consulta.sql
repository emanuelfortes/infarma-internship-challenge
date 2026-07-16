-- Esse sql busca as transações do tipo 'saida' e ordena pelo valor em ordem decrescente

SELECT *
FROM transacoes
WHERE tipo = 'saida'
ORDER BY valor DESC;