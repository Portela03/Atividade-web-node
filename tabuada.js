const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Digite um numero para ver a tabuada: ", (entrada) => {
  const numero = Number(entrada);

  if (Number.isNaN(numero)) {
    console.log("Entrada invalida. Digite um numero.");
    rl.close();
    return;
  }

  console.log(`\nTabuada do ${numero}:`);
  for (let i = 1; i <= 10; i += 1) {
    console.log(`${numero} x ${i} = ${numero * i}`);
  }

  rl.close();
});
