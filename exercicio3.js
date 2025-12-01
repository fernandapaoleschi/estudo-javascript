const input = require('readline-sync');

let salarioBruto = Number(input.question("Digite seu salario bruto: "));
let adicionalNoturono = Number(input.question("Digite seu adicional noturno: "));
let horasExtras = Number(input.question("Digite suas horas extras: "));
let descontos = Number(input.question("Digite os descontos: "));

function calculadoraSalarioLiquido(salarioBruto, adicionalNoturono, horasExtras, descontos){
    let salarioLiquido = salarioBruto+adicionalNoturono+(horasExtras*5)-descontos;
    console.log("Seu salario liquido:", salarioLiquido);

}
calculadoraSalarioLiquido(salarioBruto, adicionalNoturono, horasExtras, descontos)