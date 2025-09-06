// Define uma função chamada 'jurosCompostos' para calcular o valor final (montante) em um regime de juros compostos.
// A função recebe três parâmetros numéricos: 'capital' (valor inicial), 'taxa' (de juros por período, em decimal) e 'tempo' (número de períodos).
// A função retornará um valor do tipo 'number'.
function jurosCompostos(capital: number, taxa: number, tempo: number): number {
    // Retorna o resultado da fórmula de juros compostos: M = C * (1 + i)^t.
    // 'Math.pow(base, expoente)' é usado para calcular a potência (1 + taxa) elevado ao 'tempo'.
    return capital * Math.pow(1 + taxa, tempo);
}

// Declara a variável 'capitalC' para os juros compostos e a inicializa com 500.
let capitalC = 500;
// Declara a variável 'taxaC' e a inicializa com 0.10 (ou 10%).
let taxaC = 0.10;
// Declara a variável 'tempoC' e a inicializa com 12 (12 períodos).
let tempoC = 12;

// Chama a função 'jurosCompostos' com os valores definidos acima.
// O valor final calculado é armazenado na variável 'vfCompostos'.
let vfCompostos = jurosCompostos(capitalC, taxaC, tempoC);

// Imprime o resultado formatado no console.
// A string exibe o texto "Juros compostos -> VF: R$ ".
// O método '.toFixed(2)' formata o número resultante para ter sempre duas casas decimais, ideal para valores monetários.
console.log (`Juros compostos -> VF: R$ ${vfCompostos.toFixed(2)}`);