// Declara uma variável 'n1' do tipo 'number' e atribui o valor 6.
let n1: number = 6;
// Declara uma variável 'n2' do tipo 'number' e atribui o valor 5.
let n2: number = 5;
// Declara uma variável 'n3' do tipo 'number' e atribui o valor 6.
let n3: number = 6;

// Declara uma variável 'media' do tipo 'number'.
// Calcula a média aritmética somando as três notas (n1, n2, n3) e dividindo o resultado por 3.
let media: number = (n1 + n2 + n3) / 3;

// Imprime o valor da média no console.
// A expressão 'media.toFixed(2)' formata o número para ter exatamente duas casas decimais.
console.log(`Média: ${media.toFixed(2)}`);

// Inicia uma estrutura condicional para verificar a situação do aluno com base na média.
// A condição 'media >= 6' verifica se a média é maior ou igual a 6.
if (media >= 6) {
    // Se a condição for verdadeira, este bloco é executado.
    console.log("Aprovado");
} else {
    // Se a condição for falsa, este bloco é executado.
    console.log("Reprovado");
}