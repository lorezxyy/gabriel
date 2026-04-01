algoritmo "anobissexto"

var
  ano: inteiro

inicio

escreva("Digite um ano: ")
   leia(ano)

   se (ano mod 4 = 0) e (ano mod 100 <> 0) ou (ano mod 400 = 0) entao
      escreval("ano bissexto")
   senao
      escreval("não é ano bissexto")
   fimse

fimalgoritmo
