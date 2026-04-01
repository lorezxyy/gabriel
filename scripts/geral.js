// exercicio "Idade_Voto_CNH"

function exercicio1 () {

const ano_nascimento = Number(prompt("Digite o ano de nascimento:"))
const ano_atual = 2026
const idade = ano_atual - ano_nascimento

alert("Sua idade e: " + idade)

if (idade >= 16) {
    alert("Voce ja pode votar.")
} else {
    alert("Voce ainda nao pode votar.")
}

if (idade >= 18) {
    alert("Voce ja pode tirar a CNH.")
} else {
    alert("Voce ainda nao pode tirar a CNH.")
}

}

const buttonExercicio1= document.getElementById("exercicio1")
buttonExercicio1.addEventListener('click', () => {exercicio1()})

// exercicio "Calculadora_Simples"

function exercicio2 () {

const num1 = Number(prompt("Digite o primeiro numero:"))
const num2 = Number(prompt("Digite o segundo numero:"))
const operacao = prompt("Digite a operacao (+, -, *, /):")

if (operacao == "+") {
    alert("Resultado: " + (num1 + num2))
} else if (operacao == "-") {
    alert("Resultado: " + (num1 - num2))
} else if (operacao == "*") {
    alert("Resultado: " + (num1 * num2))
} else if (operacao == "/") {
    if (num2 != 0) {
        alert("Resultado: " + (num1 / num2))
    } else {
        alert("Erro: divisao por zero nao e permitida.")
    }
} else {
    alert("Operacao invalida.")
}


}
const buttonExercicio2= document.getElementById("exercicio2")
buttonExercicio2.addEventListener('click', () => {exercicio2()})

// exercicio "Calculo_IMC"

function exercicio3 () {

const peso = Number(prompt("Digite seu peso (kg):"))
const altura = Number(prompt("Digite sua altura (m):"))
const imc = peso / (altura * altura)

alert("Seu IMC e: " + imc.toFixed(2))

if (imc < 18.5) {
    alert("Condicao: Abaixo do peso")
} else if (imc >= 18.5 && imc < 25) {
    alert("Condicao: Peso normal")
} else if (imc >= 25 && imc < 30) {
    alert("Condicao: Acima do peso")
} else {
    alert("Condicao: Obeso")
}

}
const buttonExercicio3= document.getElementById("exercicio3")
buttonExercicio3.addEventListener('click', () => {exercicio3()})

// exercicio "Pagamento_Produto"


function exercicio4 () {

const preco = Number(prompt("Digite o preco do produto:"))
const codigo = Number(prompt("Escolha a forma de pagamento:\n1 - A vista (dinheiro/cheque)\n2 - A vista no cartao\n3 - Em 2x\n4 - Em 3x"))

if (codigo == 1) {
    alert("Valor a pagar: " + (preco - (preco * 0.10)).toFixed(2))
} else if (codigo == 2) {
    alert("Valor a pagar: " + (preco - (preco * 0.05)).toFixed(2))
} else if (codigo == 3) {
    alert("Valor a pagar: " + preco.toFixed(2))
    alert("Parcelas: 2x de " + (preco / 2).toFixed(2))
} else if (codigo == 4) {
    const valor_final = preco + (preco * 0.10)
    alert("Valor a pagar: " + valor_final.toFixed(2))
    alert("Parcelas: 3x de " + (valor_final / 3).toFixed(2))
} else {
    alert("Codigo invalido.")
}

}
const buttonExercicio4= document.getElementById("exercicio4")
buttonExercicio4.addEventListener('click', () => {exercicio4()})

// exercicio "Classificacao_Nadador"

function  exercicio5 () {

    const idade = Number(prompt("Digite a idade do nadador:"))

if (idade >= 5 && idade <= 7) {
    alert("Categoria: Infantil A")
} else if (idade >= 8 && idade <= 10) {
    alert("Categoria: Infantil B")
} else if (idade >= 11 && idade <= 13) {
    alert("Categoria: Juvenil A")
} else if (idade >= 14 && idade <= 17) {
    alert("Categoria: Juvenil B")
} else if (idade >= 18) {
    alert("Categoria: Adulto")
} else {
    alert("Idade fora da faixa minima (menos de 5 anos).")
}
}
const buttonExercicio5= document.getElementById("exercicio5")
buttonExercicio5.addEventListener('click', () => {exercicio5()})

// exercicio "Investimento"

function  exercicio6 () {

const opcao = Number(prompt("Tipo (1-Poupanca / 2-Renda Fixa):"))
const valor = Number(prompt("Valor:"))

if (opcao == 1) {
    alert("Valor corrigido: " + (valor + (valor * 0.03)).toFixed(2))
} else if (opcao == 2) {
    alert("Valor corrigido: " + (valor + (valor * 0.04)).toFixed(2))
} else {
    alert("Tipo invalido")
}

    }
const buttonExercicio6= document.getElementById("exercicio6")
buttonExercicio6.addEventListener('click', () => {exercicio6()})

// exercicio "Grupo_de_Risco"


function  exercicio7 () {

 const idade = Number(prompt("Digite a idade:"))
const peso = Number(prompt("Digite o peso:"))

if (idade < 20) {
    if (peso <= 60) {
        alert("Grupo de risco: 9")
    } else if (peso <= 90) {
        alert("Grupo de risco: 8")
    } else {
        alert("Grupo de risco: 7")
    }

} else if (idade <= 50) {
    if (peso <= 60) {
        alert("Grupo de risco: 6")
    } else if (peso <= 90) {
        alert("Grupo de risco: 5")
    } else {
        alert("Grupo de risco: 4")
    }

} else {
    if (peso <= 60) {
        alert("Grupo de risco: 3")
    } else if (peso <= 90) {
        alert("Grupo de risco: 2")
    } else {
        alert("Grupo de risco: 1")
    }
}
    }
const buttonExercicio7= document.getElementById("exercicio7")
buttonExercicio7.addEventListener('click', () => {exercicio7()})

// exercicio "Reajuste_Salarial"

function  exercicio8 () {

const salario = Number(prompt("Digite o salario:"))

if (salario <= 300) {
    alert("Salario reajustado: R$ " + (salario * 1.35).toFixed(2))
} else {
    alert("Salario reajustado: R$ " + (salario * 1.15).toFixed(2))
}
} 
const buttonExercicio8= document.getElementById("exercicio8")
buttonExercicio8.addEventListener('click', () => {exercicio8()})

// exercicio "Operacoes_Validacao"


function  exercicio9 () {

const num1 = Number(prompt("Digite o primeiro numero:"))
const num2 = Number(prompt("Digite o segundo numero:"))
const opcao = Number(prompt("Escolha a operacao:\n1 - Media\n2 - Soma\n3 - Produto"))

if (opcao == 1) {
    alert("Media: " + ((num1 + num2) / 2).toFixed(2))
} else if (opcao == 2) {
    alert("Soma: " + (num1 + num2).toFixed(2))
} else if (opcao == 3) {
    alert("Produto: " + (num1 * num2).toFixed(2))
} else {
    alert("Erro: opcao invalida!")
}
}
 const buttonExercicio9= document.getElementById("exercicio9")
buttonExercicio9.addEventListener('click', () => {exercicio9()})

// exercicio "Aumento_Salarial"

function  exercicio10 () {

    const salario = Number(prompt("Digite o salario atual:"))

if (salario <= 300) {
    alert("Valor do aumento: R$ " + (salario * 0.15).toFixed(2))
    alert("Novo salario: R$ " + (salario + salario * 0.15).toFixed(2))
} else if (salario <= 600) {
    alert("Valor do aumento: R$ " + (salario * 0.10).toFixed(2))
    alert("Novo salario: R$ " + (salario + salario * 0.10).toFixed(2))
} else if (salario <= 900) {
    alert("Valor do aumento: R$ " + (salario * 0.05).toFixed(2))
    alert("Novo salario: R$ " + (salario + salario * 0.05).toFixed(2))
} else {
    alert("Valor do aumento: R$ 0.00")
    alert("Novo salario: R$ " + salario.toFixed(2))
}
}
const buttonExercicio10= document.getElementById("exercicio10")
buttonExercicio10.addEventListener('click', () => {exercicio10()})

 