# Esercizio 27-11

L'utente ha 3 tentativi per indovinare la password. Stampa "Benvenuto" se riesce nei tentativi consentiti, altrimenti "Bloccato"

## Ragionamento

- dichiaro numero tentativi = 3
- dichiaro la password = "1234"
- FINCHE la password !== 1234 e il numero tentativi !== 0
    - chiedo al utente di inserire la userpw
    - diminuisco il numero di tentativi
- SE la userpw === password
    - stampo "Benvenuti"
- ALTRIMENTI
    - stampo "Bloccato"