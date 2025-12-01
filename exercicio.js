const input = require('readline-sync');

let salario = Number(input.question("Digite o salário: "));
console.log("Você digitou:", salario);

let abono = Number(input.question("Digite o abono: "));
console.log("Você digitou: ", abono);

function novoSalario (salario, abono){
    let novoSalario= salario + abono;
    console.log('novo salario', novoSalario)
}

novoSalario(salario, abono);
