// Argomenti: syllabus ICDL Computer Essentials, sezione 6.
// Immagini: Mario R. Storchi, ICDL Computer Essentials eBook, p. 71,
// © 2020 AICA & Edizioni Manna. Fonti tecniche e crediti in
// ../assets/ebook-capitolo-6/fonti.json.
#let rosso = rgb("#c00000")
#let grigio = rgb("#555555")

#set document(title: "6 - Sicurezza e benessere", author: "Federico Mazzini")
#set page(width: 960pt, height: 540pt, margin: 0pt)
#set text(font: "Libertinus Serif", lang: "it", hyphenate: false,
  size: 26pt, fill: rgb("#202020"), top-edge: 0pt, bottom-edge: 0pt)

#let titolo(y, size, body, fill: rgb("#202020")) = place(
  top + left, dx: 48pt, dy: y,
  box(width: 864pt, align(center, text(size: size, weight: "bold", fill: fill, body))),
)

#let slide(body) = page[
  #body
  #place(top + left, dx: 48pt, dy: 26pt,
    rect(width: 40pt, height: 3pt, fill: rosso, stroke: none))
  #place(top + left, dx: 29.8pt, dy: 528.275pt,
    text(size: 9.68pt)[Polo Tecnico Professionale di Lugo])
  #place(top + right, dx: -29.8pt, dy: 528.275pt,
    text(size: 9.68pt)[Prof. Federico Mazzini])
  #place(top + left, dx: 370pt, dy: 525pt, box(width: 220pt)[
    #context align(center, text(size: 11pt, fill: grigio)[
      #counter(page).display() / #counter(page).final().first()
    ])
  ])
]

#let corpo(testo, larghezza, size) = context {
  let contenuto = block(width: larghezza, breakable: false)[
    #set text(size: size, top-edge: "cap-height", bottom-edge: "descender")
    #set par(leading: 0.32em, spacing: 0.65em)
    #set list(indent: 5pt, body-indent: 12pt, tight: false, spacing: 0.45em)
    #set enum(indent: 5pt, body-indent: 12pt, tight: false, spacing: 0.45em)
    #testo
  ]
  assert(measure(contenuto, width: larghezza).height <= 338pt,
    message: "Il testo supera l’area della slide: " + repr(testo))
  contenuto
}

#let lezione(nome, sottotitolo, testo, figura: none, size: 26pt) = slide[
  #titolo(82.34pt, 35pt, nome, fill: rosso)
  #titolo(115.79pt, 27pt, sottotitolo)
  #place(top + left, dx: 64pt, dy: 161pt,
    corpo(testo, if figura == none { 832pt } else { 350pt }, size))
  #if figura != none {
    place(top + left, dx: 431pt, dy: 152pt,
      image("../assets/ebook-capitolo-6/" + figura.file, alt: figura.alt,
        width: 465pt, height: 346pt, fit: "contain"))
  }
]

// 1. Copertina.
#slide[
  #titolo(292pt, 48pt, [Sicurezza e benessere], fill: rosso)
]

// 2. Scelta della password — 6.1.1.
#lezione([Come scegliere una password], [Un segreto difficile da indovinare], [
  Una password è difficile da indovinare quando è *lunga e poco prevedibile*. Si può usare una
  sequenza generata a caso oppure, se occorre ricordarla, una frase composta da parole scelte
  a caso. Nomi, date e sostituzioni comuni come «a» con «@» lasciano schemi prevedibili.

  Serve una password *diversa per ciascun account*. Se una password viene rubata, riutilizzarla
  altrove espone anche quegli account.
])

// 3. Custodia della password e secondo fattore — 6.1.1.
#lezione([Come custodire una password], [Password manager e 2FA], [
  Un *gestore di password* genera e conserva password diverse in un archivio cifrato.
  Conviene proteggere l’accesso all’archivio con una password propria e un secondo fattore.

  L’*autenticazione a più fattori* richiede prove di tipo diverso. Per esempio,
  la password dimostra che si conosce un segreto e una chiave di sicurezza dimostra
  che si possiede un dispositivo registrato.

  La password resta personale. Se si sospetta che sia stata rubata o esposta, va cambiata subito.
  Se era stata riutilizzata, occorre cambiarla anche sugli altri account coinvolti.
])

// 4. Firewall — 6.1.2.
#lezione([Il firewall], [Le regole che selezionano il traffico di rete], [
  Un *firewall* è un filtro tra un dispositivo e la rete, oppure tra due reti.
  I dati viaggiano in *pacchetti*. Il firewall applica regole per decidere quali pacchetti far passare.

  In casa il firewall è spesso integrato nel *router* e filtra il traffico tra la rete
  domestica e Internet. Anche il *computer* può avere un firewall nel sistema operativo,
  che controlla il traffico in entrata e in uscita da quel dispositivo.

  Una regola può tenere conto della *provenienza*, della *destinazione* e del
  *servizio* richiesto. Per esempio, si può permettere l’accesso a una stampante
  dalla rete della scuola e bloccarlo dall’esterno.
])

// 5. Aggiornamenti — 6.1.4.
#lezione([Gli aggiornamenti], [Correggere il difetto alla sua origine], [
  Gli aggiornamenti mantengono il software del computer e del telefono al passo
  con le correzioni più recenti.

  Nelle app e nei programmi si scoprono di continuo *vulnerabilità*, cioè difetti
  che un malintenzionato può sfruttare.

  Gli aggiornamenti di sicurezza correggono questi difetti. Per questo conviene
  aggiornare regolarmente.
], size: 25pt)

// 6. Malware, virus e worm — 6.2.1.
#lezione([I malware], [Definizione, virus e worm], [
  *Malware* indica il software progettato per compiere azioni dannose o non autorizzate,
  come sottrarre dati, modificarli o impedire l’uso di un dispositivo.

  - Un *virus* si copia dentro un file o un programma. Per esempio, quando si avvia
    un programma infetto, il virus può inserirsi in un altro programma.
  - Un *worm* può inviare una copia di sé a un altro computer in rete come programma autonomo.

  *Virus* e *worm* indicano come avviene la diffusione. Diffondersi può servire
  a raggiungere più computer per rubare dati, danneggiare file o chiedere un riscatto.
  Già la diffusione, da sola, può intasare una rete.
], size: 25pt)

// 7. Due casi di malware — 6.2.1.
#lezione([Due casi famosi di malware], [Come si sono diffusi e quali effetti hanno avuto], [
  *Melissa (1999)* era un *virus* che si inseriva nei documenti di Word.
  Una volta attivo, spediva allegati infetti ai contatti della rubrica. La quantità di
  messaggi sovraccaricò molti server di posta.

  *WannaCry (2017)* era un *ransomware* che si diffondeva in rete come un worm.
  Sui computer infetti cifrava i file, rendendoli illeggibili, e chiedeva un riscatto.
])

// 8. Trojan — 6.2.1.
#lezione([Il trojan], [Il programma nasconde il suo vero scopo], [
  Un *trojan* si presenta come un programma utile per farsi eseguire. Una volta avviato,
  può svolgere azioni nascoste come copiare dati.

  Nel 2023 i ricercatori di ESET scoprirono *Signal Plus Messenger*, una copia modificata
  dell’app di messaggistica Signal per Android. Era disponibile su Google Play
  e permetteva di chattare come ci si aspettava.

  Di nascosto, però, poteva collegare all’account un secondo dispositivo controllato
  dagli aggressori. In questo modo chi lo controllava poteva leggere i messaggi.
], size: 25pt)

// 9. Spyware — 6.2.1.
#lezione([Lo spyware], [Raccogliere informazioni all’insaputa dell’utente], [
  Lo *spyware* osserva l’attività di chi usa un dispositivo e raccoglie informazioni
  all’insaputa della persona. Può registrare i siti visitati o, in alcuni casi, i tasti premuti.

  Nel 2020 il *Citizen Lab* ha documentato l’uso di *Pegasus* sui telefoni personali
  di giornalisti e altri dipendenti di Al Jazeera.

  Una volta sul telefono, Pegasus poteva attivare il microfono per registrare i suoni
  dell’ambiente e scattare foto all’insaputa di chi lo usava.
])

// 10. Vie di infezione — 6.2.2.
#lezione([Come arriva un malware], [Attenzione a questi aspetti], [
  - *Download e rete.* Scaricare da fonti ufficiali e mantenere il software aggiornato.
  - *E-mail e messaggi.* Verificare un allegato inatteso con il mittente su un altro canale.
  - *Supporti rimovibili.* Collegare soltanto supporti di provenienza nota.
])

// 11. Apertura della sezione sul benessere.
#slide[
  #titolo(264pt, 48pt, [Dispositivi elettronici], fill: rosso)
  #titolo(320pt, 48pt, [e salute al video terminale], fill: rosso)
]

// 12. Pause e illuminazione — 6.3.1.
#lezione([Pause e illuminazione], [Ridurre lo sforzo della vista e la postura statica], [
  Guardare a lungo alla stessa distanza e rimanere nella stessa posizione può affaticare
  la vista e il corpo. Conviene alternare le attività, alzarsi durante le pause, muovere
  collo e spalle e guardare lontano.

  Se c’è un riflesso, intervenire sulla *fonte della luce* o sull’orientamento dello
  schermo. Una finestra laterale, con luce regolabile, facilita la lettura.

  Regolare *luminosità e contrasto* e ingrandire i caratteri se occorre avvicinarsi per leggere.

  Sul lavoro, per gli addetti al videoterminale, il D.Lgs. 81/2008 prevede 15 minuti di pausa
  ogni 2 ore di attività continuativa al videoterminale, salvo diverse disposizioni
  contrattuali sulle interruzioni.
], size: 25pt)

// 13. Ergonomia della postazione — 6.3.1.
#lezione([La postazione al computer], [Adattare gli strumenti alla persona], [
  L’*ergonomia* studia come adattare la postazione alla persona.

  Usare un piano stabile, con spazio per gli avambracci. Regolare la sedia per
  sostenere la schiena e appoggiare bene i piedi.

  Sistemare lo schermo di fronte, a circa 50–70 cm, con il bordo superiore poco
  sotto gli occhi. Tenere mouse e tastiera vicini, con spalle rilassate e polsi dritti.
], figura: (
  file: "p72-postazione.png",
  alt: "Esempio di postazione con schermo, tastiera, sedia regolabile e poggiapiedi.",
), size: 24pt)

// 14. Risparmio energetico — 6.3.2.
#lezione([Risparmio energetico], [Ridurre i consumi durante le pause], [
  - *Spegnere lo schermo* riduce il consumo del display. Il computer può continuare a lavorare.
  - La *sospensione* mette il computer in uno stato a basso consumo e permette di
    riprendere il lavoro in poco tempo.
  - Lo *spegnimento* chiude la sessione. Prima di spegnere, si salvano i documenti aperti.

  Si può impostare dopo quanto tempo di inattività spegnere lo schermo o sospendere
  il computer. Sono due modi per ridurre i consumi, uno degli obiettivi dell’*informatica verde*.
])

// 15. Riciclo e riutilizzo — 6.3.3.
#lezione([Riciclo e riutilizzo], [Usare meno carta e recuperare i materiali], [
  Quando basta una copia digitale, si può condividere e archiviare il documento senza
  stamparlo. Se serve una copia cartacea, si può usare carta riciclata.

  Alcune *cartucce d’inchiostro e di toner* possono essere rigenerate e usate di nuovo.
  Per quelle esaurite si seguono le indicazioni di raccolta del proprio comune.

  I dispositivi elettronici a fine vita si portano ai punti di raccolta dei *RAEE*.
  Le pile si conferiscono nei contenitori dedicati.
])

// 16. Accessibilità — 6.3.4.
#lezione([Accessibilità], [Leggere e usare il computer in modi diversi], [
  - Il *riconoscimento vocale* permette di dettare un testo o dare comandi con la voce.
  - Il *lettore di schermo* legge ad alta voce il testo e annuncia elementi come pulsanti e campi.
  - La *lente di ingrandimento* ingrandisce una parte dello schermo. Il *contrasto elevato*
    aiuta a distinguere il testo dallo sfondo.
  - La *tastiera su schermo* permette di scegliere i tasti con il mouse o con il tocco.
])
