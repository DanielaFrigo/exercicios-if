// estruturas de decisão
// dentro do if são operadores
//  === estritamente igual valor e tipo
//  == compara somente valor
// > Maior que
// < Menor que
// >= Maior ou igual
// <= Menor ou igual
// operedor "e" && as duas precisam ser satisfeitas
// operador "ou" || somente uma precisa ser satisfeita

// let a = 10 // number
// let b = "10" // string/texto

// if (a === b) {
//     console.log ("é igual");

// {else if (a >= b) //outras comparações
//     console.log   

// } else {
//     console.log ("é diferente");
// }

//Escreva	 um	 programa	 para	 ler	 o	 ano	 de	 nascimento	 de	 uma	 pessoa	 e
// escrever	 uma	 mensagem	 que	 diga	 se	 ela	 poderá	 ou	 não	 votar	 este	 ano	
// (não	é	necessário	considerar	o	mês	em	que	ela	nasceu).

// let anoNascimento = 1973
// let idade = 2026 - anoNascimento

// if (idade >= 16){ 
//     console.log("pode votar")
// }else{
//     console.log ( "não pode votar")
// }

// Escreva	 um	 programa	 que	 verifique	 a	 validade	 de	 uma	 senha	 fornecida	
// pelo	 usuário.	 A	 senha	 válida	 é	 o	 número	 1234.	Devem	 ser	impressas	 as	
// seguintes	mensagens:	
// ACESSO	PERMITIDO	caso	a	senha	seja	válida.	
// ACESSO	NEGADO	caso	a	senha	seja	inválida.

// let senha = 1235
//     if( senha === 1234){
//     console.log ( "ACESSO PERMITIDO")
// }else {
//     console.log ( "ACESSO NEGADO")
// }

// As	maçãs	 custam	 R$	 0,30	 cada	 se	 forem	 compradas	menos	 do	 que	 uma	
// dúzia,	 e	 R$	 0,25	 se	 forem	 compradas	 pelo	 menos	 doze.	 Escreva	 um	
// programa	 que	 leia	 o	 número	 de	 maçãs	 compradas,	 calcule	 e	 escreva	 o	
// valor	total	da	compra.

// let quantidadeMacas = 10

// if( quantidadeMacas <= 12 ){
//     console.log(` A quantidade de maças foi de ${quantidadeMacas} e o valor total é de R$ ${quantidadeMacas * 0,25}`);


// } else {
//     console.log(` A quantidade de maças foi de ${quantidadeMacas} e o valor total é de R$ ${quantidademacas * 0,30}`);
// }

// Tendo	 como	 entrada	 a	 altura	 e	 o	 sexo	 (codificado	 da	 seguinte	 forma:	
// 1:feminino	 	 2:masculino)	 de	 uma	 pessoa,	 construa	 um	 programa	 que	
// calcule	e	imprima	seu	peso	ideal,	utilizando	as	seguintes	
// Fórmulas:	
// - para	homens:	(72.7	*	Altura)	– 58	
// - para	mulheres:	(62.1	*	Altura)	– 44.7

// Faça um script que pede duas notas de um aluno. Em seguida ele deve calcular a média do aluno e dar o seguinte resultado:

//     A mensagem "Aprovado", se a média alcançada for maior ou igual a sete;
//     A mensagem "Reprovado", se a média for menor do que sete;
//     A mensagem "Aprovado com Distinção", se a média for igual a dez.

// let nota1 = 10
// let nota2 = 10
// let media = (nota1 + nota2)/2
// if (media === 10){
//     console.log ( " Aprovado com Distinção");

// }else if (media >= 7){
//     console.log ( "Aprovado");

// }else {
//     console.log ("Reprovado")
// }

// let genero = "M"
// let altura = 1.7

// if (genero === "M") {
//     let pesoIdeal = (62.1 * altura) - 44.7
//     console.log(`peso ideal : ${pesoIdeal.toFixed(2)}`);

// } else  {
//     let pesoIdeal = (72.7 * altura)	- 58
//     console.log(`peso ideal : ${pesoIdeal.toFixed(2)}`);
// }

// Faça um script que pergunte em que turno você estuda. Peça para digitar M-matutino ou V-Vespertino ou N- Noturno. Imprima a mensagem "Bom Dia!", "Boa Tarde!" ou "Boa Noite!" ou "Valor Inválido!",

let turno = "Matutino"
if (turno === `Matutino`) {
    console.log("bom dia!");
} else if (turno === `Vespertino`) {
    console.log("Boa tarde!");
} else if (turno === `Noturno`) {
    console.log("Boa Noite");
}

