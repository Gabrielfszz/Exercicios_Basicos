// Define uma função chamada 'celsiusParaFahrenheit'.
// Ela aceita um parâmetro 'celsius' do tipo 'number'.
// A função também está configurada para retornar um valor do tipo 'number'.
function celsiusParaFahrenheit(celsius: number): number {
    // Retorna o resultado da conversão de Celsius para Fahrenheit.
    // A fórmula é: (Celsius * 9/5) + 32, onde 9/5 é igual a 1.8.
    return celsius * 1.8 + 32;
}

// Declara uma variável 'c' e armazena a temperatura em Celsius que será convertida.
let c = 23;
// Chama a função 'celsiusParaFahrenheit' passando a variável 'c' como argumento.
// O valor retornado pela função (a temperatura em Fahrenheit) é armazenado na variável 'f'.
let f = celsiusParaFahrenheit(c);

// Imprime uma string formatada no console com o resultado da conversão.
// O método '.toFixed(1)' é usado para formatar a temperatura em Fahrenheit
// para que seja exibida com apenas uma casa decimal.
console.log(`${c}°C equivalem a ${f.toFixed(1)}°F`);