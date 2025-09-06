// Declara uma variável 'numero', define seu tipo como 'number' e a inicializa com o valor 17.
let numero: number = 17;

// Inicia uma estrutura condicional para verificar se o número é par ou ímpar.
// A expressão 'numero % 2' calcula o resto da divisão do número por 2.
// '=== 0' compara se esse resto é estritamente igual a 0.
if (numero % 2 === 0) {
    // Se a condição for verdadeira (resto é 0), executa este bloco.
    // Imprime no console que o número é PAR.
    console.log(`${numero} é PAR.`);
} else {
    // Se a condição for falsa (resto não é 0), executa este bloco.
    // Imprime no console que o número é ÍMPAR.
    console.log(`${numero} é ÍMPAR.`);
}