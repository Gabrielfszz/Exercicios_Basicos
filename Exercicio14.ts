// Define uma função chamada 'conceito' que recebe um parâmetro 'nota' do tipo 'number' e retorna uma 'string'.
function conceito(nota: number): string {
    // Se a nota for maior ou igual a 90, a função retorna a string "A" e sua execução termina.
    if (nota >= 90) return "A";
    // Se a condição anterior for falsa, verifica se a nota é maior ou igual a 80. Se for, retorna "B".
    else if (nota >= 80) return "B";
    // Se a condição anterior for falsa, verifica se a nota é maior ou igual a 70. Se for, retorna "C".
    else if (nota >= 70) return "C";
    // Se a condição anterior for falsa, verifica se a nota é maior ou igual a 60. Se for, retorna "D".
    else if (nota >= 60) return "D";
    // Se nenhuma das condições acima for verdadeira (ou seja, a nota é menor que 60), retorna "F".
    else return "F";
}

// Chama a função 'conceito' com a nota 95 e imprime o resultado formatado.
console.log(`Nota 95 -> Conceito: ${conceito(95)}`);
// Chama a função 'conceito' com a nota 82 e imprime o resultado formatado.
console.log(`Nota 82 -> Conceito: ${conceito(82)}`);
// Chama a função 'conceito' com a nota 73 e imprime o resultado formatado.
console.log(`Nota 73 -> Conceito: ${conceito(73)}`);
// Chama a função 'conceito' com a nota 61 e imprime o resultado formatado.
console.log(`Nota 61 -> Conceito: ${conceito(61)}`);
// Chama a função 'conceito' com a nota 42 e imprime o resultado formatado.
console.log(`Nota 42 -> Conceito: ${conceito(42)}`);