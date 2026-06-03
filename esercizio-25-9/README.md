# Esercizio 25-9

Chiedi all'utente di inserire il prezzo di un prodotto. Continua a chiedere prezzi e sommarli al totale finché l'utente non inserisce "0" per terminare. Stampa il totale della spesa.

## Ragionamento

- dichiaro "totale" = 0"
- chiedo al utente di inserire un "prezzo" alla volta 
- FINCHE "prezzo !== 0"
    - totale = totale + prezzo
    - prezzo = "inserisci prossimo prezzo"
- ALTRIMENTI 
    - stampo "totale"