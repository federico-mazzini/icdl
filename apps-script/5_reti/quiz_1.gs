/**
 * Reti - Quiz 1.
 * 25 domande: 9 facili, 8 medie, 8 difficili.
 * 20 scelte singole e 5 risposte multiple. Totale: 25 punti.
 *
 * Incolla questo file in Apps Script ed esegui creaQuizReti1.
 * Il modulo viene creato in bozza: aprilo dal link nel registro e premi
 * Pubblica quando vuoi condividerlo. Non occorrono librerie o altri file.
 * Una nuova esecuzione restituisce il modulo già completato nello stesso progetto.
 *
 * API: https://developers.google.com/apps-script/reference/forms
 */
function creaQuizReti1() {
  const titolo = "Reti - Quiz 1";
  const distribuzione = {"facile": 9, "media": 8, "difficile": 8};
  const chiave = "icdl_reti_quiz_1_v1";
  // Per ottenere una nuova copia, cambia la chiave (per esempio v1 in v2).
  const domande = [
    {
      "id": "M5-078",
      "livello": "difficile",
      "tipo": "singola",
      "domanda": "Una casa ha FTTH, ma un portatile naviga male nella stanza più lontana dal router e bene vicino ad esso. Quale valutazione evita di confondere i due collegamenti?",
      "opzioni": [
        "Il Wi-Fi nella stanza lontana usa il rame finale della FTTC anche se la linea è FTTH.",
        "La fibra arriva alla casa, ma il tratto Wi-Fi può risentire di distanza e pareti.",
        "La presenza di FTTH esclude problemi sul tratto Wi-Fi, quindi la stanza è irrilevante.",
        "Lo spostamento del portatile trasforma la linea esterna da FTTH a FTTC."
      ],
      "corrette": [
        1
      ],
      "spiegazione": "La tecnologia di accesso non elimina i limiti del collegamento radio all’interno della casa."
    },
    {
      "id": "M5-007",
      "livello": "facile",
      "tipo": "singola",
      "domanda": "Quale situazione corrisponde a una WAN?",
      "opzioni": [
        "Collegare un mouse al portatile.",
        "Condividere una stampante nella stessa aula.",
        "Collegare reti in paesi lontani.",
        "Collegare un telefono alle cuffie."
      ],
      "corrette": [
        2
      ],
      "spiegazione": "Una WAN collega reti su grandi distanze."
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
      "id": "M5-068",
      "livello": "media",
      "tipo": "singola",
      "domanda": "Un sito mantiene l’accesso dell’utente. Quale informazione viene normalmente usata a questo scopo nei cookie?",
      "opzioni": [
        "Un identificatore di sessione.",
        "La password della rete Wi-Fi usata dal dispositivo.",
        "Il codice dell’abbonamento Internet del visitatore.",
        "La password obbligatoriamente conservata in chiaro."
      ],
      "corrette": [
        0
      ],
      "spiegazione": "Per mantenere l’accesso si usa normalmente un identificatore di sessione."
    },
    {
      "id": "M5-090",
      "livello": "difficile",
      "tipo": "multipla",
      "domanda": "Un sito ricorda la lingua scelta e mantiene l’accesso. Un alunno conclude che nei cookie sia obbligatoriamente presente la password in chiaro. Quali osservazioni correggono il ragionamento?",
      "opzioni": [
        "Mantenere l’accesso significa necessariamente conservare la password in chiaro.",
        "L’accesso può essere mantenuto usando un identificatore di sessione.",
        "La lingua può essere ricordata come preferenza del sito.",
        "Ricordare la lingua dimostra che il sito conosce la password Wi-Fi."
      ],
      "corrette": [
        1,
        2
      ],
      "spiegazione": "Preferenze e identificatori di sessione spiegano i due comportamenti senza imporre la password in chiaro."
    },
    {
      "id": "M5-082",
      "livello": "difficile",
      "tipo": "singola",
      "domanda": "Una linea offre 80 Mbps in download. Si vuole ricevere 20 MB in un secondo, trascurando ogni altro fattore. Basta confrontare 80 e 20?",
      "opzioni": [
        "Sì: bit e byte indicano la stessa quantità quando si parla di download.",
        "No: 80 Mbps corrispondono a 640 MB al secondo, meno di 20 MB.",
        "Sì: 80 è maggiore di 20, quindi il confronto dimostra che basta.",
        "No: 20 MB corrispondono a 160 megabit, più degli 80 megabit trasferibili in un secondo."
      ],
      "corrette": [
        3
      ],
      "spiegazione": "Occorre convertire: 20 × 8 = 160 megabit, mentre 80 Mbps trasferiscono 80 megabit in un secondo."
    },
    {
      "id": "M5-059",
      "livello": "media",
      "tipo": "singola",
      "domanda": "Si apre dal portatile una pagina conservata su un server remoto. Quale sequenza descrive il modello client-server?",
      "opzioni": [
        "Il provider sceglie quale pagina mostrare senza una richiesta del browser.",
        "Il server invia una richiesta e il browser conserva tutte le risorse del sito.",
        "Il browser richiede la pagina e deve produrre da solo anche il contenuto remoto.",
        "Il browser richiede la risorsa e il server invia la risposta."
      ],
      "corrette": [
        3
      ],
      "spiegazione": "Il browser svolge il ruolo di client e riceve la risposta del server."
    },
    {
      "id": "M5-032",
      "livello": "facile",
      "tipo": "singola",
      "domanda": "Quale programma interpreta HTML per mostrare una pagina web?",
      "opzioni": [
        "Un gestore di file usato per ordinare cartelle.",
        "Un editor usato soltanto per scrivere codice come testo.",
        "Un programma usato soltanto per comprimere file.",
        "Il browser."
      ],
      "corrette": [
        3
      ],
      "spiegazione": "Il browser interpreta il codice ricevuto per mostrare la pagina."
    },
    {
      "id": "M5-085",
      "livello": "difficile",
      "tipo": "multipla",
      "domanda": "Si confrontano https://it.wikipedia.org/wiki/Internet e https://it.wikipedia.org/wiki/Computer. Quali conclusioni sono giustificate?",
      "opzioni": [
        "I due URL richiedono pagine diverse.",
        "I due URL usano lo stesso protocollo.",
        "Per passare dalla prima pagina alla seconda è necessario cambiare rete Wi-Fi.",
        "I due URL indicano lo stesso server."
      ],
      "corrette": [
        0,
        1,
        3
      ],
      "spiegazione": "Protocollo e server sono uguali; il percorso distingue le due risorse."
    },
    {
      "id": "M5-064",
      "livello": "media",
      "tipo": "singola",
      "domanda": "Si apre https://it.wikipedia.org/wiki/Internet. Quale parte andrebbe cambiata per richiedere una risorsa a un altro server, mantenendo HTTPS?",
      "opzioni": [
        "Il nome del programma con cui si apre l’indirizzo.",
        "https://.",
        "it.wikipedia.org.",
        "Soltanto /wiki/Internet."
      ],
      "corrette": [
        2
      ],
      "spiegazione": "La parte centrale dell’URL indica il server; il percorso indica la risorsa al suo interno."
    },
    {
      "id": "M5-054",
      "livello": "media",
      "tipo": "singola",
      "domanda": "Durante un viaggio lo smartphone passa dal Wi-Fi di casa al 5G. Quale elemento cambia nel primo tratto della comunicazione?",
      "opzioni": [
        "Il telefono comunica ancora con il punto di accesso di casa, ma più velocemente.",
        "Il telefono comunica con un’antenna cellulare anziché con il punto di accesso domestico.",
        "Il telefono deve usare un doppino al posto delle onde radio.",
        "Il telefono comunica direttamente con il server web senza reti intermedie."
      ],
      "corrette": [
        1
      ],
      "spiegazione": "Wi-Fi e rete cellulare usano infrastrutture radio diverse."
    },
    {
      "id": "M5-098",
      "livello": "difficile",
      "tipo": "singola",
      "domanda": "Due offerte includono 200 GB al mese. La prima ha download maggiore e upload minore della seconda. Si devono soprattutto inviare file e il consumo previsto è inferiore a 200 GB. Quale valutazione è corretta?",
      "opzioni": [
        "La quantità mensile di dati determina da sola la velocità di invio, quindi non serve altro.",
        "Gli stessi giga non rendono uguali le offerte; per l’invio interessa l’upload, insieme a costi e condizioni.",
        "Le due offerte impiegano lo stesso tempo per l’invio perché includono gli stessi giga.",
        "La prima è necessariamente migliore per l’invio perché pubblicizza il download maggiore."
      ],
      "corrette": [
        1
      ],
      "spiegazione": "La soglia riguarda la quantità; la velocità di upload riguarda l’invio e va confrontata separatamente."
    },
    {
      "id": "M5-005",
      "livello": "facile",
      "tipo": "multipla",
      "domanda": "Quali affermazioni descrivono una WLAN?",
      "opzioni": [
        "Richiede che ogni dispositivo sia collegato con un cavo.",
        "Può usare il Wi-Fi.",
        "È una rete locale senza fili.",
        "Collega necessariamente continenti diversi."
      ],
      "corrette": [
        1,
        2
      ],
      "spiegazione": "La WLAN è una rete locale con collegamenti senza fili."
    },
    {
      "id": "M5-092",
      "livello": "difficile",
      "tipo": "singola",
      "domanda": "Un’organizzazione ha un sito pubblico e una intranet con procedure riservate. Quale soluzione è coerente per chi lavora da casa?",
      "opzioni": [
        "Pubblicare tutte le procedure senza accesso riservato, perché la intranet usa tecnologie Internet.",
        "Impedire qualsiasi collegamento a Internet, perché sito pubblico e intranet non possono coesistere.",
        "Lasciare pubblico il sito e permettere l’accesso alle procedure agli autorizzati, anche tramite VPN.",
        "Rendere il sito pubblico accessibile soltanto dalla LAN e tutte le procedure aperte a chiunque."
      ],
      "corrette": [
        2
      ],
      "spiegazione": "Tecnologie Internet, disponibilità pubblica e autorizzazioni sono aspetti distinti; la VPN può dare accesso remoto protetto."
    },
    {
      "id": "M5-044",
      "livello": "facile",
      "tipo": "singola",
      "domanda": "Che cosa significa scaricare una dispensa dalla rete sul computer?",
      "opzioni": [
        "Effettuare un download.",
        "Inviare la dispensa dal PC a un server.",
        "Effettuare un upload.",
        "Inviare una richiesta di stampa nella rete locale."
      ],
      "corrette": [
        0
      ],
      "spiegazione": "Il download porta dati dalla rete al dispositivo."
    },
    {
      "id": "M5-050",
      "livello": "facile",
      "tipo": "multipla",
      "domanda": "Quali corrispondenze tra velocità e unità sono corrette?",
      "opzioni": [
        "1 Mbps = 1 000 000 bit al secondo.",
        "1 Gbps = 1 000 000 000 bit al secondo.",
        "1 Kbps = 1 000 bit al secondo.",
        "1 byte = 1 bit."
      ],
      "corrette": [
        0,
        1,
        2
      ],
      "spiegazione": "I multipli indicati sono decimali e il byte contiene otto bit."
    },
    {
      "id": "M5-075",
      "livello": "media",
      "tipo": "multipla",
      "domanda": "Quali informazioni aiutano a valutare un’offerta prima di attivarla?",
      "opzioni": [
        "Gli eventuali costi iniziali oltre al canone mensile.",
        "Il solo costo mensile, senza considerare le altre condizioni.",
        "Le conseguenze del superamento dei dati inclusi.",
        "Gli eventuali minimi garantiti oltre ai massimi pubblicizzati."
      ],
      "corrette": [
        0,
        2,
        3
      ],
      "spiegazione": "Prestazioni, soglie e costi vanno valutati insieme."
    },
    {
      "id": "M5-014",
      "livello": "facile",
      "tipo": "singola",
      "domanda": "Quale mezzo usa il Wi-Fi per trasmettere i dati?",
      "opzioni": [
        "Gli impulsi luminosi nella fibra.",
        "I segnali elettrici nel doppino.",
        "Le onde radio.",
        "Il cavo telefonico in rame fino al dispositivo."
      ],
      "corrette": [
        2
      ],
      "spiegazione": "Il Wi-Fi collega il dispositivo al punto di accesso tramite onde radio."
    },
    {
      "id": "M5-089",
      "livello": "difficile",
      "tipo": "singola",
      "domanda": "Nel codice compare `<ul><li>Orari</li><li>Contatti</li></ul>`. Un alunno sostiene che il browser mostrerà un titolo «Orari» e un paragrafo «Contatti». Quale valutazione è corretta?",
      "opzioni": [
        "Il codice descrive due pagine da aprire su server differenti.",
        "La descrizione è corretta perché la prima parola di una pagina è sempre un titolo.",
        "La descrizione è corretta perché li ha la stessa funzione di h1 e p.",
        "Il codice descrive due voci della stessa lista, non un titolo e un paragrafo."
      ],
      "corrette": [
        3
      ],
      "spiegazione": "Nell’esempio HTML ul raccoglie la lista e li le singole voci; h1 e p hanno ruoli diversi."
    },
    {
      "id": "M5-043",
      "livello": "facile",
      "tipo": "singola",
      "domanda": "In quale unità si misura la velocità di trasferimento dei dati?",
      "opzioni": [
        "Bit per secondo.",
        "Byte, senza specificare un intervallo di tempo.",
        "Gigabyte disponibili sul disco.",
        "Gigabyte inclusi ogni mese nell’offerta."
      ],
      "corrette": [
        0
      ],
      "spiegazione": "La velocità indica quanti dati passano nell’unità di tempo, non una quantità complessiva."
    },
    {
      "id": "M5-066",
      "livello": "media",
      "tipo": "singola",
      "domanda": "La barra mostra il nome di un sito senza https://. Che cosa permette di leggere l’URL completo?",
      "opzioni": [
        "Dedurre che il protocollo sia necessariamente HTTP.",
        "Controllare la password della connessione Wi-Fi.",
        "Leggere soltanto il titolo della scheda.",
        "Fare clic sulla barra degli indirizzi."
      ],
      "corrette": [
        3
      ],
      "spiegazione": "Il browser può nascondere la parte iniziale dell’URL."
    },
    {
      "id": "M5-079",
      "livello": "difficile",
      "tipo": "singola",
      "domanda": "Un video viene caricato da uno smartphone in Wi-Fi su un server di un altro continente. Quale descrizione tiene conto sia della direzione sia dei mezzi usati?",
      "opzioni": [
        "È download dal telefono; il primo tratto è radio e il percorso può proseguire su fibra.",
        "È download dal telefono; il cavo sottomarino sostituisce il collegamento radio anche dentro casa.",
        "È upload dal telefono; il primo tratto è radio e il percorso può proseguire su fibra sottomarina.",
        "È upload dal telefono; tutto il percorso deve usare Wi-Fi fino al server remoto."
      ],
      "corrette": [
        2
      ],
      "spiegazione": "Il caricamento è upload e può attraversare prima onde radio e poi cavi in fibra."
    },
    {
      "id": "M5-019",
      "livello": "facile",
      "tipo": "singola",
      "domanda": "Quale supporto usa l’ADSL dalla centrale a casa?",
      "opzioni": [
        "La fibra ottica fino all’abitazione.",
        "Un collegamento Wi-Fi diretto alla centrale.",
        "Un collegamento radio con le antenne 5G.",
        "Il cavo telefonico in rame."
      ],
      "corrette": [
        3
      ],
      "spiegazione": "L’ADSL usa il cavo telefonico in rame."
    },
    {
      "id": "M5-036",
      "livello": "facile",
      "tipo": "singola",
      "domanda": "Quale parte dell’URL https://it.wikipedia.org/wiki/Internet indica la pagina da aprire?",
      "opzioni": [
        "https://it.wikipedia.org, senza il percorso.",
        "it.wikipedia.org.",
        "https://.",
        "/wiki/Internet."
      ],
      "corrette": [
        3
      ],
      "spiegazione": "Il percorso /wiki/Internet indica la voce Internet."
    },
    {
      "id": "M5-053",
      "livello": "media",
      "tipo": "singola",
      "domanda": "Il Comune collega le LAN di tre uffici nella stessa città. Quale classificazione descrive meglio l’estensione del collegamento tra le sedi?",
      "opzioni": [
        "PAN.",
        "La LAN di una sola stanza.",
        "Una WAN intercontinentale.",
        "MAN."
      ],
      "corrette": [
        3
      ],
      "spiegazione": "Una MAN collega reti locali nell’area metropolitana."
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
