// Declara uma variável 'base' do tipo 'number' e a inicializa com o valor 9.
// Esta variável representa o número para o qual a tabuada será gerada.
let base: number = 9;

// Inicia um laço de repetição 'for' que executará um bloco de código 10 vezes.
// 'let i = 1': Cria uma variável de controle 'i' e a inicializa com 1.
// 'i <= 10': A condição para o laço continuar; ele será executado enquanto 'i' for menor ou igual a 10.
// 'i++': Ao final de cada iteração, incrementa o valor de 'i' em 1.
for (let i = 1; i <= 10; i++) {
    // Dentro do laço, esta linha é executada a cada repetição.
    // Ela imprime uma string formatada que mostra a linha da tabuada.
    // Por exemplo, na primeira iteração (i=1), imprimirá "9 x 1 = 9".
    // Na segunda (i=2), imprimirá "9 x 2 = 18", e assim por diante.
    console.log (`${base} x ${i} = ${base * i}`);
}