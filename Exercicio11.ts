// Define uma função chamada 'jurosSimples' para calcular o valor final (montante) em um regime de juros simples.
// A função recebe três parâmetros numéricos: 'capital' (valor inicial), 'taxa' (de juros, em decimal) e 'tempo' (períodos).
// Ela está tipada para retornar um valor do tipo 'number'.
function jurosSimples(capital: number, taxa: number, tempo: number): number {
    // Retorna o capital inicial somado ao total de juros.
    // O total de juros é calculado pela fórmula: capital * taxa * tempo.
    return capital + (capital * taxa * tempo);
}

// Declara a variável 'capital' e a inicializa com o valor 2000.
let capital = 2000;
// Declara a variável 'taxa' e a inicializa com o valor 0.10 (equivalente a 10%).
let taxa = 0.10;
// Declara a variável 'tempo' e a inicializa com o valor 36 (representando 36 períodos, ex: meses).
let tempo = 36;

// Chama a função 'jurosSimples', passando as variáveis 'capital', 'taxa' e 'tempo' como argumentos.
// O resultado do cálculo é armazenado na variável 'vfSimples' (Valor Final Simples).
let vfSimples = jurosSimples(capital, taxa, tempo);

// Imprime o resultado final no console.
// A string é formatada para exibir o texto "Juros simples -> VF: R$ ".
// O método '.toFixed(2)' é usado para formatar o valor final com duas casas decimais, representando centavos.
console.log(`Juros simples -> VF: R$ ${vfSimples.toFixed(2)}`);