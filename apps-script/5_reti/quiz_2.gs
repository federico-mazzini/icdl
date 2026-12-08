/**
 * Reti - Quiz 2.
 * 25 domande: 8 facili, 9 medie, 8 difficili.
 * 20 scelte singole e 5 risposte multiple. Totale: 25 punti.
 *
 * Incolla questo file in Apps Script ed esegui creaQuizReti2.
 * Il modulo viene creato in bozza: aprilo dal link nel registro e premi
 * Pubblica quando vuoi condividerlo. Non occorrono librerie o altri file.
 * Una nuova esecuzione restituisce il modulo già completato nello stesso progetto.
 *
 * API: https://developers.google.com/apps-script/reference/forms
 */
function creaQuizReti2() {
  const titolo = "Reti - Quiz 2";
  const distribuzione = {"facile": 8, "media": 9, "difficile": 8};
  const chiave = "icdl_reti_quiz_2_v1";
  // Per ottenere una nuova copia, cambia la chiave (per esempio v1 in v2).
  const domande = [
    {
      "id": "M5-073",
      "livello": "media",
      "tipo": "singola",
      "domanda": "Un’offerta include 200 GB al mese. Che cosa descrive questo valore?",
      "opzioni": [
        "La velocità massima di download.",
        "La velocità minima di upload.",
        "La potenza del segnale Wi-Fi.",
        "La quantità di dati inclusa nel periodo."
      ],
      "corrette": [
        3
      ],
      "spiegazione": "I GB indicano una quantità di dati; la velocità si esprime per unità di tempo."
    },
    {
      "id": "M5-083",
      "livello": "difficile",
      "tipo": "singola",
      "domanda": "Un file passa prima dal PC della scuola a un servizio online, poi dal servizio al portatile di casa. Quale descrizione usa il punto di vista corretto dei due dispositivi?",
      "opzioni": [
        "Due upload, perché in entrambi i casi il file attraversa Internet.",
        "Download sul PC della scuola, poi upload dal portatile di casa.",
        "Due download, perché il file viene letto da due computer.",
        "Upload dal PC della scuola, poi download sul portatile di casa."
      ],
      "corrette": [
        3
      ],
      "spiegazione": "La direzione va valutata rispetto al dispositivo: invio alla rete e ricezione dalla rete."
    },
    {
      "id": "M5-035",
      "livello": "facile",
      "tipo": "multipla",
      "domanda": "Nell’URL https://it.wikipedia.org/wiki/Internet, quali abbinamenti sono corretti?",
      "opzioni": [
        "https:// indica il nome del server.",
        "it.wikipedia.org indica il server.",
        "/wiki/Internet indica il percorso della pagina.",
        "/wiki/Internet indica il programma di navigazione."
      ],
      "corrette": [
        1,
        2
      ],
      "spiegazione": "Server e percorso individuano la destinazione e la risorsa richiesta."
    },
    {
      "id": "M5-062",
      "livello": "media",
      "tipo": "singola",
      "domanda": "Nel codice HTML compare `<h1>La mia scuola</h1>`. Quale ruolo ha il testo «La mia scuola»?",
      "opzioni": [
        "È un paragrafo ordinario.",
        "È una voce di un elenco.",
        "È un titolo.",
        "È il percorso di una risorsa."
      ],
      "corrette": [
        2
      ],
      "spiegazione": "Il tag h1 rappresenta un titolo, come nell’esempio di codice e risultato."
    },
    {
      "id": "M5-077",
      "livello": "difficile",
      "tipo": "singola",
      "domanda": "Due sedi scolastiche in paesi lontani hanno PC collegati via cavo e Wi-Fi. Si devono classificare le reti interne e il collegamento tra le sedi. Quale descrizione è corretta?",
      "opzioni": [
        "Ogni sede ha una LAN, con una parte wireless; tra le sedi il collegamento ha estensione WAN.",
        "Ogni sede ha una MAN e il collegamento internazionale è una PAN.",
        "I PC via cavo formano una LAN; quelli Wi-Fi sono esclusi dalle reti locali.",
        "Ogni sede ha una WAN perché usa due mezzi; tra le sedi si forma una WLAN."
      ],
      "corrette": [
        0
      ],
      "spiegazione": "LAN e WAN distinguono l’estensione; WLAN descrive il collegamento locale senza fili."
    },
    {
      "id": "M5-065",
      "livello": "media",
      "tipo": "multipla",
      "domanda": "Quali affermazioni su HTTP e HTTPS nel browser sono corrette?",
      "opzioni": [
        "HTTPS indica una connessione cifrata.",
        "L’assenza del lucchetto dimostra sempre che si usa HTTP.",
        "HTTP indica una connessione non cifrata.",
        "L’icona può cambiare nelle diverse versioni del browser."
      ],
      "corrette": [
        0,
        2,
        3
      ],
      "spiegazione": "La protezione va verificata nelle informazioni della connessione, perché le icone possono cambiare."
    },
    {
      "id": "M5-034",
      "livello": "facile",
      "tipo": "singola",
      "domanda": "Nell’URL https://it.wikipedia.org/wiki/Internet, che cosa indica https://?",
      "opzioni": [
        "Il protocollo.",
        "Il titolo della voce.",
        "Il percorso della pagina.",
        "Il nome del server."
      ],
      "corrette": [
        0
      ],
      "spiegazione": "Il protocollo stabilisce le regole della comunicazione."
    },
    {
      "id": "M5-048",
      "livello": "facile",
      "tipo": "singola",
      "domanda": "In Windows, dopo aver scelto la rete Wi-Fi, quale comando avvia il collegamento?",
      "opzioni": [
        "Connetti.",
        "Avanti, prima di selezionare la rete.",
        "Indietro nella pagina aperta dal browser.",
        "Annulla nella richiesta della password."
      ],
      "corrette": [
        0
      ],
      "spiegazione": "Connetti avvia il collegamento alla rete selezionata; Avanti segue l’inserimento della password."
    },
    {
      "id": "M5-100",
      "livello": "difficile",
      "tipo": "multipla",
      "domanda": "Per ciascun obiettivo è stata proposta una soluzione. Quali proposte rispettano sia il collegamento necessario sia la risorsa da raggiungere?",
      "opzioni": [
        "Per aprire una pagina precisa, disporre dell’accesso a Internet e usare il suo URL.",
        "Per consultare da casa risorse interne, usare la VPN prevista e le proprie autorizzazioni.",
        "Per inviare un file a un servizio online, considerare upload e dati inclusi nell’offerta.",
        "Per raggiungere un server esterno durante un’interruzione del provider, collegarsi alla stessa LAN con WPS."
      ],
      "corrette": [
        0,
        1,
        2
      ],
      "spiegazione": "Il collegamento locale da solo non ripristina Internet; le altre proposte rispettano le esigenze indicate."
    },
    {
      "id": "M5-056",
      "livello": "media",
      "tipo": "singola",
      "domanda": "Un alunno afferma: «Uso il Wi-Fi, quindi i miei dati non passano mai nei cavi». Quale risposta corregge l’errore?",
      "opzioni": [
        "I dati possono passare nei cavi soltanto se si usa HTTP.",
        "I cavi sono usati soltanto quando il dispositivo iniziale è un PC fisso.",
        "È corretto: il mezzo del primo tratto determina quello di tutto il percorso.",
        "Il primo tratto è radio, ma il viaggio può proseguire su cavi in fibra."
      ],
      "corrette": [
        3
      ],
      "spiegazione": "La comunicazione può attraversare mezzi diversi dopo il primo tratto wireless."
    },
    {
      "id": "M5-096",
      "livello": "difficile",
      "tipo": "singola",
      "domanda": "Due offerte disponibili allo stesso indirizzo hanno uguale download e uguale quantità di dati. L’upload è 20 Mbps per la prima e 100 Mbps per la seconda. Il lavoro consiste nell’inviare video. Quale valutazione è corretta?",
      "opzioni": [
        "Le due offerte sono equivalenti per il lavoro perché il download è uguale.",
        "A parità delle altre condizioni, la seconda è più adatta alla velocità d’invio; il costo resta da confrontare.",
        "La seconda include necessariamente più dati mensili perché il suo upload è maggiore.",
        "La prima è più adatta perché una minore velocità di upload riduce il tempo d’invio."
      ],
      "corrette": [
        1
      ],
      "spiegazione": "Per l’invio conta l’upload; velocità, quantità di dati e costo restano aspetti distinti."
    },
    {
      "id": "M5-060",
      "livello": "media",
      "tipo": "multipla",
      "domanda": "Si vuole aprire una precisa pagina del Web. Quali operazioni permettono di farlo?",
      "opzioni": [
        "Digitare il titolo della pagina nel campo password della rete Wi-Fi.",
        "Scrivere soltanto il nome del browser nella barra degli indirizzi.",
        "Aprire un link che punta a quella pagina.",
        "Inserire il suo URL completo nella barra degli indirizzi."
      ],
      "corrette": [
        2,
        3
      ],
      "spiegazione": "La barra degli indirizzi e i link permettono di richiedere la risorsa indicata."
    },
    {
      "id": "M5-052",
      "livello": "media",
      "tipo": "singola",
      "domanda": "Un PC usa Ethernet e un altro il Wi-Fi della stessa rete scolastica. Quale descrizione è corretta?",
      "opzioni": [
        "Entrambi appartengono alla WLAN, perché si trovano nella stessa scuola.",
        "Entrambi appartengono alla LAN; il secondo usa il collegamento wireless.",
        "Soltanto il primo appartiene alla LAN, perché il secondo non usa cavi.",
        "Il primo usa una MAN e il secondo una WAN, perché il mezzo è diverso."
      ],
      "corrette": [
        1
      ],
      "spiegazione": "L’area locale definisce la LAN; WLAN specifica la modalità senza fili."
    },
    {
      "id": "M5-076",
      "livello": "difficile",
      "tipo": "singola",
      "domanda": "La linea Internet della scuola è interrotta. Si deve stampare un documento già sul PC e scaricare un allegato da un sito esterno. La LAN e la sua stampante funzionano. Quale valutazione è corretta?",
      "opzioni": [
        "Nessuna delle due può riuscire, perché ogni LAN richiede Internet.",
        "La stampa locale può riuscire; per scaricare l’allegato serve ripristinare l’accesso esterno.",
        "Il download può riuscire, mentre la stampa locale richiede il provider.",
        "Entrambe le operazioni riescono perché la stampante dimostra che la rete funziona."
      ],
      "corrette": [
        1
      ],
      "spiegazione": "La stampante è una risorsa locale; il sito esterno richiede il collegamento a Internet."
    },
    {
      "id": "M5-071",
      "livello": "media",
      "tipo": "singola",
      "domanda": "Quale velocità è maggiore tra 900 Kbps, 2 Mbps, 800 bps e 1 Mbps?",
      "opzioni": [
        "2 Mbps.",
        "900 Kbps.",
        "800 bps.",
        "1 Mbps."
      ],
      "corrette": [
        0
      ],
      "spiegazione": "2 Mbps equivalgono a due milioni di bit al secondo."
    },
    {
      "id": "M5-002",
      "livello": "facile",
      "tipo": "singola",
      "domanda": "Come si chiamano anche i dispositivi che inviano e ricevono dati in una rete?",
      "opzioni": [
        "Host.",
        "Collegamenti.",
        "Provider.",
        "Protocolli."
      ],
      "corrette": [
        0
      ],
      "spiegazione": "Gli host sono i punti di partenza o di arrivo delle comunicazioni."
    },
    {
      "id": "M5-029",
      "livello": "facile",
      "tipo": "singola",
      "domanda": "A che cosa serve HTML?",
      "opzioni": [
        "A descrivere struttura e contenuto di una pagina web.",
        "A proteggere il collegamento tra casa e rete aziendale.",
        "A stabilire la velocità del collegamento al provider.",
        "A indicare l’indirizzo completo di una risorsa web."
      ],
      "corrette": [
        0
      ],
      "spiegazione": "HTML descrive il ruolo e l’organizzazione dei contenuti della pagina."
    },
    {
      "id": "M5-008",
      "livello": "facile",
      "tipo": "singola",
      "domanda": "Che cos’è Internet?",
      "opzioni": [
        "Una rete di reti a livello mondiale.",
        "Una rete riservata ai dipendenti di una sola organizzazione.",
        "Un insieme di documenti collegati che costituisce il Web.",
        "Un programma per aprire pagine e seguire link."
      ],
      "corrette": [
        0
      ],
      "spiegazione": "Internet collega molte reti; Web, browser e intranet descrivono altri concetti."
    },
    {
      "id": "M5-040",
      "livello": "facile",
      "tipo": "multipla",
      "domanda": "Quali usi dei cookie sono descritti correttamente?",
      "opzioni": [
        "Ricordare una preferenza del sito.",
        "Associare un carrello alla sessione.",
        "Mantenere una sessione di accesso.",
        "Memorizzare le impostazioni del collegamento radio tra PC e router."
      ],
      "corrette": [
        0,
        1,
        2
      ],
      "spiegazione": "I cookie riguardano lo scambio di dati tra sito e browser, non la configurazione Wi-Fi."
    },
    {
      "id": "M5-069",
      "livello": "media",
      "tipo": "singola",
      "domanda": "Un dipendente deve consultare da casa risorse interne aziendali. Quale soluzione può creare il collegamento protetto descritto?",
      "opzioni": [
        "La sola scelta di un browser diverso.",
        "Una VPN con accesso autenticato.",
        "Il solo passaggio a un’offerta con più giga.",
        "Il collegamento WPS al router di casa, senza altri strumenti."
      ],
      "corrette": [
        1
      ],
      "spiegazione": "Una VPN può permettere l’accesso remoto alle risorse autorizzate."
    },
    {
      "id": "M5-088",
      "livello": "difficile",
      "tipo": "singola",
      "domanda": "Il codice contiene `<h1>Orari</h1>` e `<p>Ricevimento il lunedì.</p>`. Si vuole dare a «Orari» il ruolo di paragrafo, mantenendo il testo. Quale intervento è coerente?",
      "opzioni": [
        "Cambiare soltanto il browser, lasciando invariato il codice.",
        "Cambiare soltanto l’URL, lasciando invariati i tag del contenuto.",
        "Cambiare i tag che racchiudono Orari in p e /p, lasciando il testo tra essi.",
        "Cambiare soltanto il testo Orari in Paragrafo, lasciandolo tra h1 e /h1."
      ],
      "corrette": [
        2
      ],
      "spiegazione": "Il ruolo è indicato dai tag: modificare soltanto il testo o il browser non cambia il ruolo descritto dal codice."
    },
    {
      "id": "M5-011",
      "livello": "facile",
      "tipo": "singola",
      "domanda": "Come viaggiano i dati nel doppino?",
      "opzioni": [
        "Come segnali elettrici nei fili di rame.",
        "Come onde radio tra smartphone e antenna cellulare.",
        "Come onde radio tra dispositivo e punto di accesso.",
        "Come impulsi luminosi nelle fibre di vetro."
      ],
      "corrette": [
        0
      ],
      "spiegazione": "Il doppino utilizza coppie di fili di rame intrecciati."
    },
    {
      "id": "M5-074",
      "livello": "media",
      "tipo": "singola",
      "domanda": "In Windows è stata scelta la rete e premuto Connetti. Compare il campo della password Wi-Fi. Come si prosegue?",
      "opzioni": [
        "Si inserisce il nome della rete al posto della password e si preme Avanti.",
        "Si inserisce la password della rete e si preme Avanti.",
        "Si inserisce l’URL del sito che si vuole visitare e si preme Avanti.",
        "Si preme nuovamente Connetti senza compilare il campo."
      ],
      "corrette": [
        1
      ],
      "spiegazione": "L’inserimento della password e il comando Avanti completano i passaggi mostrati."
    },
    {
      "id": "M5-087",
      "livello": "difficile",
      "tipo": "singola",
      "domanda": "Il docente fornisce https://materiali.example/foto/aula.jpg e https://materiali.example/pagine/classe.html. Quale ragionamento permette di richiedere la foto indicata?",
      "opzioni": [
        "Usare il secondo URL: due indirizzi con lo stesso server indicano necessariamente lo stesso file.",
        "Usare il primo URL completo: server e percorso indicano la risorsa richiesta.",
        "Usare soltanto materiali.example: il server deve scegliere da solo la foto desiderata.",
        "Scrivere aula.jpg come nome del browser: il percorso non serve per raggiungere la risorsa."
      ],
      "corrette": [
        1
      ],
      "spiegazione": "Il solo nome del server non distingue le due risorse; è necessario anche il percorso corretto."
    },
    {
      "id": "M5-093",
      "livello": "difficile",
      "tipo": "singola",
      "domanda": "Un browser mostra https:// nell’indirizzo completo, ma usa un’icona diversa dal lucchetto. Un altro mostra HTTP e «Not secure». Quale confronto è coerente?",
      "opzioni": [
        "Il primo indica connessione non cifrata e il secondo cifrata, perché contiene un avviso.",
        "Il protocollo non serve al confronto: basta controllare se entrambi usano il Wi-Fi.",
        "Entrambi indicano connessione non cifrata, perché il primo non mostra il lucchetto.",
        "Il primo indica connessione cifrata; il secondo non cifrata. Le icone possono variare."
      ],
      "corrette": [
        3
      ],
      "spiegazione": "HTTPS e HTTP distinguono la protezione della connessione anche se cambiano le icone del browser."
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
