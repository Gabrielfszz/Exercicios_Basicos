// Define uma função chamada 'somar'.
// '(a: number, b: number)': Especifica que a função aceita dois parâmetros, 'a' e 'b', ambos do tipo 'number'.
// ': number': Indica que o valor retornado pela função também será do tipo 'number'.
function somar(a: number, b: number): number {
    // Retorna a soma dos parâmetros 'a' e 'b'.
    return a + b;
}

// Declara uma variável chamada 'resultadoSoma'.
// Chama a função 'somar' com os argumentos 41 e 32, e atribui o valor retornado (73) à variável.
let resultadoSoma = somar(41, 32);

// Imprime o resultado no console usando uma string formatada.
console.log(`Soma: ${resultadoSoma}`);