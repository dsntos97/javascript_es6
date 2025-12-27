function areaQuadrado(lado) {
    return lado * lado
    
}
function imc(peso, altura) {
    imc_calc = peso / (altura * altura) 
    if (imc_calc <= 18.5 ){
        return ('abaixo do peso')
    }else if (imc_calc >= 18.5 && imc_calc < 24.9) {
        return ('peso normal')
    }else if (imc_calc >= 25 && imc_calc < 29.9) {
        return ('acima do peso')
    }else if (imc_calc >= 30 && imc_calc < 34.9) {
        return ('obesidade grau 1')
    }else if (imc_calc >= 35 && imc_calc < 39.9) {
        return ('obesidade grau 2')
    }else {
        return ('obesidade grau 3')
    }
}

//crie uma função para verficar se o valor é thruthy
function isTruthy(valor) {
    return !!valor
}           

//crie uma função matematica que retorne o perimetro de um quadrado 
function perimetro(lado) {
    return (lado * 4)
    
}

// Crie uma função que retorne o seu nome completo
// ela deve possuir os parâmetros: nome e sobrenome

function fullName (nome, sobrenome){
    return (`${nome} ${sobrenome}`)
}

// Crie uma função que verifica se um número é par

function isPar(number){
    if (typeof(number) === 'number'){
        if ((number % 2) === 2){
            return "par"
        }else{
            return "impar"
        }
    }else{
        return("insira um numero valido")
    }
}

// Crie uma função que retorne o tipo de
// dado do argumento passado nela (typeof)
function typeof_func(value) {
    return typeof(value)
    
}


// addEventListener é uma função nativa do JavaScript
// o primeiro parâmetro é o evento que ocorre e o segundo o Callback
// utilize essa função para mostrar no console o seu nome completo
// quando o evento 'click' ocorrer.
addEventListener('click', function(){
    console.log('clicou')
})

// Corrija o erro abaixo
function precisoVisitar(paisesVisitados) {
    var totalPaises = 193;
    return `Ainda faltam ${totalPaises - paisesVisitados} países para visitar`;
}
function jaVisitei(paisesVisitados) {
    var totalPaises = 193;
    return `Já visitei ${paisesVisitados} do total de ${totalPaises} países`;
}
precisoVisitar(20);
jaVisitei(20);