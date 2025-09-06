// Define uma função 'calcular' que aceita dois números ('a', 'b') e uma string de operação ('op').
// A função está tipada para retornar um valor do tipo 'number'.
function calcular(a: number, b:number, op: string): number {
    // Se o operador for '+', retorna a soma de 'a' e 'b'.
    if (op === "+") return a + b;
    // Se o operador for '-', retorna a subtração de 'b' de 'a'.
    if (op === "-") return a - b;
    // Se o operador for '*', retorna a multiplicação de 'a' e 'b'.
    if (op === "*") return a * b;
    // Se o operador for '/', entra em um bloco específico para essa operação.
    if (op === "/") {
        // Dentro do bloco de divisão, verifica se o divisor 'b' é zero.
        if (b === 0) {
            // Se for zero, imprime uma mensagem de erro.
            console.log("Erro: Divisão por zero");
            // Retorna 'NaN' (Not a Number) para indicar um resultado inválido.
            return NaN;
        }
        // Se 'b' não for zero, retorna o resultado da divisão.
        return a / b;
    }

    // Se o código chegar a este ponto, significa que 'op' não correspondeu a nenhum operador válido.
    // Imprime uma mensagem de erro indicando as operações válidas.
    console.log("Erro: Operação inválida. Use +, -, * ou /.");
    // Retorna 'NaN' para sinalizar a falha.
    return NaN;
}

// Chama a função 'calcular' para a operação de soma e imprime o resultado formatado.
console.log(`30 + 5 = ${calcular(30, 5, "+")}`);
// Chama a função 'calcular' para a operação de subtração e imprime o resultado formatado.
console.log(`12 - 5 = ${calcular(12, 5, "-")}`);
// Chama a função 'calcular' para a operação de multiplicação e imprime o resultado formatado.
console.log(`43 * 5 = ${calcular(43, 5, "*")}`);
// Chama a função 'calcular' para a operação de divisão e imprime o resultado formatado.
console.log(`189 / 5 = ${calcular(189, 5, "/")}`);