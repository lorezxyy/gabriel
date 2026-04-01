algoritmo "Fatorial"

var

   n, i, fatorial: inteiro

inicio

escreva("Digite um número entre 0 e 10: ")
   leia(n)

   fatorial <- 1

   para i de 1 ate n faca
      fatorial <- fatorial * i
   fimpara

   escreval("O fatorial de ", n, " é: ", fatorial)

fimalgoritmo
