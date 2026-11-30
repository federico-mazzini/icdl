// Capitolo 5: Reti. Stile ripreso dalle presentazioni 2, 3 e 4.
// Fonte: Mario R. Storchi, ICDL Computer Essentials eBook, pp. 59–65 (PDF 60–66).
// Immagini originali estratte: © 2020 AICA & Edizioni Manna; nessun ridisegno.
// Mappatura di pagine, immagini, riferimenti e correzioni: ../assets/ebook-capitolo-5/fonti.json.
// Schermate Windows 10 dell’ebook e screenshot ufficiali Mozilla/Chromium; foto router TP-Link.
// Schemi nativi modificabili ed esempi commerciali datati: fonti e dettagli nel file JSON.
#let rosso = rgb("#c00000")
#let grigio = rgb("#555555")
#let larghezza = 864pt
#let altezza-corpo = 390pt
#let sfondo = rgb("#fbf4f3")

#let presentazione(body) = {
  set document(title: "5 - Reti", author: "Federico Mazzini")
  set page(width: 960pt, height: 540pt, margin: 0pt)
  set text(font: "Libertinus Serif", size: 26pt, lang: "it", hyphenate: false,
    fill: rgb("#202020"), top-edge: 0pt, bottom-edge: 0pt)
  set par(leading: 0.44em, spacing: 0.8em, justify: false)
  set list(indent: 4pt, body-indent: 11pt, tight: false, spacing: 0.5em)
  set enum(numbering: "1", indent: 4pt, body-indent: 10pt, tight: false, spacing: 0.5em)
  body
}

// Le coordinate sono in punti nel formato 16:9 del modello.
// Posizionamento coerente con il modello comune.
#let riga(x, y, corpo, body, tinta: rgb("#202020"), peso: "regular", angolo: 0deg,
    centro: false, ampiezza: none, url: none) = context {
  let contenuto = text(size: corpo * 1pt, fill: tinta, weight: peso, body)
  if url != none { contenuto = link(url, contenuto) }
  let misura = measure(contenuto)
  // Riduce solo le righe che supererebbero il loro ingombro originale.
  if ampiezza != none and misura.width > ampiezza * 1pt {
    contenuto = scale(x: ampiezza * 1pt / misura.width * 100%, y: 100%,
      origin: left + top, reflow: true, contenuto)
  }
  let offset = if centro { measure(contenuto).width / 2 } else { 0pt }
  place(top + left, dx: x * 1pt - offset, dy: y * 1pt,
    rotate(angolo, origin: left + top, reflow: false, contenuto))
}

#let slide(grafica: none, titolo: "", body) = page[
  #if grafica != none {
    place(top + left, image(grafica, width: 960pt, height: 540pt))
  }
  #body
  // Il piccolo fregio rosso è il segno grafico del modello.
  #place(top + left, dx: 48pt, dy: 26pt,
    rect(width: 40pt, height: 3pt, fill: rosso, stroke: none))
  // I crediti originali restano nella fascia inferiore; il contatore è progressivo.
  #place(top + left, dx: 370pt, dy: 525pt, box(width: 220pt)[
    #context align(center)[#text(size: 11pt, fill: grigio)[#counter(page).display() / #counter(page).final().first()]]
  ])
]


// Nuove slide: stessi caratteri, titoli centrati, colori e piè di pagina.
// Il corpo scorre in paragrafi modificabili, senza coordinate per ogni riga.
#let area-nuova(body) = context {
  for corpo in (26, 25, 24, 23) {
    let prova = block(width: 832pt, breakable: false)[
      #set text(size: corpo * 1pt, top-edge: "cap-height", bottom-edge: "descender")
      #set par(leading: 0.32em, spacing: 0.58em)
      #set list(indent: 5pt, body-indent: 12pt, spacing: 0.45em)
      #body
    ]
    if measure(prova, width: 832pt).height <= 338pt { return prova }
  }
  panic("Il testo della nuova slide supera l'area disponibile.")
}
#let lezione(titolo, sottotitolo, body) = slide(titolo: titolo)[
  #riga(480, 82.34, 35, tinta: rosso, centro: true, ampiezza: 864)[#text(weight: "bold", titolo)]
  #riga(480, 115.79, 27, centro: true, ampiezza: 864)[#text(weight: "bold", sottotitolo)]
  #place(top + left, dx: 64pt, dy: 158pt, area-nuova(body))
  #riga(29.8, 528.275, 9.68)[#text("Polo Tecnico Professionale di Lugo")]
  #riga(831.386, 528.275, 9.68)[#text("Prof. Federico Mazzini")]
]
#let apertura(titolo, sottotitolo) = slide(titolo: titolo)[
  #riga(480, 292, 48, tinta: rosso, centro: true, ampiezza: 864)[#text(weight: "bold", titolo)]
  #riga(480, 334, 28, centro: true, ampiezza: 864)[#text(weight: "bold", sottotitolo)]
  #riga(29.8, 528.275, 9.68)[#text("Polo Tecnico Professionale di Lugo")]
  #riga(831.386, 528.275, 9.68)[#text("Prof. Federico Mazzini")]
]


#let blocco(x, y, w, body, corpo: 25) = place(top + left, dx: x * 1pt, dy: y * 1pt,
  block(width: w * 1pt)[
    #set text(size: corpo * 1pt, top-edge: "cap-height", bottom-edge: "descender")
    #set par(leading: 0.32em, spacing: 0.65em)
    #body
  ])
#let titolo(a, b) = {
  riga(480, 82.34, 35, tinta: rosso, centro: true, ampiezza: 864, text(weight: "bold", a))
  riga(480, 115.79, 27, centro: true, ampiezza: 864, text(weight: "bold", b))
}
#let freccia(x, y, tx, ty) = {
  let dx = tx - x
  let dy = ty - y
  let l = calc.sqrt(dx*dx + dy*dy)
  let ux = dx/l
  let uy = dy/l
  place(top + left, line(start: (x*1pt,y*1pt), end: (tx*1pt,ty*1pt), stroke: 1.7pt + rosso))
  place(top + left, polygon(fill: rosso, stroke: none,
    (tx*1pt,ty*1pt), ((tx - 9*ux - 3.5*uy)*1pt,(ty - 9*uy + 3.5*ux)*1pt),
    ((tx - 9*ux + 3.5*uy)*1pt,(ty - 9*uy - 3.5*ux)*1pt)))
}

// Impaginazione del capitolo completo: misura i testi prima di posizionarli.
#let testo-misurato(w, h, body, corpo: 25) = context {
  for taille in (corpo, corpo - 1, corpo - 2, corpo - 3) {
  let b = block(width: w * 1pt, breakable: false)[
    #set text(size: taille * 1pt, top-edge: "cap-height", bottom-edge: "descender")
    #set par(leading: 0.30em, spacing: 0.65em)
    #set list(indent: 5pt, body-indent: 12pt, spacing: 0.45em)
    #set enum(indent: 5pt, body-indent: 12pt, spacing: 0.45em)
    #body
  ]
  if measure(b, width: w * 1pt).height <= h * 1pt { return b }
  }
  panic("Testo fuori dall’area della slide: " + repr(body))
}
#let figura(nome, w, h) = image("../assets/ebook-capitolo-5/" + nome, width: w * 1pt, height: h * 1pt, fit: "contain")
#let illustrazione(a, b, testo, nome, corpo: 25, credito: none) = slide(titolo: a)[
  #titolo(a, b)
  #place(top + left, dx: 64pt, dy: 163pt, testo-misurato(345, 333, testo, corpo: corpo))
  #place(top + left, dx: 435pt, dy: 153pt, figura(nome, 465, 345))
  #if credito != none { place(top+left,dx:435pt,dy:494pt,box(width:465pt)[#align(center)[#text(size:12pt,fill:grigio,credito)]]) }
  #riga(29.8, 528.275, 9.68)[Polo Tecnico Professionale di Lugo]
  #riga(831.386, 528.275, 9.68)[Prof. Federico Mazzini]
]
#let coppia(a, b, testo, img1, img2) = slide(titolo: a)[
  #titolo(a, b)
  #place(top + left, dx: 64pt, dy: 157pt, testo-misurato(832, 112, testo, corpo: 24))
  #place(top + left, dx: 64pt, dy: 285pt, figura(img1, 396, 210))
  #place(top + left, dx: 500pt, dy: 285pt, figura(img2, 396, 210))
  #riga(29.8, 528.275, 9.68)[Polo Tecnico Professionale di Lugo]
  #riga(831.386, 528.275, 9.68)[Prof. Federico Mazzini]
]
// Schemi didattici nativi: forme, linee e testi rimangono modificabili in Typst.
#let petrolio = rgb("#24656b")
#let rame = rgb("#a86122")
#let segno(x, y, w, body, size: 21, tinta: rgb("#202020"), bold: false) = place(top + left, dx: x*1pt, dy: y*1pt, block(width: w*1pt)[
    #set text(size: size*1pt, fill: tinta, weight: if bold {"bold"} else {"regular"}, top-edge: "cap-height", bottom-edge: "descender")
    #set par(leading: 0.22em, spacing: 0pt)
    #align(center, body)
  ])
#let tratto(x, y, tx, ty, tinta: grigio, spessore: 2, puntini: false) = place(top + left, line(start: (x*1pt,y*1pt), end: (tx*1pt,ty*1pt),
    stroke: (paint: tinta, thickness: spessore*1pt, dash: if puntini {"dashed"} else {"solid"})))
#let freccia-schema(x,y,tx,ty,tinta:rosso) = {
  tratto(x,y,tx,ty,tinta:tinta)
  let dx=tx - x; let dy=ty - y; let l=calc.sqrt(dx*dx+dy*dy); let ux=dx/l;let uy=dy/l
  place(top+left,polygon(fill:tinta,stroke:none,(tx*1pt,ty*1pt),
    ((tx - 9*ux - 4*uy)*1pt,(ty - 9*uy+4*ux)*1pt),((tx - 9*ux+4*uy)*1pt,(ty - 9*uy - 4*ux)*1pt)))
}
#let nodo(x,y,w,h,body,tinta:petrolio,size:22) = {
  place(top+left,dx:x*1pt,dy:y*1pt,rect(width:w*1pt,height:h*1pt,stroke:1.5pt+tinta,fill:white,radius:3pt))
  place(top+left,dx:x*1pt,dy:y*1pt,box(width:w*1pt,height:h*1pt)[
    #set text(size:size*1pt,top-edge:"cap-height",bottom-edge:"descender")
    #set par(leading:0.22em)
    #align(center+horizon,body)
  ])
}
#let pc(x,y,nome) = {
  place(top+left,dx:x*1pt,dy:y*1pt,rect(width:100pt,height:59pt,stroke:1.7pt+petrolio,fill:white,radius:2pt))
  tratto(x+50,y+59,x+50,y+71,tinta:petrolio)
  tratto(x+28,y+72,x+72,y+72,tinta:petrolio)
  segno(x - 24,y+86,148,nome,size:21)
}
#let scheda(a,b,testo,disegno,corpo:25) = slide(titolo:a)[
  #titolo(a,b)
  #place(top+left,dx:64pt,dy:163pt,testo-misurato(345,333,testo,corpo:corpo))
  #place(top+left,dx:435pt,dy:153pt,box(width:465pt,height:345pt,disegno))
  #riga(29.8,528.275,9.68)[Polo Tecnico Professionale di Lugo]
  #riga(831.386,528.275,9.68)[Prof. Federico Mazzini]
]
#let tavola(a,b,body) = slide(titolo:a)[
  #titolo(a,b)
  #place(top+left,dx:64pt,dy:153pt,box(width:832pt,height:350pt,body))
  #riga(29.8,528.275,9.68)[Polo Tecnico Professionale di Lugo]
  #riga(831.386,528.275,9.68)[Prof. Federico Mazzini]
]
#let ricerca() = [
  #segno(0,7,465,[*Parole chiave*],size:24)
  #nodo(30,45,405,55,[orario biblioteca Lugo])
  #freccia-schema(232,108,232,146)
  #nodo(100,156,265,55,[Motore di ricerca])
  #freccia-schema(232,220,232,251)
  #segno(15,270,435,[*Risultato:* sito della biblioteca\ pagina con gli orari],size:23)
]
#let indirizzo() = [
  #segno(5,35,110,[*anna*],size:31)
  #segno(130,35,50,[*\@*],size:31,tinta:rosso)
  #segno(190,35,270,[*scuola.example*],size:31)
  #tratto(60,95,60,140,tinta:petrolio)
  #tratto(155,95,155,140,tinta:rosso)
  #tratto(325,95,325,140,tinta:petrolio)
  #segno(0,165,125,[nome\ della casella],size:22)
  #segno(115,165,100,[chiocciola],size:20,tinta:rosso)
  #segno(245,165,200,[dominio],size:22)
  #segno(15,300,435,[Indirizzo inventato per l’esempio],size:18,tinta:grigio)
]
#let vpn() = [
  #nodo(4,20,145,65,[PC a casa]) #nodo(315,20,145,65,[Rete\ aziendale])
  #segno(0,115,465,[Internet],size:25)
  #place(top+left,dx:25pt,dy:163pt,rect(width:415pt,height:79pt,fill:rgb("#eef6f5"),stroke:2pt+petrolio,radius:30pt))
  #freccia-schema(58,202,405,202,tinta:petrolio)
  #segno(70,176,325,[*Tunnel VPN cifrato*],size:24,tinta:petrolio)
  #tratto(76,85,76,163,tinta:petrolio) #tratto(388,85,388,163,tinta:petrolio)
  #segno(15,279,435,[Accesso con il proprio account\ alle risorse autorizzate],size:23)
]
#let velocita() = [
  #segno(0,8,465,[*Un trasferimento dipende da tutto il percorso*],size:23)
  #nodo(0,100,125,75,[Server],size:22)
  #nodo(330,100,135,75,[Il nostro\ PC],size:22)
  #tratto(125,137,192,137,tinta:petrolio,spessore:14)
  #tratto(192,137,262,137,tinta:rosso,spessore:4)
  #tratto(262,137,330,137,tinta:petrolio,spessore:14)
  #segno(120,205,225,[tratto più lento\ o congestionato],size:23,tinta:rosso)
  #tratto(225,185,225,147,tinta:rosso)
  #segno(5,300,455,[Anche Wi-Fi e dispositivi contano],size:22)
]
#let trasferimento() = [
  #nodo(0,28,155,75,[Rete /\ servizio online]) #pc(340,28,[Il nostro PC])
  #freccia-schema(170,156,335,156,tinta:petrolio)
  #segno(0,192,465,[*DOWNLOAD*\ Scarico la dispensa sul PC],size:24,tinta:petrolio)
  #freccia-schema(335,275,170,275)
  #segno(0,302,465,[*UPLOAD* — Consegno il compito online],size:21,tinta:rosso)
]
#let https-dati() = [
  #segno(0,0,832,[*Esempio: inviare una password a un sito*],size:25)
  #nodo(0,65,175,70,[Browser]) #nodo(655,65,175,70,[Sito web])
  #freccia-schema(185,100,645,100)
  #segno(180,53,470,[*HTTP:* password=Rosa27!],size:24,tinta:rosso)
  #segno(200,135,430,[Chi intercetta il traffico può leggerla],size:22,tinta:rosso)
  #nodo(0,220,175,70,[Browser]) #nodo(655,220,175,70,[Sito web])
  #freccia-schema(185,255,645,255,tinta:petrolio)
  #segno(180,208,470,[*HTTPS:* dati cifrati],size:24,tinta:petrolio)
  #segno(190,290,450,[Chi intercetta vede dati incomprensibili;\ il sito riceve la password originale],size:22,tinta:petrolio)
]

// Immagine orizzontale originale dal web, senza deformazioni o ritagli.
#let immagine-larga(a,b,testo,nome) = slide(titolo:a)[
  #titolo(a,b)
  #place(top+left,dx:64pt,dy:158pt,testo-misurato(832,138,testo,corpo:25))
  #place(top+left,dx:64pt,dy:307pt,figura(nome,832,195))
  #riga(29.8,528.275,9.68)[Polo Tecnico Professionale di Lugo]
  #riga(831.386,528.275,9.68)[Prof. Federico Mazzini]
]
#show: presentazione

// Slide 1; precedente versione 47: 1.
#apertura("Reti", "Collegare dispositivi e condividere risorse")

// Slide 2; precedente versione 47: 2.
#illustrazione("Che cos’è una rete?", "Dispositivi che comunicano tra loro", [
Una *rete informatica* collega computer, smartphone e altri dispositivi per scambiare dati e usare risorse comuni.

I dispositivi che inviano e ricevono dati sono chiamati anche *host*: sono i punti di partenza o di arrivo della comunicazione.

Nell’immagine, computer, server e stampante sono collegati alla stessa rete. Lo *switch* collega tra loro i dispositivi via cavo.
], "rete-web-dispositivi.png")

// Slide 3; precedente versione 47: 3.
#tavola("Classificazione delle reti", "PAN, LAN, MAN e WAN: cambia l’estensione")[
  #segno(0,0,196,[*PAN*],size:27,tinta:rosso)
  #segno(212,0,196,[*LAN*],size:27,tinta:rosso)
  #segno(424,0,196,[*MAN*],size:27,tinta:rosso)
  #segno(636,0,196,[*WAN*],size:27,tinta:rosso)
  #segno(0,37,196,[Personal Area\ Network],size:19)
  #segno(212,37,196,[Local Area\ Network],size:19)
  #segno(424,37,196,[Metropolitan Area\ Network],size:19)
  #segno(636,37,196,[Wide Area\ Network],size:19)
  #place(top+left,dx:5pt,dy:86pt,figura("classificazione-pan.svg",186,188))
  #place(top+left,dx:217pt,dy:86pt,figura("classificazione-lan.svg",186,188))
  #place(top+left,dx:429pt,dy:86pt,figura("classificazione-man.svg",186,188))
  #place(top+left,dx:641pt,dy:86pt,figura("classificazione-wan.svg",186,188))
  #segno(0,286,196,[*Una persona*\ Telefono e cuffie\ Bluetooth],size:20)
  #segno(212,286,196,[*Un’area limitata*\ Casa, scuola\ o ufficio],size:20)
  #segno(424,286,196,[*Una città*\ Collega più\ reti locali],size:20)
  #segno(636,286,196,[*Grandi distanze*\ Paesi e\ continenti],size:20)
  #segno(0,349,832,[Illustrazioni: IPCisco.com],size:12,tinta:grigio)
]

// Slide 4; precedente versione 47: 4.
#scheda("Classificazione delle reti", "LAN e WLAN", [
Una *LAN* collega i dispositivi di un’area limitata, come una casa o una scuola.

Con *Ethernet*, i dispositivi si collegano via cavo a uno *switch*.

Una *WLAN* (*Wireless Local Area Network*) è una LAN *senza fili*: il Wi-Fi usa onde radio e un *access point*, spesso integrato nel router.

Possiamo condividere file e stampanti nella rete locale *anche senza Internet*.
], [
  #segno(0,12,220,[*Ethernet: via cavo*],size:22)
  #segno(245,12,220,[*WLAN: Wi-Fi*],size:22)
  #place(top+left,dx:0pt,dy:57pt,figura("classificazione-lan.svg",220,220))
  #place(top+left,dx:245pt,dy:57pt,figura("docente-p15-mezzi-1.png",220,220))
  #segno(0,295,465,[LAN indica l’area locale.\ WLAN specifica il collegamento senza fili.],size:22)
  #segno(0,349,465,[Illustrazione Ethernet: IPCisco.com],size:12,tinta:grigio)
],corpo:24)

// Slide 5; precedente versione 47: 5.
#scheda("Classificazione delle reti", "MAN, WAN e Internet", [
Una *MAN* collega più reti locali nella stessa *città*: per esempio le sedi del Comune.

Una *WAN* collega reti su *grandi distanze*, anche in paesi o continenti diversi.

*Internet* è una *rete di reti* a livello mondiale. Il router collega la LAN di casa alla rete del provider; le reti dei provider si collegano tra loro.
], [
  #place(top+left,dx:85pt,dy:0pt,figura("classificazione-wan.svg",295,315))
  #segno(0,325,465,[Illustrazione: IPCisco.com],size:12,tinta:grigio)
])

// Slide 6; precedente versione 47: 6.
#slide(titolo: "Il World Wide Web")[
  #place(center+horizon, text(size:48pt,fill:rosso,weight:"bold",top-edge:"cap-height",bottom-edge:"descender")[Il World Wide Web])
]

// Slide 7; precedente versione 47: 7.
#lezione("Il World Wide Web", "Gli elementi del Web")[
Il *World Wide Web*, o *WWW*, è un insieme di documenti e risorse distribuiti in tutto il mondo, identificati da un indirizzo e collegati tra loro.

- Il modello *client-server*: il browser richiede le risorse e il server risponde.
- Gli *ipertesti* e l’*HTML*: le pagine contengono testi, immagini e collegamenti.
- Gli *indirizzi*, come gli *URL*: identificano le risorse e indicano come raggiungerle.
- I protocolli *HTTP* e *HTTPS*: stabiliscono come browser e server si scambiano i dati.
]

// Slide 8; precedente versione 47: 8.
#illustrazione("La nascita del Web", "La prima pagina della storia", [
Tra il *1989 e il 1991*, *Tim Berners-Lee* sviluppa al CERN il World Wide Web.

L’idea è collegare documenti e informazioni, rendendoli accessibili attraverso la rete.

La prima pagina presentava il progetto WWW. È ancora consultabile: #link("https://info.cern.ch/hypertext/WWW/TheProject.html")[*apri la pagina storica del CERN*].
], "docente-p43-prima-pagina-web.png")

// Slide 9; precedente versione 47: 9.
#illustrazione("Il modello client-server", "Il client chiede, il server risponde", [
La navigazione nel Web si basa sul modello *client-server*.

Il *client* richiede una risorsa o un servizio. Il *server* conserva le risorse, riceve le richieste e invia le risposte.

È il meccanismo *request-response*: il client chiede, il server risponde.

Per rispondere, il server deve essere *acceso e raggiungibile* sulla rete.
], "docente-p47-client-server.png")

// Slide 10; precedente versione 47: 10.
#illustrazione("Gli ipertesti", "Scegliere il percorso di lettura", [
Un *ipertesto* è un documento elettronico che contiene *collegamenti*, detti anche *link*, verso altre parti del documento o verso altri documenti.

La lettura può essere *non lineare*: scegliamo quale collegamento seguire e quale percorso intraprendere.

Le pagine del World Wide Web sono generalmente ipertesti.
], "docente-p48-ipertesti.png")

// Slide 11; precedente versione 47: 11.
#lezione("HTML", "La struttura e il contenuto della pagina")[
*HTML* significa *HyperText Markup Language*: è il linguaggio utilizzato per descrivere la struttura e il contenuto di una pagina Web.

È un linguaggio di *markup*, non un linguaggio di programmazione: le sue etichette indicano il ruolo delle parti della pagina.

Con HTML descriviamo *titoli*, *paragrafi*, *immagini*, *link*, *liste* e *tabelle*. Il browser interpreta queste indicazioni per mostrare la pagina.
]

// Slide 12; precedente versione 47: 12.
#tavola("Dal codice alla pagina", "Il browser interpreta l’HTML")[
  #segno(0,0,390,[*Codice HTML*],size:26)
  #segno(442,0,390,[*Risultato nella pagina*],size:26)
  #place(top+left,dx:10pt,dy:70pt,block(width:380pt)[
    #set text(size:22pt,top-edge:"cap-height",bottom-edge:"descender")
    #set par(leading:0.45em)
    #raw("<h1>La mia scuola</h1>\n<p>Benvenuti nel sito.</p>\n<ul>\n  <li>Orari</li>\n  <li>Contatti</li>\n</ul>",block:true,lang:"html")
  ])
  #place(top+left,dx:470pt,dy:76pt,block(width:350pt)[
    #set text(size:25pt,top-edge:"cap-height",bottom-edge:"descender")
    #set par(leading:0.32em,spacing:0.7em)
    #set list(spacing:0.4em)
    #text(size:33pt,weight:"bold")[La mia scuola]

    Benvenuti nel sito.

    - Orari
    - Contatti
  ])
  #segno(0,314,832,[Le etichette descrivono le parti; il browser mostra il contenuto.],size:23)
]

// Slide 13; precedente versione 47: 13.
#lezione("Gli URL", "Gli indirizzi delle risorse nel Web")[
Un *URL* (*Uniform Resource Locator*) è l’*indirizzo di una risorsa sul Web*: può indicare una pagina, un’immagine o un file.

Comprende il *protocollo*, il *nome del sito* e, quando presente, il *percorso* della risorsa.

Lo scriviamo nella *barra degli indirizzi* del browser oppure lo apriamo attraverso un *link*.

Nel percorso, maiuscole e minuscole possono fare differenza: per evitare errori, copiamo l’indirizzo completo.
]

// Slide 14; precedente versione 47: 14.
#lezione("Il browser", "Il programma con cui navighiamo")[
- Il *browser* permette di aprire le pagine del Web: Firefox, Chrome ed Edge sono alcuni esempi.
- Riceve dal server il codice della pagina, lo interpreta e mostra testi, immagini e collegamenti.
- La *barra degli indirizzi* permette di aprire un URL; schede, Indietro e Avanti aiutano a muoversi tra le pagine.

Il browser è un programma; un *motore di ricerca* è un servizio che possiamo utilizzare al suo interno.
]

// Slide 15; precedente versione 47: 15.
#tavola("HTTP e HTTPS nel browser", "Riconoscere la protezione della connessione")[
  #segno(0,0,390,[*HTTPS* — connessione cifrata],size:24,tinta:petrolio)
  #place(top+left,dx:0pt,dy:48pt,figura("https-lucchetto-firefox.png",390,75))
  #segno(0,145,390,[Esempio Firefox con lucchetto:\ #text("https://blog.mozilla.org/en/")],size:22)
  #segno(442,0,390,[*HTTP* — connessione non cifrata],size:24,tinta:rosso)
  // Ritaglio di visualizzazione dell’immagine Chromium; il file originale resta intatto.
  #place(top+left,dx:442pt,dy:48pt,figura("http-barra-ritaglio.svg",390,75))
  #segno(442,145,390,[Esempio Chrome: “Not secure”\ #text("http://login.example.com")],size:22)
  #place(top+left,dy:238pt,testo-misurato(832,105,[Il browser può nascondere #text(weight: "bold", "https://"): cliccando sulla barra si può leggere l’indirizzo completo. Nelle versioni recenti il lucchetto può essere sostituito da un’altra icona: aprire le informazioni della connessione.],corpo:24))
]

// Slide 16; precedente versione 47: 16.
#tavola("Perché HTTPS protegge i dati", "La password è cifrata durante il tragitto")[
  #https-dati()
]

// Slide 17; precedente versione 47: 17.
#illustrazione("Una password su HTTP", "Il browser segnala il rischio", [
Nella schermata Firefox avvisa che la pagina di accesso *non usa una connessione sicura*.

Se inviamo una password tramite *HTTP*, chi riesce a intercettare quel traffico può leggerla.

Con *HTTPS* la password viaggia cifrata. Non inseriamo credenziali in una pagina che il browser segnala come non sicura.
], "http-accesso-firefox.png")

// Slide 18; precedente versione 47: 18.
#lezione("Che cosa garantisce HTTPS", "Connessione protetta e sito affidabile")[
Con HTTPS, *TLS* protegge la riservatezza dei dati e permette di rilevare manomissioni durante il trasferimento.

Il browser controlla anche il *certificato* del sito: deve essere valido per il dominio che compare nell’indirizzo.

Il lucchetto non garantisce che un venditore sia onesto: anche un sito truffa può avere HTTPS. Prima di pagare o accedere, controlliamo il *nome del sito*, non soltanto l’icona.
]

// Slide 19; precedente versione 47: 19.
#lezione("I cookie", "Ricordare la sessione e le preferenze")[
I *cookie* sono piccoli dati che il sito fa conservare al browser e che possono essere rinviati al sito nelle visite successive.

Servono, per esempio, a mantenere l’*accesso*, ricordare una *preferenza* o associare gli articoli del *carrello* alla nostra sessione. Per l’accesso si usa normalmente un identificatore di sessione, non la password in chiaro.

Alcuni cookie possono essere usati per il *tracciamento*: nelle impostazioni del sito e del browser possiamo gestirli.
]

// Slide 20; precedente versione 47: 21.
#scheda("La VPN", "Un collegamento privato attraverso Internet", [
Una *VPN* (*Virtual Private Network*, rete privata virtuale) crea un collegamento protetto attraverso una rete pubblica come Internet.

Può permettere a un dipendente che lavora da casa di accedere alle risorse interne dell’azienda, dopo essersi autenticato.

I dati viaggiano in un collegamento cifrato, spesso descritto come un *tunnel*. L’accesso resta limitato alle risorse autorizzate.
], vpn())

// Slide 21; precedente versione 47: 25.
#scheda("L’indirizzo e-mail", "La casella del destinatario", [
Un *indirizzo e-mail* identifica la casella del destinatario.

La *chiocciola* separa il nome della casella dal *dominio* del servizio che la ospita.

Possiamo ricevere *spam* o allegati pericolosi: prima di aprirli, controlliamo mittente e contenuto del messaggio.
], indirizzo())

// Slide 22; precedente versione 47: 26.
#lezione("La messaggistica istantanea", "Messaggi, gruppi e file")[
La *messaggistica istantanea* (*IM*) permette di scambiare messaggi, file e fotografie con i propri contatti.

Per esempio, con *WhatsApp* possiamo avvisare un compagno di un cambio di orario o inviare la foto di un appunto.

In un *gruppo* possiamo organizzarci per un lavoro insieme. La conversazione può avvenire in diretta oppure riprendere quando i partecipanti leggono i messaggi.
]

// Slide 23; precedente versione 47: 28.
#lezione("La intranet", "Una rete privata dell’organizzazione")[
Una *intranet* è una rete privata che usa le tecnologie di Internet per mettere informazioni e servizi a disposizione degli utenti autorizzati.

Per esempio, i dipendenti di un’azienda possono consultare procedure interne e lavorare sugli stessi documenti.

L’accesso è riservato. Una intranet può anche essere collegata a Internet, mantenendo protette le proprie risorse interne.
]

// Slide 24; precedente versione 47: 29.
#lezione("La velocità di trasferimento", "Quanti bit passano in un secondo")[
La *velocità di trasferimento* indica quanti dati vengono trasmessi nell’unità di tempo. Si misura in *bit per secondo* e nei suoi multipli.

#table(columns: (1.2fr, 1fr, 2fr), inset: 9pt, stroke: 0.6pt + rgb("#cccccc"),
  table.header([*Unità*], [*Sigla*], [*Bit al secondo*]),
  [bit al secondo], [bps], [1],
  [kilobit al secondo], [Kbps], [1 000],
  [megabit al secondo], [Mbps], [1 000 000],
  [gigabit al secondo], [Gbps], [1 000 000 000],
)

Il *bit* (b) è diverso dal *byte* (B): *1 byte = 8 bit*.
]

// Slide 25; precedente versione 47: 30.
#scheda("La velocità effettiva", "Il collegamento può essere più o meno veloce", [
La velocità effettiva dipende dalla *linea*, dai dispositivi e dal traffico sulla rete.

Il tratto più lento del percorso può limitare tutto il trasferimento, come una strada che si restringe.

Anche il *Wi-Fi di casa* può rallentare una linea veloce. La velocità massima dell’offerta non coincide sempre con quella ottenuta sul PC.
], velocita())

// Slide 26; precedente versione 47: 31.
#scheda("Download e upload", "Scaricare e caricare dati", [
Il *download* porta i dati dalla rete al nostro dispositivo: per esempio scaricare una dispensa.

L’*upload* porta i dati dal dispositivo alla rete: per esempio caricare il compito sul registro elettronico.

Per inviare un video serve una buona velocità di upload; per scaricarlo conta quella di download.
], trasferimento())

// Slide 27; precedente versione 47: 32.
#tavola("I mezzi trasmissivi", "Come sono collegati i dispositivi")[
  #place(top+left,dy:0pt,testo-misurato(832,87,[Il *mezzo trasmissivo* permette di trasmettere i dati da un dispositivo all’altro. Distinguiamo collegamenti *via cavo* e *wireless*.],corpo:25))
  #segno(0,100,396,[*Via cavo*],size:26)
  #segno(436,100,396,[*Wireless*],size:26)
  #place(top+left,dx:80pt,dy:135pt,figura("docente-p12-mezzi-1.png",235,95))
  #place(top+left,dx:560pt,dy:135pt,figura("docente-p12-mezzi-2.png",150,95))
  #place(top+left,dx:0pt,dy:247pt,testo-misurato(396,98,[I segnali viaggiano in un supporto fisico, come *rame o vetro*. Servono collegamenti e infrastrutture fisse.],corpo:24))
  #place(top+left,dx:436pt,dy:247pt,testo-misurato(396,98,[I segnali viaggiano nello spazio con *onde radio*. Offrono mobilità, ma risentono di distanza, ostacoli e interferenze.],corpo:24))
]

// Slide 28; precedente versione 47: 33.
#tavola("Il doppino", "Segnali elettrici nei fili di rame")[
  #place(top+left,dx:0pt,dy:10pt,testo-misurato(350,325,[
    Il *doppino* trasmette i dati sotto forma di *segnali elettrici* attraverso coppie di fili di rame intrecciati.

    È economico e semplice da installare. I cavi Ethernet usano più coppie di fili intrecciati e possono raggiungere velocità di diversi Gbit/s, secondo il tipo di cavo e il collegamento.
  ],corpo:25))
  #place(top+left,dx:385pt,dy:0pt,figura("docente-p13-mezzi-1.png",430,194))
  #place(top+left,dx:385pt,dy:215pt,figura("docente-p13-mezzi-2.png",430,125))
]

// Slide 29; precedente versione 47: 34.
#illustrazione("La fibra ottica", "Impulsi luminosi nelle fibre di vetro", [
La *fibra ottica* trasmette i dati attraverso *impulsi luminosi* all’interno di sottili fibre di vetro.

È molto veloce, raggiunge grandi distanze ed è immune alle *interferenze elettromagnetiche*.

Nell’immagine, gli strati esterni proteggono la fibra che trasporta il segnale.
], "docente-p14-mezzi-1.png")

// Slide 30; precedente versione 47: 35.
#illustrazione("Il Wi-Fi", "Onde radio tra il dispositivo e l’access point", [
Il *Wi-Fi* trasmette i dati con onde radio tra un dispositivo e un *punto di accesso*, spesso integrato nel router.

La portata è relativamente limitata: in casa, tipicamente alcune decine di metri.

Le prestazioni diminuiscono con la *distanza*, con gli *ostacoli* e con le *interferenze*. Il Wi-Fi è il collegamento locale: per raggiungere Internet serve anche l’accesso al provider.
], "docente-p15-mezzi-1.png")

// Slide 31; precedente versione 47: 36.
#illustrazione("4G e 5G", "Il collegamento alla rete cellulare", [
Il *4G* e il *5G* trasmettono i dati con onde radio tra lo smartphone e le antenne della rete cellulare.

Coprono aree più ampie del Wi-Fi domestico e permettono di mantenere la connessione mentre ci si sposta.

Il *5G* può offrire velocità maggiori e ritardi minori del 4G. Le prestazioni effettive dipendono dalla copertura, dal segnale e dal traffico.
], "docente-p16-mezzi-1.png")

// Slide 32; precedente versione 47: 37.
#illustrazione("Le soluzioni per la casa", "FTTH, FTTC e ADSL", [
Il provider offre diverse tecnologie secondo la *copertura* disponibile.

*FTTH* (*Fiber To The Home*): la fibra ottica arriva fino all’abitazione.

*FTTC* (*Fiber To The Cabinet*): la fibra arriva all’armadio stradale; l’ultimo tratto è in *rame*.

*ADSL*: il collegamento usa il cavo telefonico in rame dalla centrale fino a casa. È una tecnologia più vecchia e generalmente più lenta.
], "docente-p17-mezzi-1.png")

// Slide 33; precedente versione 47: 38.
#illustrazione("I cavi sottomarini", "La rete che collega i continenti", [
Anche quando usiamo Wi-Fi o rete mobile, il viaggio dei dati può proseguire attraverso *cavi in fibra ottica*.

I *cavi sottomarini* collegano i continenti. Sono protetti da più strati e vengono posati sul fondale da apposite navi.

#link("https://map.kmcd.dev/")[*Esplora la mappa interattiva dei cavi sottomarini*]. Possiamo osservare i collegamenti e scegliere un cavo per conoscerne il percorso.
], "docente-p18-mezzi-1.png")

// Slide 34; precedente versione 47: 39.
#lezione("Il provider Internet", "La rete che ci collega alle altre reti")[
Un *ISP* (*Internet Service Provider*) è un’azienda che fornisce l’accesso a Internet e gestisce una propria rete. *TIM* e *iliad* sono due esempi.

Il provider collega la rete di casa o della scuola alla propria rete e trasporta i dati verso altre reti e verso la destinazione.

Possiamo attivare una *linea fissa* per la casa oppure un’*offerta mobile* con SIM per lo smartphone. Tecnologie e prestazioni dipendono dalla copertura disponibile.
]

// Slide 35; precedente versione 47: 40.
#lezione("Scegliere un abbonamento", "Velocità, quantità di dati e costo")[
Prima di scegliere un’offerta confrontiamo:

- le velocità di *download* e di *upload*, distinguendo i valori massimi dagli eventuali minimi garantiti;
- la *quantità di dati* inclusa e che cosa accade quando viene superata;
- il *costo* complessivo e le condizioni del servizio.

Una tariffa *flat* prevede un costo fisso; occorre comunque leggere quali limiti e condizioni sono applicati.
]

// Slide 36; precedente versione 47: 41.
#tavola("Due esempi di abbonamento", "Prezzo, dati inclusi e costi iniziali")[
  #place(top+left,dy:7pt,testo-misurato(832,275,[
    #table(columns:(1.15fr,1fr,1.8fr),inset:11pt,stroke:0.6pt+rgb("#cccccc"),
      table.header([*Offerta*],[*Costo*],[*Che cosa osservare*]),
      [*TIM WiFi Digital*\ linea di casa], [*26,90 € / mese*\ 39,90 € iniziali],
      [Download fino a *2,5 Gbps*; Internet e chiamate illimitati; modem in comodato.],
      [*iliad TOP 30 MONDO*\ SIM mobile], [*12,99 € / mese*\ SIM: 9,99 €],
      [*300 GB* in Italia; 4G/5G secondo copertura. Oltre soglia: traffico a pagamento con consenso.],
    )
  ],corpo:25))
  #place(top+left,dy:288pt,testo-misurato(832,58,[Esempi consultati il *30 novembre 2026* sui siti TIM e iliad. Controllare copertura, upload, minimi garantiti e condizioni complete.],corpo:21))
]

// Slide 37; precedente versione 47: 42.
#illustrazione("Le icone della rete wireless", "Riconoscere il collegamento Wi-Fi", [
L’icona della rete wireless permette di riconoscere il collegamento e aprire l’elenco delle reti disponibili.

Il suo aspetto cambia in base al dispositivo e al sistema operativo, come mostrano gli esempi del manuale.

Le tacche o le onde possono indicare la *potenza del segnale*: non dicono, da sole, se la rete è protetta.
], "p66-04.jpeg")

// Slide 38; precedente versione 47: 43.
#illustrazione("Le reti disponibili", "Aprire l’elenco in Windows 10", [
Per usare il Wi-Fi servono una scheda o un adattatore wireless funzionanti e il *Wi-Fi attivo*.

In *Windows 10*, cliccare sull’icona della rete nella barra delle applicazioni, vicino all’orologio.

Compare l’*elenco delle reti* rilevate. Controllare il nome della rete alla quale ci si vuole collegare.
], "p66-01.jpeg")

// Slide 39; precedente versione 47: 44.
#lezione("Rete protetta e rete aperta", "La password del Wi-Fi")[
Una rete *protetta* richiede una password o altre credenziali e usa meccanismi di protezione del collegamento.

Una rete *aperta* permette di collegarsi senza una password Wi-Fi. Verifichiamo sempre il nome della rete prima di usarla.

La password Wi-Fi protegge l’accesso alla rete; *HTTPS* protegge lo scambio di dati tra il browser e il sito. Sono due protezioni che agiscono su collegamenti diversi.
]

// Slide 40; precedente versione 47: 45.
#illustrazione("Connettersi al Wi-Fi", "Scegliere la rete", [
Nell’elenco, cliccare sul *nome della rete* desiderata.

Premere *Connetti*.

La casella *Connetti automaticamente* permette di ritrovare il collegamento quando la rete è disponibile: usarla per reti conosciute e affidabili.
], "p66-02.jpeg")

// Slide 41; precedente versione 47: 46.
#illustrazione("La password del Wi-Fi", "Completare il collegamento", [
Se richiesta, digitare la *password del Wi-Fi*, rispettando maiuscole e minuscole.

Windows può chiamarla *chiave di sicurezza di rete*: in questa schermata è la password della rete Wi-Fi.

Premere *Avanti* e attendere il collegamento.
], "p66-03.jpeg")

// Slide 42; precedente versione 47: 47.
#tavola("Il pulsante WPS del router", "Collegare un dispositivo senza digitare la password")[
  #place(top+left,dx:0pt,dy:0pt,testo-misurato(350,338,[
    Il *WPS* permette di abbinare un dispositivo compatibile, per esempio una *stampante Wi-Fi*.

    Si avvia il WPS sul dispositivo e si preme il pulsante del router, seguendo il manuale del modello.

    Nella foto: *TP-Link Archer AX21*. Il piccolo foro *Reset* è un comando diverso.
  ],corpo:24))
  #place(top+left,dx:380pt,dy:0pt,figura("router-wps-tplink.png",452,200))
  #place(top+left,dx:440pt,dy:210pt,figura("router-wps-dettaglio.svg",330,100))
  #place(top+left,dx:568pt,dy:246pt,circle(radius:14pt,stroke:2pt+rosso,fill:none))
  #freccia-schema(700,260,600,260)
  #segno(405,325,410,[Dettaglio: pulsante *WPS/Wi-Fi*],size:21)
]
