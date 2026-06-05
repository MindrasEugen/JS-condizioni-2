# Esercizio 34


Trova il massimo: Chiedi all'utente di inserire 5 numeri (uno alla volta tramite un ciclo) e, alla fine, stampa qual è il numero più grande inserito.

## ragionamento

- chiedo al utente di inserire il primo numero "num1"
- chiedo al utente di inserire il primo numero "num2"
- chiedo al utente di inserire il primo numero "num3"
- chiedo al utente di inserire il primo numero "num4"
- chiedo al utente di inserire il primo numero "num5"
- SE num1 > num2,num3,num4,num5
    - stampo num1
- ALTRIMENTI
    - SE num2 > num1,num3,num4,num5
    - stampo num2
- ALTRIMENTI
    - SE num3 > num1,num2,num4,num5
    - stampo num3
- ALTRIMENTI
    - SE num4 > num1,num2,num3,num5
    - stampo num4
- ALTRIMENTI
    - stampo num5

//////////////////////////////////////////////

## ragionamento 2

- dichiaro massimo = undefined
- chiedo al utente di inserire un numero alla volta fino a un massimo di 5 numeri
- PER ogni numero inserito
    - SE il numero e > di "massimo"
        - massimo = il numero inserito
- stampo massimo
