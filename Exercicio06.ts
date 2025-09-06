// Declara uma variável 'materia' do tipo 'string' e a inicializa com o valor "Matemática".
let materia: string = "Matemática";
// Declara uma variável 'nota' do tipo 'number' e a inicializa com o valor 10.
let nota: number = 10;
// Declara uma variável 'faltas' do tipo 'number' e a inicializa com o valor 6.
let faltas: number = 6;

// Inicia uma estrutura condicional que verifica DUAS condições simultaneamente usando o operador '&&' (E lógico).
// 1. 'nota >= 7': a nota deve ser maior ou igual a 7.
// 2. 'faltas <= 10': o número de faltas deve ser menor ou igual a 10.
// A condição geral só será verdadeira se AMBAS as condições forem verdadeiras.
if (nota >= 7 && faltas <= 10) {
    // Se a condição for verdadeira, este bloco é executado.
    // Imprime uma mensagem de aprovação, incluindo os valores das variáveis no texto.
    console.log(`Aprovado em ${materia} (nota: ${nota}, faltas: ${faltas})`);
} else {
    // Se uma ou ambas as condições forem falsas, este bloco é executado.
    // Imprime uma mensagem de reprovação, incluindo os valores das variáveis no texto.
    console.log(`Reprovado em ${materia} (nota: ${nota}, faltas: ${faltas})`);
}