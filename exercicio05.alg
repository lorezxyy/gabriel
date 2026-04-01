algoritmo "reajuste_salarial"

var
  salario, novo_salario: real

inicio

      escreva("Digite o salario atual: ")
   leia(salario)

   se salario <= 1500 entao
      novo_salario <- salario * 1.15
   senao
      novo_salario <- salario * 1.10
   fimse

   escreval("O novo salario e: R$ ", novo_salario)

fimalgoritmo
