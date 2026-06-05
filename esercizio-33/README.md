# Esercizio 33


Fattoriale: Chiedi all'utente un numero N e calcola il suo fattoriale (ovvero il prodotto di tutti i numeri da 1 a N, es: 3! = 1 * 2 * 3 = 6).

## ragionamento

- chiedo al utente di inserire un numero "N"
- dichiaro "fattoriale" = 1
- dichiaro "indice" = 1
- FINCHE  "indice" <= "N"
    - dichiaro "fattoriale" = "fattoriale" * "indice"
    - aumento "indice" di 1 (indice++)
    - stampo "fattoriale"