// 1:dobrar function
/*
function dobrar(n) {
    return n * 2;
}
*/
//! 2:dobrar arrow function
const dobrar = (n) => n * 2;

//2. Criar uma saudação function
/*
function saudar(nome) {
    return "Olá, " + nome + "!";
}
*/
//! Saudação arrow function
const saudar = (nome) => "Olá, " + nome + "!";

//3. Somar dois valores function
/*
function somar(a, b) {
    return a + b;
}
*/
//! Somar dois valores arrow function
const somar = (a, b) => a + b;

//4. Verificar se é par function
/*
function ehPar(n) {
    return n % 2 === 0;
}
*/

//! Verificar se é par arrow function
const ehPar = (n) => n % 2 === 0;

//5. Converter Celsius para Fahrenheit function
/*
function converter(celsius) {
    return (celsius * 9 / 5) + 32;
}
*/

//! Converter Celsius para Fahrenheit arrow function
const converter = (celsius) => (celsius * 9 / 5) + 32;



//🚀 Parte 2: Crie a sua Arrow Function (Fácil)
//Escreva do zero uma arrow function simplificada (uma única linha) para cada situação abaixo:

//!. Calcular a área de um retângulo arrow function
const areaRetangulo = (largura, altura) => largura * altura;

//!. Multiplicar por 10 arrow function
//6Crie uma função chamada multiDez que recebe um número e retorna o valor dele multiplicado por 10.
const multiDez = (n) => n * 10;

//7. Calcular Idade em Dias
//!Crie uma função chamada idadeEmDias que recebe a idade em anos e retorna a idade convertida em dias (considere o ano com 365 dias).

const idadeEmDias = (anos) => anos * 365;

//8. Converter para Maiúsculo
//!Crie uma função chamada gritar que recebe uma string e a retorna toda em letras maiúsculas.

const gritar = (str) => str.toUpperCase();

//9. Desconto de 5%
//!Crie uma função chamada aplicarDesconto que recebe um valor de produto e retorna o valor correspondente a 5% desse produto (Ex: se receber 100, retorna 5).

const aplicarDesconto = (valor) => valor * 0.05;

//10. Subtração Simples
//!Crie uma função chamada subtrair que recebe dois números e retorna o resultado da subtração do primeiro pelo segundo.

const subtrair = (a, b) => a - b;