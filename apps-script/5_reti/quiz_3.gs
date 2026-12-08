/**
 * Reti - Quiz 3.
 * 25 domande: 8 facili, 8 medie, 9 difficili.
 * 20 scelte singole e 5 risposte multiple. Totale: 25 punti.
 *
 * Incolla questo file in Apps Script ed esegui creaQuizReti3.
 * Il modulo viene creato in bozza: aprilo dal link nel registro e premi
 * Pubblica quando vuoi condividerlo. Non occorrono librerie o altri file.
 * Una nuova esecuzione restituisce il modulo già completato nello stesso progetto.
 *
 * API: https://developers.google.com/apps-script/reference/forms
 */
function creaQuizReti3() {
  const titolo = "Reti - Quiz 3";
  const distribuzione = {"facile": 8, "media": 8, "difficile": 9};
  const chiave = "icdl_reti_quiz_3_v1";
  // Per ottenere una nuova copia, cambia la chiave (per esempio v1 in v2).
  const domande = [
    {
      "id": "M5-094",
      "livello": "difficile",
      "tipo": "singola",
      "domanda": "Dopo un collegamento WPS, una stampante è raggiungibile dai PC della LAN. La linea del provider è interrotta. Quale conclusione è corretta?",
      "opzioni": [
        "WPS ha ripristinato anche la linea del provider, perché la stampante risponde nella LAN.",
        "Il collegamento WPS rende la stampante un provider della rete domestica.",
        "La stampante non può essere collegata: senza Internet il WPS non può avere alcun effetto locale.",
        "WPS ha consentito il collegamento Wi-Fi; questo non dimostra che l’accesso a Internet sia disponibile."
      ],
      "corrette": [
        3
      ],
      "spiegazione": "Collegamento Wi-Fi locale e accesso a Internet sono distinti; WPS riguarda il primo."
    },
    {
      "id": "M5-041",
      "livello": "facile",
      "tipo": "singola",
      "domanda": "Che cos’è una VPN?",
      "opzioni": [
        "Un servizio che fornisce una nuova linea Internet all’abitazione.",
        "Un collegamento radio locale tra dispositivo e access point.",
        "Un collegamento protetto attraverso una rete pubblica.",
        "Una rete privata che contiene le procedure interne di un’organizzazione."
      ],
      "corrette": [
        2
      ],
      "spiegazione": "La VPN crea un collegamento protetto, spesso descritto come un tunnel cifrato."
    },
    {
      "id": "M5-095",
      "livello": "difficile",
      "tipo": "multipla",
      "domanda": "Per un’attività servono un file locale condiviso, una pagina web remota e l’accesso da casa a documenti aziendali riservati. Quali abbinamenti sono coerenti?",
      "opzioni": [
        "Condivisione nella LAN per il file locale.",
        "VPN e autorizzazioni previste per i documenti aziendali.",
        "Browser e URL della risorsa per la pagina web.",
        "WPS come sostituto dell’URL per scegliere la pagina web."
      ],
      "corrette": [
        0,
        1,
        2
      ],
      "spiegazione": "LAN, browser/URL e VPN rispondono a esigenze diverse; WPS riguarda il collegamento Wi-Fi."
    },
    {
      "id": "M5-072",
      "livello": "media",
      "tipo": "singola",
      "domanda": "Si devono inviare spesso video dal computer a un servizio online. Quale valore dell’offerta descrive più direttamente la velocità di questa operazione?",
      "opzioni": [
        "La velocità di upload.",
        "La sola quantità mensile di dati.",
        "Il costo iniziale della linea.",
        "La velocità di download."
      ],
      "corrette": [
        0
      ],
      "spiegazione": "L’invio di file dal dispositivo alla rete è upload."
    },
    {
      "id": "M5-081",
      "livello": "difficile",
      "tipo": "singola",
      "domanda": "Due offerte pubblicizzano download fino a 1 Gbps e fino a 500 Mbps; hanno lo stesso costo. Una persona deve soprattutto inviare video. Quale conclusione è giustificata?",
      "opzioni": [
        "La seconda garantisce l’invio più veloce, perché ha un massimo di download minore.",
        "Le due offerte permettono lo stesso upload perché hanno lo stesso prezzo.",
        "Il primo massimo di download è maggiore, ma per scegliere servono anche dati sull’upload e sulle condizioni.",
        "La prima è sicuramente migliore per inviare video, perché 1 Gbps supera 500 Mbps."
      ],
      "corrette": [
        2
      ],
      "spiegazione": "Il confronto dei massimi di download non basta a valutare un’attività di upload."
    },
    {
      "id": "M5-030",
      "livello": "facile",
      "tipo": "multipla",
      "domanda": "Quali elementi si possono rappresentare o inserire con HTML?",
      "opzioni": [
        "Le impostazioni fisiche della linea FTTH dell’abitazione.",
        "Liste e tabelle.",
        "Titoli e paragrafi.",
        "Immagini e link."
      ],
      "corrette": [
        1,
        2,
        3
      ],
      "spiegazione": "HTML descrive i contenuti della pagina, non configura la linea di accesso a Internet."
    },
    {
      "id": "M5-061",
      "livello": "media",
      "tipo": "singola",
      "domanda": "Una pagina offre link a tre approfondimenti. Perché la lettura può essere non lineare?",
      "opzioni": [
        "Il browser decide il percorso senza permettere di scegliere i link.",
        "È obbligatorio completare ogni documento prima di tornare alla pagina iniziale.",
        "Si può scegliere quale collegamento seguire senza un unico ordine obbligato.",
        "La pagina richiede di aprire gli approfondimenti nell’ordine in cui compaiono."
      ],
      "corrette": [
        2
      ],
      "spiegazione": "I collegamenti permettono al lettore di scegliere percorsi diversi."
    },
    {
      "id": "M5-001",
      "livello": "facile",
      "tipo": "singola",
      "domanda": "Che cosa permette una rete informatica?",
      "opzioni": [
        "Usare soltanto i file conservati sul proprio dispositivo.",
        "Condividere risorse soltanto tra programmi dello stesso computer.",
        "Accedere soltanto a risorse pubblicate sul Web.",
        "Scambiare dati e condividere risorse tra dispositivi."
      ],
      "corrette": [
        3
      ],
      "spiegazione": "Una rete permette scambio di dati e uso di risorse comuni, anche locali."
    },
    {
      "id": "M5-084",
      "livello": "difficile",
      "tipo": "singola",
      "domanda": "La stessa pagina viene aperta con Firefox e con Edge. Il server e l’URL sono gli stessi. Quale descrizione del modello client-server è corretta?",
      "opzioni": [
        "Il server invia la richiesta ai browser, che conservano la pagina per tutti gli utenti.",
        "Cambia il programma client; entrambi i browser richiedono al server la stessa risorsa.",
        "Non può essere la stessa risorsa, perché ogni browser richiede un percorso diverso.",
        "Cambia il server perché il nome del browser è una parte dell’URL."
      ],
      "corrette": [
        1
      ],
      "spiegazione": "Il browser è il client; browser diversi possono richiedere la stessa risorsa allo stesso server."
    },
    {
      "id": "M5-049",
      "livello": "facile",
      "tipo": "singola",
      "domanda": "A che cosa serve WPS?",
      "opzioni": [
        "A collegare due pagine web mediante un link.",
        "A collegarsi al Wi-Fi senza digitare la password.",
        "A scegliere automaticamente l’abbonamento meno costoso.",
        "A rendere accessibile un sito anche senza collegamento al provider."
      ],
      "corrette": [
        1
      ],
      "spiegazione": "WPS permette il collegamento Wi-Fi senza digitare la password."
    },
    {
      "id": "M5-099",
      "livello": "difficile",
      "tipo": "singola",
      "domanda": "La LAN di un laboratorio permette di scambiare file tra PC. Si vuole anche aprire una pagina da un server esterno. Quale piano distingue correttamente le due esigenze?",
      "opzioni": [
        "Mantenere la LAN per la condivisione locale e usare l’accesso del provider e l’URL per la pagina remota.",
        "Sostituire la LAN con un browser, che da solo fornisce anche il collegamento al provider.",
        "Rinunciare alla condivisione locale, perché aprire il Web richiede di uscire dalla LAN.",
        "Usare soltanto WPS: scegliere il server remoto è una funzione del collegamento Wi-Fi."
      ],
      "corrette": [
        0
      ],
      "spiegazione": "La LAN mantiene le risorse locali; l’accesso a Internet e l’URL permettono di richiedere la risorsa esterna."
    },
    {
      "id": "M5-070",
      "livello": "media",
      "tipo": "multipla",
      "domanda": "Quali affermazioni descrivono correttamente intranet e VPN?",
      "opzioni": [
        "Una intranet deve essere pubblica e aperta a tutti.",
        "Una VPN può consentire l’accesso da casa a risorse interne.",
        "Una VPN dà sempre accesso a tutte le risorse aziendali.",
        "Una intranet mette risorse a disposizione di utenti autorizzati."
      ],
      "corrette": [
        1,
        3
      ],
      "spiegazione": "La rete interna è riservata e la VPN non elimina i limiti delle autorizzazioni."
    },
    {
      "id": "M5-080",
      "livello": "difficile",
      "tipo": "multipla",
      "domanda": "Per lavorare da casa si devono inviare file grandi ogni giorno. Si confrontano una linea fissa e un’offerta mobile con dati limitati. Quali verifiche servono per scegliere?",
      "opzioni": [
        "Il costo complessivo, comprese le spese iniziali.",
        "La copertura disponibile e la velocità di upload delle due soluzioni.",
        "La quantità di dati inclusa e le conseguenze del superamento.",
        "La sola velocità di download, perché il lavoro avviene dal computer."
      ],
      "corrette": [
        0,
        1,
        2
      ],
      "spiegazione": "Per inviare file contano upload, dati disponibili, copertura e costo complessivo."
    },
    {
      "id": "M5-058",
      "livello": "media",
      "tipo": "singola",
      "domanda": "Due telefoni con la stessa offerta 5G ottengono velocità diverse in luoghi e orari diversi. Quale spiegazione è corretta?",
      "opzioni": [
        "Il numero di giga incluso misura la velocità radio in ogni luogo.",
        "La scritta 5G significa che distanza e traffico non influiscono.",
        "Copertura, segnale e traffico possono variare.",
        "La stessa offerta impone la stessa velocità effettiva in ogni situazione."
      ],
      "corrette": [
        2
      ],
      "spiegazione": "L’uso della stessa tecnologia e offerta non garantisce prestazioni identiche."
    },
    {
      "id": "M5-025",
      "livello": "facile",
      "tipo": "multipla",
      "domanda": "Quali compiti appartengono al server nel modello client-server?",
      "opzioni": [
        "Ricevere richieste.",
        "Inviare risposte.",
        "Conservare le risorse.",
        "Scegliere al posto dell’utente quale link seguire."
      ],
      "corrette": [
        0,
        1,
        2
      ],
      "spiegazione": "Il server riceve richieste e risponde mettendo a disposizione risorse o servizi."
    },
    {
      "id": "M5-057",
      "livello": "media",
      "tipo": "singola",
      "domanda": "Il Wi-Fi funziona bene vicino al punto di accesso e male in una stanza lontana, separata da più pareti. Quale spiegazione è coerente?",
      "opzioni": [
        "La distanza cambia il protocollo delle pagine da HTTPS a HTTP.",
        "Il provider ha necessariamente cambiato da FTTH ad ADSL tra le due stanze.",
        "La potenza del collegamento dipende soltanto dai giga mensili dell’offerta.",
        "Distanza e ostacoli possono peggiorare il collegamento radio."
      ],
      "corrette": [
        3
      ],
      "spiegazione": "Le prestazioni radio risentono di distanza e ostacoli, distinti dall’offerta Internet."
    },
    {
      "id": "M5-086",
      "livello": "difficile",
      "tipo": "singola",
      "domanda": "Da https://it.wikipedia.org/wiki/Internet si vuole passare alla voce Computer sullo stesso server, mantenendo il protocollo. Quale modifica è sufficiente?",
      "opzioni": [
        "Sostituire https:// con Computer, lasciando invariato il percorso.",
        "Cambiare soltanto il browser, lasciando identico l’URL.",
        "Sostituire /wiki/Internet con /wiki/Computer, lasciando invariato il resto.",
        "Sostituire it.wikipedia.org con Computer, lasciando /wiki/Internet."
      ],
      "corrette": [
        2
      ],
      "spiegazione": "Per richiedere un’altra pagina sullo stesso server si cambia il percorso."
    },
    {
      "id": "M5-063",
      "livello": "media",
      "tipo": "singola",
      "domanda": "Nel codice HTML compare `<p>Benvenuti nel sito.</p>`. Quale risultato descrive?",
      "opzioni": [
        "Un titolo con il ruolo indicato da h1.",
        "Un link verso una pagina chiamata Benvenuti.",
        "Un paragrafo con il testo «Benvenuti nel sito.».",
        "Una lista con due voci distinte."
      ],
      "corrette": [
        2
      ],
      "spiegazione": "Il tag p identifica un paragrafo."
    },
    {
      "id": "M5-051",
      "livello": "media",
      "tipo": "singola",
      "domanda": "La connessione Internet della scuola è interrotta, ma la LAN e la sua stampante funzionano. Quale attività resta possibile?",
      "opzioni": [
        "Stampare un documento già presente sul PC con la stampante della LAN.",
        "Scaricare dal Web un documento non ancora presente sul PC.",
        "Inviare un file dal PC a un servizio online.",
        "Aprire una pagina da un server esterno non raggiungibile."
      ],
      "corrette": [
        0
      ],
      "spiegazione": "La stampa locale non richiede l’accesso a un server esterno."
    },
    {
      "id": "M5-097",
      "livello": "difficile",
      "tipo": "singola",
      "domanda": "Un’offerta costa 20 € al mese più 50 € iniziali; un’altra 24 € al mese senza costi iniziali. Considerando soltanto queste voci per 12 mesi, quale costa meno?",
      "opzioni": [
        "La prima: 240 €, perché il costo iniziale non fa parte del confronto.",
        "La prima: 270 €, contando undici canoni mensili e il costo iniziale.",
        "La seconda: 288 € contro 290 €.",
        "Le due offerte sono equivalenti perché la differenza mensile è compensata esattamente dai costi iniziali."
      ],
      "corrette": [
        2
      ],
      "spiegazione": "Il costo complessivo è 20 × 12 + 50 = 290 € oppure 24 × 12 = 288 €."
    },
    {
      "id": "M5-091",
      "livello": "difficile",
      "tipo": "singola",
      "domanda": "Un dipendente accede da casa tramite VPN. Può consultare le procedure del proprio reparto, ma non una cartella riservata alla direzione. Quale valutazione è corretta?",
      "opzioni": [
        "Se la VPN funziona, qualsiasi dipendente deve poter aprire tutte le cartelle.",
        "Il collegamento protetto funziona e può rispettare autorizzazioni diverse per le risorse.",
        "Per usare la VPN è necessario rendere pubblica su Internet la cartella della direzione.",
        "La cartella non accessibile dimostra che nessuna comunicazione passa nella VPN."
      ],
      "corrette": [
        1
      ],
      "spiegazione": "Una VPN protegge il collegamento, ma non elimina i limiti di accesso alle risorse."
    },
    {
      "id": "M5-009",
      "livello": "facile",
      "tipo": "singola",
      "domanda": "Quale dispositivo collega la rete locale di casa alla rete del provider?",
      "opzioni": [
        "Lo switch della sola rete locale.",
        "La stampante condivisa nella LAN.",
        "Il router.",
        "Il computer usato soltanto per scrivere documenti offline."
      ],
      "corrette": [
        2
      ],
      "spiegazione": "Il router collega la LAN alla rete del provider."
    },
    {
      "id": "M5-003",
      "livello": "facile",
      "tipo": "singola",
      "domanda": "Quale situazione è un esempio di PAN?",
      "opzioni": [
        "Uno smartphone collegato alle cuffie Bluetooth.",
        "Le reti degli uffici di una città.",
        "Tutte le scuole di una regione collegate tra loro.",
        "Le sedi di una banca in diversi continenti."
      ],
      "corrette": [
        0
      ],
      "spiegazione": "Una PAN riguarda i dispositivi vicini a una persona."
    },
    {
      "id": "M5-067",
      "livello": "media",
      "tipo": "singola",
      "domanda": "Un sito ritrova nel carrello articoli scelti in una visita precedente. Quale funzione dei cookie è coerente?",
      "opzioni": [
        "Memorizzare la password del Wi-Fi per ricollegarsi al router.",
        "Associare il carrello alla sessione riconosciuta dal sito.",
        "Cambiare l’indirizzo del server al posto dell’URL.",
        "Conservare nel browser una copia completa di ogni prodotto acquistabile."
      ],
      "corrette": [
        1
      ],
      "spiegazione": "I cookie possono aiutare il sito a riconoscere la sessione e il carrello associato."
    },
    {
      "id": "M5-006",
      "livello": "facile",
      "tipo": "singola",
      "domanda": "Che cosa caratterizza una MAN?",
      "opzioni": [
        "Collega reti distribuite in diversi continenti.",
        "Collega dispositivi all’interno di una sola abitazione.",
        "Collega i dispositivi vicini a una persona.",
        "Collega reti locali nell’area di una città."
      ],
      "corrette": [
        3
      ],
      "spiegazione": "Una MAN ha estensione metropolitana."
    }
  ];

  // Il controllo avviene prima di creare file nel tuo account.
  if (domande.length !== 25) {
    throw new Error("Il quiz deve contenere esattamente 25 domande.");
  }
  const conteggi = { facile: 0, media: 0, difficile: 0 };
  const identificatori = new Set();
  let multiple = 0;
  domande.forEach(function (domanda) {
    if (identificatori.has(domanda.id)) {
      throw new Error("Domanda duplicata: " + domanda.id);
    }
    identificatori.add(domanda.id);
    if (!Object.prototype.hasOwnProperty.call(conteggi, domanda.livello)) {
      throw new Error("Difficoltà non valida: " + domanda.id);
    }
    conteggi[domanda.livello]++;
    const risposte = domanda.corrette;
    if (!domanda.domanda || !domanda.spiegazione ||
        domanda.opzioni.length !== 4 ||
        new Set(domanda.opzioni).size !== 4 ||
        domanda.opzioni.some(function (testo) { return !testo.trim(); }) ||
        risposte.length < 1 || risposte.length > 3 ||
        new Set(risposte).size !== risposte.length ||
        risposte.some(function (i) { return !Number.isInteger(i) || i < 0 || i > 3; }) ||
        (domanda.tipo !== "singola" && domanda.tipo !== "multipla") ||
        (domanda.tipo === "singola" && risposte.length !== 1) ||
        (domanda.tipo === "multipla" && risposte.length < 2)) {
      throw new Error("Opzioni o soluzione non valide: " + domanda.id);
    }
    if (domanda.tipo === "multipla") multiple++;
  });
  Object.keys(distribuzione).forEach(function (livello) {
    if (conteggi[livello] !== distribuzione[livello]) {
      throw new Error("Distribuzione delle difficoltà non valida.");
    }
  });
  if (multiple !== 5) throw new Error("Sono previste 5 risposte multiple.");

  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const proprieta = PropertiesService.getScriptProperties();
    const esistente = proprieta.getProperty(chiave);
    if (esistente) {
      const modulo = FormApp.openById(esistente);
      return mostraLink(modulo, "Modulo già creato");
    }

    const modulo = FormApp.create(titolo, false);
    // Il link rimane nel registro anche in caso di interruzione della creazione.
    console.log("Bozza in costruzione: " + modulo.getEditUrl());
    modulo.setIsQuiz(true)
      .setDescription(
        "Rispondi alle 25 domande. Ogni domanda vale 1 punto, per un totale di 25. " +
        "Nelle domande a scelta singola scegli una sola risposta; " +
        "nelle domande a risposta multipla seleziona tutte le risposte corrette."
      )
      .setConfirmationMessage("Risposte inviate. Grazie per il lavoro!")
      .setShuffleQuestions(true)
      .setCollectEmail(false)
      .setLimitOneResponsePerUser(false)
      .setPublishingSummary(false)
      .setShowLinkToRespondAgain(false);

    domande.forEach(function (domanda) {
      const elemento = domanda.tipo === "multipla"
        ? modulo.addCheckboxItem()
        : modulo.addMultipleChoiceItem();
      elemento.setTitle(domanda.domanda.replace(/`/g, ""))
        .setHelpText(domanda.tipo === "multipla"
          ? "Seleziona tutte le risposte corrette."
          : "Scegli una sola risposta.")
        .setRequired(true)
        .setPoints(1);
      elemento.setChoices(domanda.opzioni.map(function (testo, indice) {
        return elemento.createChoice(testo, domanda.corrette.indexOf(indice) !== -1);
      }));
      const feedback = FormApp.createFeedback()
        .setText(domanda.spiegazione)
        .build();
      elemento.setFeedbackForCorrect(feedback);
      elemento.setFeedbackForIncorrect(feedback);
    });

    // L'ID si salva dopo il completamento: una nuova esecuzione non duplica il quiz.
    proprieta.setProperty(chiave, modulo.getId());
    return mostraLink(modulo, "Modulo creato in bozza");
  } finally {
    lock.releaseLock();
  }

  function mostraLink(modulo, messaggio) {
    const risultato = {
      id: modulo.getId(),
      modifica: modulo.getEditUrl(),
      compilazione: modulo.getPublishedUrl()
    };
    console.log(messaggio + ": " + titolo);
    console.log("Modifica: " + risultato.modifica);
    console.log("Compilazione (utilizzabile dopo Pubblica): " + risultato.compilazione);
    return risultato;
  }
}
