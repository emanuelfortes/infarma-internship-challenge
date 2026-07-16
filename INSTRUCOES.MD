# Instruções do Desafio Infarma Sistemas
## Linguagem escolhida 
JavaScript, executado com Node.js no terminal, e também com uma interface web em HTML, CSS e JavaScript puro.
## Como rodar a lógica (terminal)

Tenha o Node.js instalado na máquina.
Abra o terminal na pasta do projeto.
Rode o comando: node src/index.js
O saldo final e o maior gasto vão aparecer no terminal.

## Resposta do desafio SQL (bônus)
A query busca as transações do tipo "saida", ordenadas do maior valor para o menor:
````sql
SELECT *
FROM transacoes
WHERE tipo = 'saida'
ORDER BY valor DESC;
```​
```

## Como rodar a interface web (bônus)
O front usa ES Modules (import/export), então precisa ser servido por um servidor local, não abrindo o arquivo diretamente.
se tiver a extensão do live serve no VS code ira facilitar na experiencia da interface web
arquivo index.html que esta alocado na pasta web 

## Sobre a solução 
Seprei o projeto em arquivos diferentes pra manter a responsabilidade de cada logica em um arquivo diferente e facilitar o entendimento do codigo 
estou utilizando a mesma logica tanto no terminal quanto na interface web
minha escolha de usar o front foi esclarecer tambem o meu ponto forte no front utiizando html e css como opçoes simples pra necessidade do projeto , nao utilizei libs e frameworck no projeto pra nao ter que instalar dependencias para você poder rodar o projeto de forma simples e direta .

## Esta ai o esqueleto da linguem , como rodar o projeto no terminal e na web , a resposta SQL e a explicação da extrutura 