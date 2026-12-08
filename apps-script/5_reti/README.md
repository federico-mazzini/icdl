# Quiz: Reti

Quattro script autonomi con le domande del [pool Reti](../../domande/5_reti.md), rivisto sulla selezione corrente del capitolo. Ogni file si può usare da solo, senza librerie o file di dati.

| Script | Funzione da eseguire | Facili | Medie | Difficili |
| --- | --- | ---: | ---: | ---: |
| [Quiz 1](quiz_1.gs) | `creaQuizReti1` | 9 | 8 | 8 |
| [Quiz 2](quiz_2.gs) | `creaQuizReti2` | 8 | 9 | 8 |
| [Quiz 3](quiz_3.gs) | `creaQuizReti3` | 8 | 8 | 9 |
| [Quiz 4](quiz_4.gs) | `creaQuizReti4` | 9 | 8 | 8 |

Ogni quiz ha 25 domande: 20 singole e 5 multiple, tutte obbligatorie e da un punto. Non sono aggiunte domande per nome o classe e non vengono raccolte email. Le domande sono mescolate; soluzioni e spiegazioni sono già impostate come chiavi e feedback. ID e livelli restano nei dati dello script e non compaiono nel modulo.

## Come usarli

1. Apri [Google Apps Script](https://script.google.com/) e crea un progetto.
2. Incolla uno script e seleziona la funzione indicata nella tabella. I quattro file possono anche convivere nello stesso progetto, insieme ai quiz Computer e dispositivi.
3. Premi **Esegui** e completa l’autorizzazione di Google.
4. Apri il link **Modifica** nel registro. Il modulo è una bozza: controlla le impostazioni dei voti e premi **Pubblica** quando vuoi distribuirlo. Il link di compilazione è registrato insieme a quello di modifica.

Gli script creano moduli soltanto quando vengono eseguiti nell’account Google.

## Scelta delle domande e nuove esecuzioni

Sono utilizzate 84 domande diverse: 34 facili, tutte le 25 medie e tutte le 25 difficili. Sedici domande medie o difficili ricompaiono una volta in un altro quiz; nessun quiz contiene ID duplicati. Testi, opzioni, chiavi e spiegazioni corrispondono al pool. I backtick che nel Markdown rendono leggibili i tag HTML sono rimossi dal titolo della domanda nel modulo; il codice HTML resta testo visibile.

Ogni quiz usa una chiave distinta nelle proprietà del progetto. Dopo una creazione completata, una nuova esecuzione restituisce il modulo esistente senza sovrascrivere modifiche manuali. Per creare intenzionalmente una nuova copia, cambiare `v1` in `v2` nel valore di `chiave`, oppure usare un altro progetto.

In caso di interruzione, il registro contiene il link della bozza incompleta, ma l’ID non viene salvato come completato: una nuova esecuzione può creare un’altra bozza. Se il modulo completato è stato eliminato o non è accessibile, lo script segnala l’errore senza crearne automaticamente un altro.

## Verifica locale

Dalla radice del repository:

```sh
node --test tests/apps_script_reti.test.cjs
```

I test verificano corrispondenza al pool, distribuzioni, chiavi, obbligatorietà, punteggi, feedback, convivenza dei file, nuove esecuzioni e interruzioni con una simulazione dei servizi Google. Non equivalgono a un’esecuzione reale in Google Forms.

Riferimenti: [FormApp](https://developers.google.com/apps-script/reference/forms/form-app), [Form](https://developers.google.com/apps-script/reference/forms/form).
