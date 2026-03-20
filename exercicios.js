
const frase = "Node.js executa JavaScript fora do navegador";
console.log("1) Manipulacao de Strings");
console.log("Comprimento:", frase.length);
console.log("Maiusculas:", frase.toUpperCase());
console.log("-");

const valorNulo = null;
let valorIndefinido;
console.log("2) Null e Undefined");
console.log("Null:", valorNulo);
console.log("Undefined:", valorIndefinido);
console.log("-");


const numero = 10;
const texto = "alunos";
const ativo = true;
const fraseTemplate = `3) Temos ${numero} ${texto} cadastrados. Sistema ativo: ${ativo}.`;
console.log(fraseTemplate);
console.log("-");

const idade = 25;
const textoNumero = "42";

const idadeComoString = String(idade);
const textoComoNumero = Number(textoNumero);

console.log("4) Conversao de Tipos");
console.log("idadeComoString:", idadeComoString, "| tipo:", typeof idadeComoString);
console.log("textoComoNumero:", textoComoNumero, "| tipo:", typeof textoComoNumero);
console.log("-");


const linguagem = "JavaScript no Node";
const minusculo = linguagem.toLowerCase();
const parte = linguagem.slice(0, 10);

console.log("5) Metodos de String");
console.log("Original:", linguagem);
console.log("Minusculo:", minusculo);
console.log("Slice (0, 10):", parte);
console.log("-");

console.log("Para o exercicio 6 (tabuada com input), rode: npm run tabuada");
