algoritmo "AdivinheNumero"


var

 numero, secreto, tentativas: inteiro

   
inicio

secreto <- 42

   para tentativas de 1 ate 5 faca
      escreva("Tentativa ", tentativas, ": Digite um número: ")
      leia(numero)

      se numero = secreto entao
         escreval("Parabéns! Você acertou em ", tentativas, " tentativa(s).")
         pare
      senao
         se numero < secreto entao
            escreval("Maior")
         senao
            escreval("Menor")
         fimse
      fimse
   fimpara

   se numero <> secreto entao
      escreval("Suas tentativas acabaram. O número era ", secreto)
   fimse
 
fimalgoritmo
