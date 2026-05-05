//Arrays em Node.js
//Aula 01 :
//Criando o array frutas
let frutas = ['Maça', 'Banana', 'Laranja'];
console.log(frutas);


//Monstrando o tamaho do meu array criado
console.log('O tamanho do meu array é: ', frutas.length);


//Exibindo o elemento da posição 0
console.log(frutas[3]);

//Inserindo um novo elemento com o push
console.log(frutas.push('uva'));
console.log(frutas);
console.log('O novo tamanho do array é: ', frutas.length);

ffor (let i = 0; i < frutas. lengh; i++) {
  console.log('na posiçao ' + i + ' temos a fruta ' + frutas[i])
}