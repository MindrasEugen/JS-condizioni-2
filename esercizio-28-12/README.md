# Esercizio 28-12

Il computer pensa a un numero tra 1 e 100. L'utente indovina. Dopo ogni tentativo sbagliato, il computer dice "Troppo alto" o "Troppo basso" per aiutare l'utente.

## Ragionamneto

- genero un numero "x" tra 1 e 100
- chiedo al utente di inserire un numero "y"
- FINCHE y !== x
    - SE y > x
        - stampo "Troppo alto"
    - ALTRIMENTI 
        - stampo "Troppo basso"
- SE y === x
    - stampo "hai indovinato! Il numero era: y"
