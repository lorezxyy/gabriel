algoritmo "verificar_sinal"

var
   num: real

inicio
     
    escreva("Digite um numero: ")
   leia(num)

   se num > 0 entao
      escreval("O numero e positivo")
   senao
      se num < 0 entao
         escreval("O numero e negativo")
      senao
         escreval("O numero e zero")
      fimse
   fimse
   
fimalgoritmo
