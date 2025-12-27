// Crie um objeto com os seus dados pessoais
// Deve possui pelo menos duas propriedades nome e sobrenome

var dadosPessoais = {
    nome: 'julio',
    sobrenome: "santos",
    idade: "28",
    sexo: "Masculino",
    nacioanalidade: "brasileiro",
  

}


// Crie um método no objeto anterior, que mostre o seu nome completo
dadosPessoais.Fullname =   function () {
    return(`${this.nome} ${this.sobrenome}`)    
}




// Modifique o valor da propriedade preco para 3000
var carro = {
  preco: 1000,
  portas: 4,
  marca: 'Audi',
}

console.log(carro.preco)
carro.preco = 3000
console.log(carro.preco)
// Crie um objeto de um cachorro que represente um labrador,
// preto com 10 anos, que late ao ver um homem
var cao = {
    raça :"labrador",
    cor:"preto",
    idade:10,
    verHomem(){
        console.log("latir")
    }
}

// nomeie 3 propriedades ou métodos de strings
var nome = "julio santos"
console.log(nome.length)
console.log(nome.toUpperCase())
console.log(nome.replaceAll("julio", "santos"))

// nomeie 5 propriedades ou métodos de elementos do DOM

// busque na web um objeto (método) capaz de interagir com o clipboard, 
// clipboard é a parte do seu computador que lida com o CTRL + C e CTRL + V