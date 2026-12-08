# Istruzioni per l’agente

## Lavoro nel repository

- Mantieni `README.md` con i soli link alle presentazioni pubblicate, ai relativi sorgenti in `src/`, all’indice dei PDF, al pool di domande e agli script dei quiz. Inserisci qui le istruzioni operative e le note tecniche.
- Ogni presentazione ha un unico sorgente `.typ` in `src/`. Le risorse grafiche sono in `assets/` e i percorsi nei sorgenti partono da `../assets/`. Compila con `--root .` dalla radice del repository.
- Conserva `src/originali mie.typ` come versione integrale delle slide del docente; modificala solo su richiesta esplicita. Su richiesta esplicita del docente, non consultare né modificare alcun file in `mie_slide/` e non usarlo come fonte per le nuove presentazioni.
- Per `src/1 - Computer e dispositivi.typ`, segui la sezione 1 del file locale `syllabus.pdf`, mantenendo la selezione dei riferimenti riportati sotto; su richiesta del docente sono escluse le precedenti slide 47–52 su avvio e spegnimento (1.4.1 e 1.4.2). Su richiesta esplicita del docente, includi anche le slide 13, 14, 16, 17 e 42 di **originali mie**, negli stessi punti della sequenza degli argomenti.
- Mantieni formato 960 × 540 punti, Libertinus Serif, titoli rossi `#c00000`, impaginazione, immagini e stile narrativo del docente. I testi devono restare modificabili in Typst.
- Quando modifichi le slide, compila con Typst 0.15.1 tramite `bash scripts/build.sh`, controlla visivamente le pagine modificate e verifica conteggio, numerazione, testi e assenza di sovrapposizioni o contenuti fuori pagina.
- Non versionare `dist/`: contiene PDF e indice generati. Su richiesta del docente, la build compila e pubblica soltanto i cinque capitoli `src/1 - *.typ`–`src/5 - *.typ`; esclude `originali mie.typ` e rimuove i PDF obsoleti e le copie alias. I PDF correnti hanno gli stessi nomi dei sorgenti.
- Mantieni stabili i nomi dei PDF e i link pubblici. Se aggiungi una presentazione, aggiorna i link nel README e, se serve, il titolo in `scripts/build_index.py`.
- Per pubblicare i PDF, usa `[pdf]` nel messaggio dell’ultimo commit del push su `main`. Per modifiche alle sole istruzioni o alla documentazione non è necessaria una nuova pubblicazione dei PDF.
- Dopo un push che pubblica PDF, verifica l’esito dell’Action e l’accessibilità dei file su GitHub Pages.

## Contesto e riferimenti del progetto

## Presentazioni Typst

Sono disponibili sette presentazioni, ciascuna con un unico sorgente Typst:

| Versione | Sorgente | PDF | Contenuto |
| --- | --- | --- | --- |
| 5 - Reti | `src/5 - Reti.typ` | `dist/5 - Reti.pdf` | 42 slide: selezione corrente del docente |
| Originali mie | `src/originali mie.typ` | Non compilato né pubblicato dalla build corrente | Tutte le 49 slide della prima conversione |
| 1. Computer e dispositivi | `src/1 - Computer e dispositivi.typ` | `dist/1 - Computer e dispositivi.pdf` | 46 slide: 31 riprese dalle originali e 15 nuove |
| 2 - Desktop, icone e applicazioni | `src/2 - Desktop, icone e applicazioni.typ` | `dist/2 - Desktop, icone e applicazioni.pdf` | 32 slide, materiale del docente integrato nella selezione dall’ebook |
| 3 - Testi e stampe | `src/3 - Testi e stampe.typ` | `dist/3 - Testi e stampe.pdf` | 18 slide, selezione del capitolo 3 dell’ebook |
| 4. Gestione di file | `src/4 - Gestione file.typ` | `dist/4 - Gestione file.pdf` | 32 slide: 23 del docente e 9 integrazioni dall’ebook |
| 6 - Sicurezza e benessere | `src/6 - Sicurezza e benessere.typ` | `tmp/anteprime/6 - Sicurezza e benessere.pdf` | 16 slide, sezione 6 del syllabus |

La presentazione iniziale, prima chiamata `presentazione`, è stata rinominata **originali mie**. Il PDF è stato rinominato senza modificarne il contenuto. Raccoglie i tre materiali originali in questo ordine:

1. `mie_slide/Intro al computer.pdf`: 10 slide.
2. `mie_slide/Hardware.pdf`: 29 slide.
3. `mie_slide/Software.pdf`: 10 slide.

Il modello di riferimento è [styles/slides.typ di dispense-comunicazione](https://github.com/federico-mazzini/dispense-comunicazione/blob/main/styles/slides.typ): formato 16:9 da 960 × 540 punti, carattere Libertinus Serif, rosso `#c00000`, fregio e numerazione progressiva. Il modello è adattato e incorporato nel sorgente, senza importazioni da altri repository o pacchetti esterni.

La disposizione dei contenuti segue le slide originali: posizioni delle immagini, ritagli, colonne, interruzioni di riga, schemi e annotazioni inclinate. I testi sono elementi Typst modificabili. Le risorse in `assets/slide/` sono livelli grafici SVG estratti dai PDF, con immagini e forme originali, privi dei testi ricostruiti nel sorgente. Le slide non sono screenshot. I testi già incorporati nelle immagini originali rimangono nelle immagini.

Sono mantenuti anche i crediti originali e i contenuti ripetuti. La numerazione dei tre PDF è sostituita da un unico contatore da 1 a 49. La tipografia e i colori dei titoli seguono il modello Typst, quindi differiscono da quelli dei PDF originali. I PDF in `mie_slide/` restano invariati.

### Compilazione

Dalla cartella principale del repository, con Typst installato:

```sh
mkdir -p dist
bash scripts/build.sh
```

Per ricompilare automaticamente durante le modifiche:

```sh
typst watch --root . src/1 - Computer e dispositivi.typ dist/1_computer_dispositivi.pdf
```

Compilato con Typst 0.15.1. Verificate tutte le 49 pagine, la presenza integrale delle 582 righe di testo estratte dagli originali, l'assenza di testo fuori pagina e il collegamento al video nella slide sulla composizione della CPU. Il carattere Libertinus Serif è incorporato nel PDF.

### Pubblicazione con GitHub Actions

Per ricompilare tutti i sorgenti `.typ` in `src/` e aggiornare i PDF su GitHub Pages, inserire `[pdf]` nel messaggio dell’ultimo commit del push su `main`:

```sh
git add .
git commit -m "[pdf] Aggiorna le slide ICDL"
git push origin main
```

I push senza `[pdf]` nell’ultimo commit saltano compilazione e pubblicazione. È possibile avviare la procedura anche da **Actions → Compila e pubblica PDF → Run workflow**.

La build usa Typst 0.15.1 e pubblica i PDF con nomi stabili, senza cambiare i link a ogni aggiornamento. Compila automaticamente anche eventuali nuovi sorgenti `.typ` aggiunti in `src/`. La pagina iniziale elenca tutti i PDF generati. Se una compilazione fallisce, la versione già online rimane disponibile. I PDF sono scaricabili anche dall’artifact `icdl-pdf`, conservato per 30 giorni.

`dist/` contiene gli output locali ed è esclusa da Git: la pubblicazione viene generata dai sorgenti. Il sito è configurato con **Settings → Pages → Source: GitHub Actions**.

### 1. Computer e dispositivi

La seconda versione segue la sezione 1 del file locale `syllabus.pdf` (pagine 3–4). Mantiene il formato, il carattere, i colori e le risorse grafiche della conversione originale. I testi aggiunti seguono lo stile delle slide del docente: definizioni dirette, esempi quotidiani e spiegazioni del rapporto tra componenti e funzioni.

Le 15 nuove slide comprendono una copertina e 14 slide di spiegazione. Le integrazioni riguardano ICT e suoi utilizzi; lettori multimediali e fotocamere; impatto di CPU, RAM e memoria di massa sulle prestazioni; periferiche integrate ed esterne, trackpad, webcam e docking station; USB e HDMI; esempi di sistemi operativi e applicazioni; software locale e online; EULA e tipi di licenza. Su richiesta del docente sono state eliminate le precedenti slide 47–52: copertina Avvio e spegnimento, accensione e accesso, accesso sicuro, blocco e disconnessione, spegnimento e riavvio, prova pratica finale. Non reinserirle automaticamente.

Sono escluse le tre slide dell’attività sui pancake, gli approfondimenti su sistemi embedded e server, transistor, cache e ROM, il dettaglio sui componenti aggiuntivi, il file system e le slide duplicate o di raccordo non necessarie. Questi contenuti restano nella versione **originali mie**. Su richiesta del docente sono state reinserite le slide 13, 14, 16, 17 e 42 di **originali mie**: Von Neumann, case, scheda madre e computer come macchine universali. Le prime quattro seguono la copertina Hardware (pagine 11–14); la 42 segue la definizione di software (pagina 33). Le 31 slide riprese conservano immagini e disposizione. Nella slide 20 è esplicitato il significato di RAM (Random Access Memory); nella 26 è corretta la definizione delle periferiche di input/output, che devono svolgere entrambe le funzioni. La versione originale di 49 slide rimane invariata.

#### Copertura del syllabus

| Riferimento | Argomento | Slide della seconda versione |
| --- | --- | --- |
| 1.1.1 | Definizione di ICT | 2 |
| 1.1.2 | Servizi Internet, tecnologie mobili e produttività | 3 |
| 1.2.1 | Hardware, tipi di computer e dispositivi | 4, 5, 6, 7, 8, 9, 10 |
| 1.2.2 | CPU, RAM, memoria di massa e prestazioni | 15, 16, 17, 18, 19, 20, 21, 22, 23 |
| 1.2.3 | Periferiche integrate ed esterne | 24, 25, 26, 27, 28 |
| 1.2.4 | Porte di input/output, USB e HDMI | 29, 30 |
| 1.3.1 | Software, sistemi operativi e applicazioni; locale e online | 9, 31, 32, 33, 34, 35, 43 |
| 1.3.2 | Sistemi operativi ed esempi | 35, 36, 37, 38 |
| 1.3.3 | Tipi di applicazioni ed esempi | 35, 39, 40, 41, 42 |
| 1.3.4 | EULA e licenza d’uso | 44 |
| 1.3.5 | Proprietario, open source, trial, shareware e freeware | 45, 46 |
| 1.4.1 | Accensione e accesso sicuro | Escluso su richiesta del docente |
| 1.4.2 | Disconnessione, spegnimento e riavvio | Escluso su richiesta del docente |

#### Verifica e riferimenti

La versione corrente contiene 46 pagine: eliminate le precedenti 47–52 su richiesta del docente, conservando inalterate le prime 46, comprese le cinque slide reinserite da **originali mie** e le correzioni su RAM e periferiche di input/output. La copertura della sezione 1 è ora parziale: restano gli 11 riferimenti da 1.1.1 a 1.3.5; sono esclusi 1.4.1 e 1.4.2. I riferimenti al syllabus e la provenienza delle slide sono annotati anche nei commenti del sorgente, senza aggiungere etichette alle slide proiettate.

Per le nuove spiegazioni su licenze e procedure di Windows sono state consultate fonti primarie:

- [GNU: categorie di software](https://www.gnu.org/philosophy/categories.html), per software proprietario, freeware e shareware.
- [Open Source Initiative: definizione di open source](https://opensource.org/osd), per i diritti concessi dalla licenza.
- [Microsoft: condizioni di licenza software](https://learn.microsoft.com/en-us/legal/information-protection/software-license-terms), come esempio di contratto con l’utente finale.
- [Microsoft: accesso agli account in Windows](https://support.microsoft.com/en-gb/accounts-billing/security/user-account-access-in-windows), per accesso, blocco e disconnessione.
- [Microsoft: spegnimento del computer](https://support.microsoft.com/en-gb/windows/experience/power-battery/shut-down-sleep-or-hibernate-your-pc), per la procedura dal menu Start.

### 2. Desktop, icone e impostazioni: selezione del docente confluita nella versione unificata

La selezione di 8 slide seguente è storica: i suoi sette contenuti sono ora integrati nel solo `src/2 - Desktop, icone e applicazioni.typ`, con priorità ai testi e alle immagini del docente. La copertina è unica. La tabella conserva la numerazione precedente; la mappatura attuale è in `assets/ebook-capitolo-2/fonti.json`.

| Slide | Riferimento | Trattamento |
| --- | --- | --- |
| 1 | — | Copertina nello stile della prima presentazione |
| 2 | 2.1.1, 2.1.2 | Barra di Windows 10 con frecce; identificare solo le icone presenti nello screenshot |
| 3 | 2.2.2 | Breve spiegazione di multitasking e finestre con screenshot, dimostrazione dal vivo |
| 4 | 2.3.2 | Breve spiegazione delle informazioni del computer con screenshot, dimostrazione dal vivo |
| 5 | 2.3.5 | Applicazione bloccata e Gestione attività, con screenshot |
| 6 | 2.3.6 | Installare e disinstallare: accenno per dimostrazione dal vivo |
| 7 | 2.3.7 | Screenshot di Espelli dispositivo e due righe di spiegazione |
| 8 | 2.3.8 | Screenshot di Cattura e annota e scorciatoia Windows + Shift + S |

Nella selezione breve erano esclusi 2.1.3, 2.1.4, 2.2.1, 2.2.3, 2.3.1, 2.3.3 e 2.3.4; la versione unificata conserva anche gli argomenti già presenti nella selezione dell’ebook. Tutti gli screenshot devono essere di Windows 10, senza acquisizioni dal Mac del docente. Sono ammesse immagini da tutorial esterni, anche Aranzulla, verificando che non siano state sostituite con schermate di Windows 11. Le immagini usate, i rispettivi autori e i ritagli sono documentati in `assets/windows10/fonti.json`; i ritagli SVG mantengono intatti i file bitmap originali. Non generare schermate simulate.

Riferimenti per le procedure: [Microsoft, barra delle applicazioni](https://support.microsoft.com/it-it/windows/experience/personalization/customize-the-taskbar-in-windows), [Microsoft, Cattura e annota in Windows 10](https://blogs.windows.com/windowsexperience/2019/04/08/windows-10-tip-snip-sketch/), [Microsoft, rimozione sicura](https://support.microsoft.com/en-us/windows/hardware/safely-remove-hardware-in-windows), [Microsoft, strumenti di supporto e Gestione attività](https://support.microsoft.com/en-us/accessibility/windows/use-a-screen-reader-to-navigate-windows-support-tools).

### 4. Gestione di file

Riprendi il testo e lo stile delle dispense del docente in [intrormatica](https://github.com/federico-mazzini/intrormatica). Usa come fonti principali `src/1-file-cartelle/1-1-file-cartelle.typ`, `1-2-esercizi.typ`, `src/3-bit-byte-dimensioni/3-1-bit-byte-dimensioni.typ` e le parti pertinenti di Hardware e Software. Conserva definizioni, analogie ed esempi scolastici: file come contenitore digitale, struttura ad albero, percorso come indirizzo, cartella Classe 1A, ZIP come copia dei materiali. Adatta il nuovo allo stesso italiano, senza riscrivere inutilmente i testi già pronti.

Gli schemi originali e gli screenshot esterni di Windows 10 sono in `assets/gestione-file/`. La provenienza di ogni slide e la mappatura puntuale al syllabus sono in `assets/gestione-file/fonti.json`. I PDF delle sezioni 1 e 2 restano separati. Mantieni copertina, stile Typst comune, paragrafi brevi e tabelle modificabili. Su richiesta del docente, non includere i laboratori finali né gli approfondimenti su conversione dei formati, indicizzazione, conflitti tra file omonimi, eliminazione fuori dal cestino, limiti degli allegati email o aggiornamento degli ZIP. Conserva le basi su file, nomi ed estensioni necessarie al syllabus.

Selezione aggiornata su indicazione del docente: eliminate le precedenti slide 9, 11, 12, 14, 15, 16 e 19; unite 21–22; screenshot aggiunti alle precedenti 10 e 18; rimosso Blu-ray. La prima selezione aveva copertura parziale. La successiva richiesta del docente autorizza l’aggiunta dei contenuti mancanti dall’ebook, conservando tutte queste 23 slide. Restano esclusi gli approfondimenti indicati sopra. Numerazione precedente all’integrazione:

| Slide | Argomento | Riferimenti |
| --- | --- | --- |
| 1 | Gestione di file | — |
| 2 | Che cos’è un file? — Un contenitore digitale | 4.1.4 |
| 3 | Nome ed estensione — Come riconosciamo un file | 4.1.4 |
| 4 | I tipi di file — Le estensioni più comuni | 4.1.4 |
| 5 | Cartelle e sottocartelle — Organizzare i materiali | 4.1.1, 4.1.6 |
| 6 | L’albero delle cartelle — Un esempio con i materiali della classe | 4.1.1 |
| 7 | Il percorso di un file — Un indirizzo per ritrovarlo | 4.1.1 |
| 8 | Esplora file — Il programma con cui ci muoviamo tra i materiali | 4.1.1, 4.1.3 |
| 9 | Le proprietà — Nome, dimensioni e posizione | 4.1.2 |
| 10 | Rinominare — Cambiare il nome, non il contenuto | 4.1.8 |
| 11 | Selezionare file e cartelle — Uno, alcuni oppure tutti | 4.2.1 |
| 12 | Ordinare i materiali — Nome, dimensione, tipo e data | 4.2.2 |
| 13 | Copiare e spostare in Windows — Selezionare, scegliere il comando, indicare dove | 4.2.3 |
| 14 | Il cestino — Eliminare, ripristinare e svuotare | 4.2.4, 4.2.5 |
| 15 | Dove conserviamo i file? — Supporti e unità di archiviazione | 4.3.1 |
| 16 | Le unità di misura — Byte, KB, MB, GB e TB | 4.3.2 |
| 17 | Lo spazio di archiviazione — Capacità totale, spazio occupato e disponibile | 4.3.2, 4.3.3 |
| 18 | Quanto spazio è rimasto? — Questo PC e le proprietà dell’unità | 4.3.3 |
| 19 | I file ZIP — Più materiali in un unico file | 4.3.4 |
| 20 | Creare uno ZIP — Dalla cartella a un unico file | 4.3.5 |
| 21 | Comprimere in Windows 10 — Creare una cartella compressa | 4.3.5 |
| 22 | Estrarre uno ZIP — Ritrovare i file e le cartelle | 4.3.6 |
| 23 | Estrarre in Windows 10 — Scegliere la cartella di destinazione | 4.3.6 |

Per le procedure sono stati consultati i riferimenti Microsoft su [Esplora file](https://support.microsoft.com/en-us/windows/experience/fileexplorer/file-explorer-in-windows), [ZIP](https://support.microsoft.com/en-us/windows/experience/storage-filemanagement/zip-and-unzip-files), [estensioni](https://support.microsoft.com/it-it/windows/experience/storage-filemanagement/common-file-name-extensions-in-windows) e [ricerca e indicizzazione](https://support.microsoft.com/en-us/windows/experience/performance-optimization/search-indexing-in-windows). Non confondere le procedure di Windows 10 con quelle di Windows 11. La ricerca nel contenuto dipende dalle impostazioni e dal tipo di file; il cestino non raccoglie necessariamente le eliminazioni da unità rimovibili o di rete.

## Pool di domande

- La cartella `domande/` contiene quattro file Markdown: uno per ciascun pacco dei moduli 1, 2, 4 e 5.
- Ogni file contiene 100 domande, suddivise in 50 facili, 25 medie e 25 difficili. Non inserire riferimenti alle slide nelle domande, nelle soluzioni o nelle introduzioni.
- Ogni domanda ha un identificatore stabile (`M1-001`, `M2-001`, `M4-001`, `M5-001`), quattro opzioni A–D e l’indicazione esplicita di scelta singola o risposta multipla. Le soluzioni, con breve spiegazione, sono nella tabella finale.
- Sono presenti 80 domande a scelta singola e 20 a risposta multipla per pacco. Nelle risposte multiple possono esserci due o tre opzioni corrette. Per le scelte singole la posizione corretta è distribuita in modo uniforme tra A, B, C e D.
- Per i futuri Moduli Google, mantenere identificatori, testo, opzioni e chiave di risposta coerenti. I file sono il pool del docente e includono le soluzioni: i moduli per gli studenti andranno costruiti separatamente.
- Le domande seguono gli argomenti effettivamente presenti nei tre pacchi, comprese le selezioni ridotte dei moduli 2 e 4. Non reinserire argomenti esclusi. La difficoltà maggiore deve richiedere collegamenti, valutazione di procedure o situazioni pratiche, non nozioni aggiuntive.
- Prima di consegnare aggiornamenti, controllare conteggi per difficoltà, opzioni uniche, corrispondenza tra tipo e numero di risposte corrette, completezza delle soluzioni e assenza di domande duplicate.

## Script per Moduli Google

- In `apps-script/1_computer_dispositivi/` sono disponibili quattro script `.gs` autonomi, da incollare in Apps Script; non creano moduli nell’account del docente finché non vengono eseguiti.
- Su scelta esplicita del docente, i quiz hanno 8–9 domande per ciascun livello, consentendo ripetizioni tra quiz diversi: distribuzioni 9/8/8, 8/9/8, 8/8/9, 9/8/8 per facili/medie/difficili.
- Ogni quiz ha esattamente 25 domande: 20 singole e 5 multiple, tutte obbligatorie e da un punto. Non aggiungere automaticamente altre domande per nome o classe.
- Ogni script include testi, opzioni, chiavi e spiegazioni del pool. Le funzioni `creaQuizComputer1`–`creaQuizComputer4` possono convivere nello stesso progetto; creano bozze e registrano i link di modifica e compilazione.
- Il pool originale resta la fonte dei testi: se cambia una domanda usata, aggiornare gli script interessati e verificare le chiavi. Non mostrare riferimenti alle slide nei moduli.
- Le proprietà del progetto impediscono duplicati dopo creazioni completate. Conservare i nomi distinti delle chiavi per i quattro quiz. Non sovrascrivere i moduli già creati in una nuova esecuzione.
- Verifica locale: `node --test tests/apps_script_quiz.test.cjs`. I test usano una simulazione delle API; non equivalgono a un’esecuzione reale in Google.

## Modulo 1: revisione grafica PowerPoint

- **Originale:** `ICDL – Modulo 1.pptx`, 43 slide, conservato senza modifiche.
- **Versione rivista:** `ICDL_Modulo_1_grafica_migliorata.pptx`, 78 slide modificabili.

### Modifiche

Sfondo bianco, palette blu e petrolio, carattere Arial e gerarchia uniforme tra titoli, definizioni ed esempi. Formato 16:9 per distribuire meglio i contenuti in proiezione, margini regolari e numerazione progressiva.

Le slide affollate sono state suddivise mantenendo la sequenza degli argomenti. Sono state separate le etichette sovrapposte dei dispositivi, riorganizzati gli schemi e i richiami sulle schermate, riallineate le immagini e divise le tabelle più dense. I testi principali usano prevalentemente 22,5–27 pt; alcune etichette usano 19,5–21 pt. Le immagini mantengono proporzioni e ritagli originali.

Testi, forme, frecce e tabelle sono oggetti PowerPoint modificabili. Le immagini restano elementi separati: nessuna slide è stata appiattita in un’immagine.

### Conservazione e verifica

Confronto dei 403 oggetti di testo didattico e di tutte le celle delle tre tabelle originali: nessun contenuto mancante. Conservati tutti i file immagine originali e tutte le 81 occorrenze; una schermata viene ripetuta per separare i richiami. Le tre tabelle originali sono distribuite in cinque tabelle native.

Esportate in PNG e controllate tutte le 43 slide originali e tutte le slide riviste. Il file finale è stato inoltre reimportato ed esportato nuovamente in 78 immagini per verificare il risultato del `.pptx`. Controlli di struttura, margini, adattamento dei testi e tabelle completati senza anomalie residue rilevate. La verifica non comprende l’apertura in Microsoft PowerPoint.

### Criticità conservate

Alcune immagini originali, in particolare porte, icone e schermate, hanno una risoluzione limitata: sono state conservate senza sostituzioni. Formulazioni, refusi, dati tecnici e riferimenti a software e tecnologie datate rimangono invariati, come richiesto; la revisione dei contenuti è rinviata alla fase successiva.

SHA-256 dell’originale, verificato prima e dopo il lavoro:
`8a4251de32916b45ae5268ff36f1aa0b99abe32eb415b7ad15e5a4103752b683`.

## 2 - Desktop, icone e applicazioni: presentazione unificata

Su richiesta del docente, unificare la precedente selezione breve e quella dall’ebook, dando priorità ai testi e alle immagini del docente quando disponibili. Il sorgente unico è `src/2 - Desktop, icone e applicazioni.typ`; l’output con nome stabile è `dist/2 - Desktop, icone e applicazioni.pdf`. Mantiene il modello della presentazione 2 esistente: 960 × 540 pt, Libertinus Serif, titoli rossi e numerazione progressiva.

Fonte: `ICDL Computer Essentials eBook.pdf` (originale in Download), Mario R. Storchi, © 2020 AICA & Edizioni Manna, capitolo 2 “Desktop, icone, impostazioni”, pp. 23–38 (pagine PDF 24–39). La selezione dall’ebook conteneva 31 slide dopo l’eliminazione delle precedenti 8, 9, 10, 12, 14, 17, 18, 22, 25, 33, 35, 36 e 44. La versione unificata contiene 32 slide. La copertura del capitolo è ora parziale; non reinserire automaticamente i contenuti rimossi. I crediti sono conservati nel sorgente e nel file delle fonti. La selezione dall’ebook aveva già autorizzato anche gli argomenti esclusi dalla presentazione breve. Quest’ultima è ora confluita nella versione unificata: il suo sorgente separato è rimosso. Le immagini originali estratte e la mappatura per slide, con hash della fonte, sono in `assets/ebook-capitolo-2/` e `fonti.json`. I testi sono adattati per la proiezione, senza riproporre come istruzioni attuali i riferimenti obsoleti a Cortana o ai limiti sulle scorciatoie negli esami. Resta l’accenno alla tastiera predefinita.

Compilazione con `bash scripts/build.sh` (Typst 0.15.1); testi misurati in Typst, formato e contatori controllati nel PDF, controllo visivo delle pagine renderizzate. La nuova versione non comporta modifiche automatiche ai pool di domande o ai quiz esistenti.

## 3 - Testi e stampe

Nuova presentazione richiesta dal docente, separata dalle altre: `src/3 - Testi e stampe.typ` → `dist/3 - Testi e stampe.pdf`. Contiene 18 slide (copertina inclusa), con lo stesso stile della presentazione 2. Su richiesta del docente sono state eliminate le precedenti slide 6, 7, 8, 17 e 20: inserimento, righe e paragrafi, selezione del testo, installazione manuale della stampante e stampante predefinita. La copertura è ora parziale: non reinserire automaticamente questi contenuti. Restano editor di testo, apertura e chiusura, copia e spostamento anche fra documenti, screenshot nel documento, salvataggio, installazione e rimozione stampanti, pagina di prova, stampa e coda.

Fonte: Mario R. Storchi, `ICDL Computer Essentials eBook.pdf`, capitolo 3, pp. 39–44 (pagine PDF 40–45), © 2020 AICA & Edizioni Manna. Le nove immagini estratte, senza ridisegno, sono in `assets/ebook-capitolo-3/`; `fonti.json` conserva hash e mappatura per slide. Schermate e programmi sono quelli dell’ambiente del manuale. Non riproporre come istruzioni corrette i refusi sulle scorciatoie Ctrl+F12 e sulla chiusura, né il limite di 256 caratteri per il nome dei file. Crediti conservati qui, nel sorgente e nelle fonti, senza slide finale dedicata.

Compilazione tramite `bash scripts/build.sh` con Typst 0.15.1. Controllare formato, numerazione, testi entro pagina e resa visiva.

## 4. Gestione di file: integrazione del capitolo 4

Su richiesta esplicita del docente, estendere la presentazione esistente senza sostituirla: mantenere integralmente tutte le 23 slide, incluse teoria, esempi e schemi, nello stesso ordine relativo. Le aggiunte vanno dopo le spiegazioni del docente nei punti affini. Sorgente e PDF restano `src/4 - Gestione file.typ` e `dist/4_gestione_file.pdf`, con link pubblico stabile.

La versione integrata contiene 32 slide: 23 originali e 9 nuove, con 6 immagini estratte dall’ebook. Le integrazioni sono icone e anteprime, apertura e navigazione, visualizzazioni, nomi significativi, creazione cartelle, ricerca da Start, ricerca e filtri in Esplora file, caratteri jolly e file recenti. Non duplicare proprietà, selezione, ordinamento, copia e spostamento, cestino, supporti, unità di misura, spazio o ZIP, già trattati. Non aggiungere laboratori o gli approfondimenti esclusi: conversione formati, indicizzazione, omonimi, cancellazione fuori dal cestino, limiti allegati, aggiornamento ZIP e Blu-ray.

Fonte aggiunta: Mario R. Storchi, `ICDL Computer Essentials eBook.pdf`, capitolo 4, pp. 45–58 (pagine PDF 46–59), © 2020 AICA & Edizioni Manna. Crediti, hash e mappatura delle nuove immagini in `assets/ebook-capitolo-4/fonti.json`; mappatura complessiva corrente e numerazione precedente in `assets/gestione-file/fonti.json`. Evitare le inesattezze del manuale su nomi, password condivise, compressione e cestino. La ricerca nel contenuto dipende da impostazioni e formato.

Numerazione corrente:

| Slide | Argomento | Provenienza |
| --- | --- | --- |
| 1 | Gestione di file | Docente, precedente 1 |
| 2 | Che cos’è un file? — Un contenitore digitale | Docente, precedente 2 |
| 3 | Nome ed estensione — Come riconosciamo un file | Docente, precedente 3 |
| 4 | I tipi di file — Le estensioni più comuni | Docente, precedente 4 |
| 5 | Icone e anteprime — Riconoscere i file a colpo d’occhio | Integrazione ebook |
| 6 | Cartelle e sottocartelle — Organizzare i materiali | Docente, precedente 5 |
| 7 | L’albero delle cartelle — Un esempio con i materiali della classe | Docente, precedente 6 |
| 8 | Il percorso di un file — Un indirizzo per ritrovarlo | Docente, precedente 7 |
| 9 | Esplora file — Il programma con cui ci muoviamo tra i materiali | Docente, precedente 8 |
| 10 | Aprire unità, cartelle e file — Muoversi nella struttura gerarchica | Integrazione ebook |
| 11 | Come visualizzare i file — Icone, elenco e dettagli | Integrazione ebook |
| 12 | Le proprietà — Nome, dimensioni e posizione | Docente, precedente 9 |
| 13 | Scegliere nomi significativi — Capire il contenuto senza aprire il file | Integrazione ebook |
| 14 | Creare una cartella — Preparare il posto per i materiali | Integrazione ebook |
| 15 | Rinominare — Cambiare il nome, non il contenuto | Docente, precedente 10 |
| 16 | Cercare un file — Quando non ricordiamo dove si trova | Integrazione ebook |
| 17 | La ricerca in Esplora file — Scegliere dove cercare e filtrare i risultati | Integrazione ebook |
| 18 | I caratteri jolly — Cercare nomi che ricordiamo solo in parte | Integrazione ebook |
| 19 | Ritrovare i file recenti — I documenti usati con un’applicazione | Integrazione ebook |
| 20 | Selezionare file e cartelle — Uno, alcuni oppure tutti | Docente, precedente 11 |
| 21 | Ordinare i materiali — Nome, dimensione, tipo e data | Docente, precedente 12 |
| 22 | Copiare e spostare in Windows — Selezionare, scegliere il comando, indicare dove | Docente, precedente 13 |
| 23 | Il cestino — Eliminare, ripristinare e svuotare | Docente, precedente 14 |
| 24 | Dove conserviamo i file? — Supporti e unità di archiviazione | Docente, precedente 15 |
| 25 | Le unità di misura — Byte, KB, MB, GB e TB | Docente, precedente 16 |
| 26 | Lo spazio di archiviazione — Capacità totale, spazio occupato e disponibile | Docente, precedente 17 |
| 27 | Quanto spazio è rimasto? — Questo PC e le proprietà dell’unità | Docente, precedente 18 |
| 28 | I file ZIP — Più materiali in un unico file | Docente, precedente 19 |
| 29 | Creare uno ZIP — Dalla cartella a un unico file | Docente, precedente 20 |
| 30 | Comprimere in Windows 10 — Creare una cartella compressa | Docente, precedente 21 |
| 31 | Estrarre uno ZIP — Ritrovare i file e le cartelle | Docente, precedente 22 |
| 32 | Estrarre in Windows 10 — Scegliere la cartella di destinazione | Docente, precedente 23 |

Compilazione con `bash scripts/build.sh` e Typst 0.15.1; confronto delle 23 pagine precedenti con quelle mantenute (aggiornato solo il contatore) e controllo visivo delle pagine nuove.

### Unificazione del modulo 2: priorità al materiale del docente

Il solo sorgente `src/2 - Desktop, icone e applicazioni.typ` segue la sequenza della selezione dall’ebook. Le slide 3 (barra annotata), 10 (applicazioni e finestre), 15 (informazioni del computer), 24 (Gestione attività), 30 (espulsione USB) e 32 (Cattura e annota) provengono dalla selezione del docente e conservano tutte le sue sei immagini, senza ridisegni. I dettagli sui pulsanti delle finestre e sul processore sono integrati dall’ebook. La slide 25 è l’introduzione del docente a installazione e disinstallazione; seguono i passaggi illustrati dell’ebook. Evitare ripetizioni delle definizioni, del percorso di disinstallazione e della definizione di screenshot. Le restanti 24 slide seguono l’ebook. Una sola copertina, 32 pagine complessive; testi modificabili, formato e stile invariati.

Il precedente `src/2_desktop_icone_impostazioni.typ` non va ricreato. La build genera `dist/2_desktop_icone_impostazioni.pdf` come copia identica del PDF unificato per conservare il vecchio URL pubblico; README e indice mostrano solo la presentazione unificata. I crediti delle immagini del docente rimangono in `assets/windows10/fonti.json`, con numeri correnti e uso precedente; la mappatura completa e le sostituzioni sono in `assets/ebook-capitolo-2/fonti.json`. Non modificare automaticamente domande o quiz.

Verifica dell’unificazione: build completa con Typst 0.15.1; 32 pagine 960 × 540 pt e contatori 1–32 controllati. Renderizzate tutte le pagine, ispezionate le nove pagine sostituite, aggiunte o ritoccate; nessuna sovrapposizione o testo fuori pagina rilevato. Confronto pixel delle 23 pagine ebook non modificate (escluso il contatore), confronto dei pixel decodificati delle sei immagini del docente e identità binaria del PDF alias completati.

## Rinomina dei sorgenti e pacco 5 — Reti

I sorgenti dei pacchi 1 e 4 sono stati rinominati dal docente in `src/1 - Computer e dispositivi.typ` e `src/4 - Gestione file.typ`. La build produce i PDF con questi nomi e mantiene anche le copie identiche `1_computer_dispositivi.pdf` e `4_gestione_file.pdf`, oltre all’alias già previsto per il pacco 2. L’indice mostra una sola voce per presentazione; il README conserva i vecchi URL pubblici e collega i sorgenti correnti. Non ripristinare i sorgenti con i vecchi nomi.

Il pacco 5 ha un unico sorgente, `src/5 - Reti.typ`, e produce `dist/5 - Reti.pdf`. Fonte: Mario R. Storchi, `ICDL Computer Essentials eBook.pdf` nella radice del repository, capitolo 5 “Reti”, pp. 59–65 (pagine PDF 60–66), © 2020 AICA & Edizioni Manna. Contiene 51 slide, copertina inclusa, con tutti i nove riferimenti da 5.1.1 a 5.2.4: reti, condivisione, LAN/WLAN, client/server, Internet e servizi, intranet/extranet/VPN, velocità e unità di misura, download/upload, connessioni, ISP, offerte, stato e collegamento Wi-Fi.

Le sette immagini didattiche originali sono estratte senza ridisegno o ritaglio in `assets/ebook-capitolo-5/`. `fonti.json` documenta hash, pagine, immagini, riferimenti e mappatura per slide. Il modello riprende i pacchi precedenti: 960 × 540 pt, Libertinus Serif, titoli rossi #c00000, fregio, piè di pagina e numerazione; testi e tabella sono modificabili in Typst. Non è stata consultata né modificata la cartella `mie_slide/`.

Non riproporre le imprecisioni dell’ebook sul Web come interfaccia grafica, sulla VPN necessaria per l’home banking, sui massimi numerici datati delle connessioni, sul satellite prevalentemente monodirezionale o sulla lettura indiscriminata di password e documenti nelle reti aperte. Distinguere la protezione Wi-Fi da HTTPS; il WPS è un pulsante del router, non un controllo presente nella schermata della chiave. Le fonti primarie di verifica sono riportate nel file delle fonti. Le schermate sono quelle Windows 10 del manuale; nessuna schermata simulata o acquisita dal Mac.

Verifica: build di tutti i sei sorgenti con Typst 0.15.1, controllo delle 35 pagine renderizzate, dimensioni e contatori, assenza di testo fuori pagina e identità delle immagini estratte. Pool di domande e script dei quiz non modificati. Nessuna pubblicazione richiesta in questa fase.

### Pacco 5: revisione con immagini ed esempi

Su richiesta del docente, la versione di 29 slide è stata estesa a 35. I numeri indicati nella richiesta si riferivano alla versione precedente; `assets/ebook-capitolo-5/fonti.json` conserva la mappatura. Eliminata la precedente 14 sulla extranet; rimosso WiMAX dalla precedente 22. Non reinserire automaticamente questi contenuti.

Aggiunti schemi nativi modificabili nelle prime sei slide, nelle precedenti 8 e 10, su VPN, velocità, download/upload e satellite. Il confronto FTTC/FTTH segue la velocità effettiva: distinguere fibra fino all’armadio e tratto finale in rame dalla fibra fino a casa, senza promettere velocità garantite. Le precedenti 11 e 12 includono esempi pratici di messaggistica e chiamate/riunioni online. Il satellite è spiegato con antenna, router, abbonamento, scambio bidirezionale e necessità di visuale libera del cielo.

Esempi di provider: TIM e iliad. La tabella delle offerte mostra TIM WiFi Digital e iliad TOP 30 MONDO, con dati dei siti ufficiali consultati il 30 novembre 2026. Conservare la data e verificare di nuovo prezzi e condizioni se vengono aggiornati: sono esempi didattici, non raccomandazioni di acquisto.

Le slide 29–32 illustrano HTTP/HTTPS con screenshot ufficiali Mozilla e Chromium e uno schema modificabile dell’invio di una password in chiaro o cifrata. Spiegare riservatezza, integrità e controllo del certificato; HTTPS non garantisce l’onestà del sito. Il lucchetto è mostrato come esempio Firefox: le versioni recenti dei browser possono usare icone diverse. Non generare interfacce simulate.

La precedente slide 29 si intitola ora “La password del Wi-Fi” (pagina corrente 34); chiarisce che Windows può chiamarla “chiave di sicurezza di rete”. Segue la foto ufficiale del router TP-Link Archer AX21, con dettaglio del pulsante WPS/Wi-Fi e distinzione dal foro Reset. I due ritagli SVG per HTTP e WPS incorporano le bitmap originali intatte; freccia e cerchio sono annotazioni native Typst. Crediti, URL, hash e ritagli sono documentati nel file delle fonti.

Verifica della revisione: tutte le 35 pagine renderizzate e controllate, contatori 1–35 e formato 960 × 540 pt; nessun testo fuori pagina rilevato. Le 11 pagine conservate risultano identiche nei pixel escludendo il contatore; le sette immagini dell’ebook sono conservate. Build completa dei sei sorgenti tramite `bash scripts/build.sh` con Typst 0.15.1. Nessuna consultazione o modifica della cartella `mie_slide/`.

### Pacco 5: immagini web e riferimento narrativo del docente

La revisione successiva mantiene 35 pagine: copertina senza immagine; eliminata la pagina “Condividere le risorse” (precedente 3); la precedente 4 è suddivisa in “La LAN” (corrente 3) e “La WLAN” (corrente 4). Dalla pagina 5 la numerazione rimane invariata. Non ripristinare automaticamente la pagina eliminata o gli schemi nativi rimossi dalle prime sei slide.

Le immagini delle pagine 2–6 sono ora originali reperiti sul web: rete di dispositivi da Bekim Dauti/Packt, LAN domestica da Sceeegt/Wikimedia Commons (CC0), WLAN/access point da TP-Link, richiesta/risposta client-server da Lubaochuan/Wikimedia Commons (CC BY-SA 4.0, credito e link licenza nella slide), LAN e WAN da Cloudflare. Nessuna immagine generata, deformata o ritagliata. Provenienza, URL, hash e numeri delle pagine sono nel file delle fonti.

Su richiesta esplicita del docente, usare `/Users/federicomazzini/Documents/scuola/Materiali miei/internet/Internet.pdf` come riferimento narrativo selettivo, non come elenco di contenuti da importare integralmente. Sono ripresi i passaggi pertinenti su host e LAN, router/ISP e reti interconnesse, client che chiede e server che risponde, Web e ipertesti, rame/fibra e Wi-Fi/rete mobile. Le pagine interessate del pacco corrente sono 2–7, 19, 20 e 23. Hash della fonte, pagine di provenienza e perimetro della selezione sono documentati in `assets/ebook-capitolo-5/fonti.json`. Conservare la distinzione: LAN indica una rete di area limitata, che può usare cavi e/o Wi-Fi; WLAN indica una rete locale senza fili. Il collegamento a Internet è distinto dalla comunicazione interna alla LAN.

Non aggiungere automaticamente statistiche, storia, dettagli di commutazione, indirizzi IP, stack TCP/IP, HTML/URL, cache o cookie del riferimento del docente. Compilazione completa dei sei sorgenti con Typst 0.15.1; le dieci pagine aggiornate sono state renderizzate e controllate. Verificati formato 960 × 540 pt, contatori 1–35 e assenza di testo fuori pagina; le altre 25 pagine risultano identiche nei pixel alla versione precedente. Il PDF di riferimento è rimasto invariato; `mie_slide/` non consultata né modificata.

### Pacco 5: blocco completo client-server e World Wide Web del docente

Su successiva richiesta esplicita, includere tutta la parte client-server e WWW di `Internet.pdf`, con brevi completamenti delle pagine non finite. Questa richiesta supera le precedenti esclusioni automatiche di storia del Web, HTML/URL, browser, cache e cookie. Restano esclusi gli approfondimenti anteriori su commutazione, IP e stack TCP/IP. Non consultare `mie_slide/`: il riferimento è esclusivamente il PDF `Internet.pdf` già indicato dal docente.

La versione corrente contiene 50 pagine. Dopo le prime cinque su reti e Internet, le pagine 6–28 coprono l’intero blocco delle pagine 41–65 del riferimento: definizione e nascita del WWW, prima pagina storica con link, elementi fondamentali, client-server, richiesta/risposta, ipertesti e destinazioni dei link, HTML e un piccolo esempio interpretato, URI/URL e maiuscole, browser, HTTP stateless, HTTPS, cache, cookie, DNS, VPN, motori di ricerca e cloud. Le copertine di raccordo non vengono duplicate; i due accenni DNS sono unificati. La VPN e le quattro spiegazioni HTTPS preesistenti sono ricollocate nel blocco, senza duplicazioni. Seguono gli altri argomenti già presenti. La password del Wi-Fi e il WPS sono ora alle pagine 49 e 50.

Per client-server usare testo e immagine della pagina 47 del docente, sostituendo la precedente figura dal web. La prima pagina Web e lo schema degli ipertesti provengono dalle pagine 43 e 48; è conservata la ripetizione dello schema nella successiva spiegazione dei link, come nel riferimento. Le tre bitmap sono estratte senza ridisegno in `assets/ebook-capitolo-5/docente-*.png`; l’immagine client-server deve includere la maschera alpha del PDF per evitare sfondo nero e perdita delle etichette. Fonte, hash e pagine sono in `fonti.json`; il PDF originale rimane invariato.

Le parti abbozzate sono chiuse con due/tre punti essenziali ed esempi brevi, senza dettagli tecnici. Nell’esempio HTML, codice e risultato restano testo modificabile Typst. Correggere le inesattezze necessarie del riferimento: stateless non implica chiusura della connessione dopo ogni risposta; i cookie di sessione non richiedono il salvataggio della password in chiaro e possono avere impieghi di tracciamento; la cache non coincide con la cronologia. Le verifiche primarie MDN e Cloudflare sono annotate nel file delle fonti.

Verifica: build completa dei sei sorgenti con Typst 0.15.1; renderizzate le 50 pagine, controllate visivamente quelle nuove/modificate; formato 960 × 540 pt, contatori 1–50 e nessun testo fuori pagina. Le 32 pagine conservate, anche se ricollocate, sono identiche nei pixel escludendo il contatore. Controllati hash delle immagini, copertura delle pagine 41–65 e conservazione della trasparenza del grafico client-server. Pool e quiz non modificati.

### Pacco 5: mezzi trasmissivi del docente e rimozione della cache

Su richiesta esplicita, eliminata la pagina 23 della versione di 50 slide (“La cache del browser”). Non reinserirla automaticamente. Sostituite le precedenti 36, 38, 39, 40 e 41, comprese le spiegazioni autonome su FTTC/FTTH e satellite, con testo e immagini delle pagine 11–20 di `Internet.pdf` del docente. Il download/upload (precedente 37) resta integro e precede il nuovo blocco, per non interromperne la sequenza.

La versione corrente ha 51 pagine. Il blocco 36–42 comprende: panoramica dei mezzi via cavo e wireless; doppino con due immagini originali; fibra ottica; Wi-Fi; 4G/5G; soluzioni FTTH/FTTC/ADSL; una sola pagina sui cavi sottomarini. Per i cavi sottomarini sono riassunte le pagine 18–20, con immagine della pagina 18 e link cliccabile a https://map.kmcd.dev/, lo stesso del materiale del docente, verificato. Non aggiungere pagine separate su struttura o posa dei cavi, statistiche datate o le didascalie provvisorie del PDF di riferimento.

Le nove immagini aggiunte sono estratte senza ridisegno, con eventuale maschera alpha, in `assets/ebook-capitolo-5/docente-p*-mezzi-*.png`; fonti, hash, pagine e mappatura sono documentati in `fonti.json`. Le formulazioni evitano promesse assolute di sicurezza o velocità costante via cavo e di inferiorità di ogni wireless. Tutte le altre 44 pagine sono conservate, con il solo contatore aggiornato; fonte originale e cartella `mie_slide/` restano inalterate e quest’ultima non è stata consultata.

Verifica: build completa con Typst 0.15.1, 51 pagine 960 × 540 pt, contatori 1–51, controllo visivo delle sette nuove pagine e nessun testo fuori pagina. Confronto pixel delle 44 pagine mantenute (escluso il contatore), hash delle immagini e del riferimento e collegamento alla mappa nel PDF verificati. Le copie alias dei PDF 1, 2 e 4 sono identiche ai corrispondenti output correnti.

### Pacco 5: classificazione delle reti, pagine 3–5

Su richiesta del docente, modificate soltanto le pagine 3, 4 e 5 della versione di 51 pagine. Titolo comune “Classificazione delle reti”: nella 3 confronto PAN/LAN/MAN/WAN per estensione, nella 4 sottotitolo “LAN e WLAN”, nella 5 sottotitolo “MAN, WAN e Internet”. I titoli delle pagine 4 e 5 sono stati uniformati alla 3 in seguito alle annotazioni sul PDF. Conservare la distinzione tra estensione locale e collegamento senza fili e l’esempio di condivisione nella LAN anche senza Internet.

Usate le quattro illustrazioni dell’infografica IPCisco corrispondente al riferimento allegato, con descrizioni italiane modificabili in Typst. Il JPEG web originale è conservato intatto in `assets/ebook-capitolo-5/classificazione-reti-ipcisco.jpg`; quattro viewport SVG ne mostrano le sole illustrazioni mantenendo le proporzioni. La figura Wi-Fi del docente è riutilizzata nel confronto LAN/WLAN. URL, crediti, viewport, hash e mappature aggiornati in `fonti.json`; credito IPCisco nelle slide. Nessuna consultazione della cartella `mie_slide/`.

Verifica: tutti i sei sorgenti ricompilati con `bash scripts/build.sh`, Typst 0.15.1. Controllo visivo delle tre pagine aggiornate; 51 pagine, formato 960 × 540 pt, contatori e testi entro pagina verificati. Le altre 48 pagine sono identiche nei pixel, compreso il contatore. La successiva correzione dei titoli modifica soltanto le pagine 4 e 5. Hash delle immagini e del PDF di riferimento verificati.

### Pacco 5: copertina e introduzione al WWW

Su richiesta successiva, la pagina 6 contiene soltanto “Il World Wide Web” centrato nella pagina, con fregio e contatore comuni. Eliminati gli altri testi della precedente 6. La pagina 7 unisce la definizione indicata dal docente (“Il World Wide Web, o WWW, è un insieme di documenti e risorse distribuiti in tutto il mondo, identificati da un indirizzo e collegati tra loro.”) ai quattro punti integrali della precedente pagina 8 su client-server, ipertesti/HTML, indirizzi e HTTP/HTTPS. “La nascita del Web” è conservata e spostata dalla 7 alla 8. Totale invariato: 51 pagine. Mappatura e numero di utilizzo dell’immagine storica aggiornati in `assets/ebook-capitolo-5/fonti.json`.

Verifica: ricompilati tutti i sei sorgenti tramite `bash scripts/build.sh`; controllo visivo delle pagine 6–8, formato, contatori, testo entro pagina e presenza integrale della frase e dei quattro punti. Le altre 48 pagine sono identiche nei pixel; la pagina storica spostata è identica escludendo il contatore.

### Pacco 5: selezione ridotta e URL

La versione corrente contiene 47 pagine. Su richiesta esplicita del docente, eliminate le pagine 10 (“Aprire una pagina Web”), 12 (“Dove può portare un link?”) e 18 (“HTTP e la memoria delle richieste”) della precedente versione di 51 pagine. Accorpate le precedenti 15 e 16 nella pagina corrente 13, “Gli URL”: definizione generale dell’indirizzo di una risorsa, cenno a protocollo/sito/percorso, utilizzo dalla barra degli indirizzi o da un link e attenzione alle maiuscole nel percorso. Rimossi URI, tabella di scomposizione ed esempi dettagliati. Non reinserire automaticamente gli argomenti eliminati o il dettaglio sugli URI.

Numerazione e mappatura delle immagini aggiornate in `assets/ebook-capitolo-5/fonti.json`; le immagini dei contenuti conservati restano invariate. Verifica: build completa dei sei sorgenti con Typst 0.15.1; controllo visivo della nuova pagina 13, formato 960 × 540 pt, contatori 1–47, eliminazioni e assenza di URI nel PDF e di testo fuori pagina. Tutte le altre 46 pagine sono identiche nei pixel alla corrispondente pagina precedente, escluso il contatore.

### Pacco 5: selezione corrente di 42 pagine

Su richiesta del docente, eliminate dalla precedente versione di 47 pagine le slide 20 (“Il DNS”), 22 (“I motori di ricerca”), 23 (“Il cloud”), 24 (“La posta elettronica”) e 27 (“Il VoIP”). Non reinserirle automaticamente. Le altre pagine restano nello stesso ordine relativo; la numerazione corrente è 1–42. Sorgente e URL del PDF restano invariati. Mappatura delle pagine e degli utilizzi delle immagini aggiornata in `assets/ebook-capitolo-5/fonti.json`.

Verifica: ricompilati tutti i sei sorgenti con `bash scripts/build.sh`, Typst 0.15.1. Le 42 pagine conservate sono identiche nei pixel alle corrispondenti pagine precedenti, escluso il contatore. Controllati visivamente i raccordi alle nuove pagine 20 e 23; verificati eliminazioni, titoli, immagini, formato 960 × 540 pt, contatori 1–42 e assenza di testo fuori pagina. Alias dei PDF 1, 2 e 4 identici agli output correnti.

### Build e pubblicazione: soltanto i cinque capitoli

Su richiesta esplicita del docente, `bash scripts/build.sh` compila soltanto i cinque sorgenti numerati `src/1 - *.typ`–`src/5 - *.typ`, con Typst 0.15.1 e `--root .`. Prima di aggiornare gli output verifica che siano presenti cinque capitoli e che tutte le compilazioni riescano; rimuove quindi da `dist/` i PDF precedenti e genera soltanto i cinque PDF correnti e l’indice. Il sorgente `src/originali mie.typ` resta conservato e invariato, ma non viene compilato né pubblicato. Non vengono più generate copie alias: questa richiesta supera le precedenti indicazioni sugli alias e sulla pubblicazione degli originali. README e indice usano i nomi attuali dei cinque sorgenti anche per i PDF. `dist/` resta esclusa da Git.

Verifica locale: esattamente cinque PDF, con 46, 32, 18, 32 e 42 pagine rispettivamente; tutti nel formato 960 × 540 pt. Controllati i cinque link dell’indice e quelli del README, l’assenza di PDF aggiuntivi, la sintassi dello script e `git diff --check`.

### Pacco 5: mezzi trasmissivi prima del WWW

Su richiesta del docente, spostate le slide 27–34 della versione di 42 pagine alle pagine 6–13, nello stesso ordine: mezzi trasmissivi, doppino, fibra ottica, Wi-Fi, 4G/5G, soluzioni per la casa, cavi sottomarini e provider Internet. La copertina WWW passa alla pagina 14. Contenuti invariati, numerazione e mappatura delle immagini aggiornate.

Verifica: build dei cinque capitoli con Typst 0.15.1 tramite `bash scripts/build.sh`; confronto integrale dei blocchi del sorgente prima e dopo lo spostamento, esclusi i commenti di numerazione; controllo visivo delle pagine 6–14 e dei contatori, nessuna sovrapposizione o contenuto fuori pagina rilevato. Totale invariato: 42 slide.

### Pacco 5: immagine della pagina 2

Su richiesta del docente, pagina 2 usa `assets/ebook-capitolo-5/rete-immagine-docente.png`, allegata nella chat del 1 dicembre 2026, intatta e senza ritagli. Eliminato il paragrafo riferito alla vecchia immagine, compresa la definizione di switch; conservate le definizioni di rete e host. Fonti e hash aggiornati. Build completa dei cinque capitoli con Typst 0.15.1 e controllo visivo della pagina 2 completati: contatore 2/42, testi e immagine entro pagina, nessuna sovrapposizione.

### Pacco 5: collegamenti alle mappe

Su richiesta del docente, pagina 2 include il link a https://www.opte.org/the-internet e pagina 12 usa https://www.submarinecablemap.com/ per i cavi sottomarini. Build dei cinque capitoli con Typst 0.15.1 e controllo visivo delle pagine 2 e 12 completati; totale 42 pagine.

### Pacco 5: selezione di 38 pagine

Su richiesta del docente dell’8 dicembre 2026, eliminate le pagine 24, 25, 26 e 30 della versione di 42 pagine: “Perché HTTPS protegge i dati”, “Una password su HTTP”, “Che cosa garantisce HTTPS” e “La messaggistica istantanea”. Non reinserirle automaticamente. Le altre slide restano integre e nello stesso ordine; numerazione e mappatura delle immagini aggiornate. Totale corrente: 38 pagine.

Verifica: build dei cinque capitoli con Typst 0.15.1 tramite `bash scripts/build.sh`; confronto integrale dei 38 blocchi conservati (esclusa la numerazione nei commenti), controllo visivo dei raccordi alle pagine 23–24 e 26–27 e dei contatori  su 38 pagine. Nessuna sovrapposizione rilevata.

### Pacco 5: testo sui cavi sottomarini

Pagina 12 aggiornata secondo le tre annotazioni del docente: “solitamente il viaggio dei dati prosegue”, collegamenti tra parti lontane del mondo tramite fibra sui fondali marini, eliminata la frase dopo il link alla mappa. Immagine e link conservati. Build completa dei cinque capitoli con Typst 0.15.1 e controllo visivo della pagina 12 completati, senza sovrapposizioni o contenuti fuori pagina; totale invariato di 38 pagine.

### Pacco 5: pagina 15 senza il punto sugli indirizzi

Su richiesta del docente, rimosso dalla pagina 15 il punto elenco “Gli indirizzi, come gli URL: identificano le risorse e indicano come raggiungerle”. Restano la definizione di WWW e i tre punti su client-server, ipertesti/HTML e HTTP/HTTPS. Build dei cinque capitoli con Typst 0.15.1 e controllo visivo della pagina completati; totale invariato di 38 pagine.

### Pacco 5: revisione della pagina 17

Su richiesta del docente, la spiegazione usa “Questo meccanismo prende il nome di request-response”; eliminata la frase sul server acceso e raggiungibile. Build dei cinque capitoli con Typst 0.15.1 e controllo visivo della pagina 17 completati: testi entro pagina, nessuna sovrapposizione, totale invariato di 38 pagine.

### Pacco 5: revisione della pagina 18

Su richiesta del docente, sostituito il paragrafo sulla lettura non lineare con “Nell’immagine viene rappresentato un esempio di navigazione degli ipertesti, che tipicamente non è lineare e non segue uno specifico ordine”. Eliminata la frase finale sulle pagine del WWW generalmente ipertesti. Build dei cinque capitoli con Typst 0.15.1 e controllo visivo della pagina 18 completati: testi entro pagina, nessuna sovrapposizione, 38 pagine totali.

### Pacco 5: definizione HTML a pagina 19

Su richiesta del docente, la definizione ora specifica “la struttura e il contenuto testuale e grafico di una pagina web”. Build dei cinque capitoli con Typst 0.15.1 e controllo visivo della pagina 19 completati, senza sovrapposizioni o testo fuori pagina; totale invariato di 38 pagine.

### Pacco 5: markup e esempio HTML, pagine 19–20

Su richiesta del docente, pagina 19 spiega in modo semplice markup/marcatura, tag, organizzazione e ruolo dei contenuti, interpretazione del browser e distinzione dalla programmazione; conservati titoli, paragrafi, immagini, link, liste e tabelle. A pagina 20 eliminata la frase finale “Le etichette descrivono le parti; il browser mostra il contenuto”. Build dei cinque capitoli con Typst 0.15.1 e controllo visivo di entrambe le pagine completati: testi entro pagina, nessuna sovrapposizione, 38 pagine totali.

### Pacco 5: URL e IP a pagina 21

Su richiesta esplicita del docente, aggiunti esempio di URL e spiegazione delle tre parti (protocollo, nome del sito, percorso). Introdotto brevemente l’indirizzo IP numerico e il nome del sito come nickname tradotto nell’IP; distinto dall’URL completo che indica anche la risorsa. Questa richiesta supera la precedente esclusione del dettaglio sugli URL per questa slide. Conservati uso della barra/link e attenzione alle maiuscole nel percorso. Build dei cinque capitoli con Typst 0.15.1 e controllo visivo della pagina 21 completati: testo entro pagina, nessuna sovrapposizione, 38 pagine totali.

### Pacco 5: nuova pagina sul motore di ricerca

Su richiesta esplicita del docente, aggiunta pagina 23 dopo il browser: definizione semplice del motore di ricerca, parole chiave, catalogo di pagine e risultati. Spostata qui la frase di confronto tra browser e motore di ricerca, rimossa da pagina 22. Usato screenshot reale della homepage Google acquisito l’8 dicembre 2026, senza interfaccia del sistema operativo, conservato in `assets/ebook-capitolo-5/google-home-2026.jpg`; fonte e hash in `fonti.json`. Questa richiesta supera la precedente esclusione dei motori di ricerca. Numerazione e mappatura delle immagini aggiornate: 39 pagine.

Verifica: build dei cinque capitoli con Typst 0.15.1, controllo visivo delle pagine 22–24, contatori e unicità della frase spostata; nessun contenuto fuori pagina o sovrapposizione rilevato.

### Pacco 5: semplificazioni HTML e nuova pagina IP

Su richiesta del docente, pagina 19 elimina “o di marcatura” e il confronto con la programmazione; il finale usa “possiamo quindi rappresentare il testo come” con gli esempi conservati. La spiegazione di IP e nomi dei siti è separata dalla pagina 21 nella nuova pagina 22. Nome del sito paragonato a nickname, breve cenno al DNS, esempio google.com → 64.233.184.138 verificato tramite https://dns.google/resolve?name=google.com&type=A l’8 dicembre 2026; precisato che è uno degli IP e può cambiare. Evitare l’equivalenza tra URL completo e IP o tra singola risorsa e IP. La richiesta autorizza questo cenno al DNS. Numerazione e fonti aggiornate: 40 pagine.

Build dei cinque capitoli con Typst 0.15.1 e controllo visivo delle pagine 19, 21 e 22 completati; nessuna sovrapposizione o contenuto fuori pagina, mappatura 1–40 verificata.

### Pacco 5: pagine 21–22 semplici, solo URL

Su richiesta del docente, conservate due pagine con poche scritte e forma impersonale: pagina 21 definisce URL, server/risorsa e apertura dalla barra o da un link; pagina 22 presenta https://it.wikipedia.org/wiki/Internet e le tre parti protocollo, server, pagina. Eliminati IP e DNS da queste slide; non ripristinarli automaticamente. Collegamento Wikipedia reale verificato. Build dei cinque capitoli con Typst 0.15.1 e controllo visivo di entrambe le pagine completati, senza sovrapposizioni o contenuti fuori pagina. Totale invariato: 40 pagine.

### Pacco 5: eliminazioni successive delle pagine 24 e 27

Su richiesta del docente, eliminata pagina 24 (“Il motore di ricerca”) dalla versione di 40 pagine; dalla successiva versione di 39 pagine eliminata pagina 27 (“L’indirizzo e-mail”). Non reinserirle automaticamente. Numerazione e mappatura delle immagini aggiornate: totale corrente 38 pagine. Build dei cinque capitoli con Typst 0.15.1 e controllo visivo dei raccordi 23–24 dopo il primo taglio e 26–27 dopo il secondo completati, senza sovrapposizioni o contenuti fuori pagina.

### Pacco 5: eliminata la velocità effettiva

Su richiesta del docente, eliminata pagina 29 (“La velocità effettiva”) della versione di 38 pagine. Non reinserirla automaticamente. Le altre slide restano nello stesso ordine; numerazione e mappatura delle immagini aggiornate. Totale corrente: 37 pagine. Build dei cinque capitoli con Typst 0.15.1 e controllo visivo del raccordo 28–29 completati, senza sovrapposizioni o contenuti fuori pagina; mappatura 1–37 verificata.

### Pacco 5: immagini degli abbonamenti e rimozione icone Wi-Fi

Su richiesta del docente, eliminata frase sulla tariffa flat da pagina 30; pagina 31 sostituisce la tabella con screenshot reali delle offerte TIM WiFi Digital e iliad TOP 30 MONDO, acquisiti dai siti ufficiali l’8 dicembre 2026. Ritagli conservati in `offerta-tim-2026.jpg` e `offerta-iliad-2026.jpg`, con fonti e hash in `fonti.json`. Eliminata pagina 32 “Le icone della rete wireless” della versione di 37 pagine; non reinserirla automaticamente. Numerazione aggiornata, totale 36 pagine.

Build dei cinque capitoli con Typst 0.15.1 e controllo visivo delle pagine 30–32 completati; nessuna sovrapposizione o contenuto fuori pagina, mappatura 1–36 verificata.

### Pacco 5: eliminata rete protetta e rete aperta

Su richiesta del docente, eliminata pagina 33 “Rete protetta e rete aperta” dalla versione di 36 pagine. Non reinserirla automaticamente. Numerazione e mappatura delle immagini aggiornate: 35 pagine. Build dei cinque capitoli con Typst 0.15.1 e controllo visivo del raccordo 32–33 completati, senza sovrapposizioni o contenuti fuori pagina; mappatura 1–35 verificata.

### Pacco 5: nota rimossa da pagina 31

Su richiesta del docente, eliminata dalla pagina 31 la nota con fonti, data delle immagini e condizioni delle offerte. Provenienza e data rimangono in `assets/ebook-capitolo-5/fonti.json`. Build dei cinque capitoli con Typst 0.15.1 e controllo visivo della pagina completati, senza sovrapposizioni o contenuti fuori pagina. Totale invariato: 35 pagine.

### Pacco 5: Wi-Fi in Windows e WPS semplificati

Su richiesta del docente, unite le precedenti pagine 33 e 34 in “Il Wi-Fi in Windows”, con entrambi gli screenshot originali e soltanto due brevi indicazioni: scegliere rete/Connetti, inserire password/Avanti. La pagina WPS passa a 34 e conserva immagini, ingrandimento e annotazioni; il testo spiega soltanto che WPS permette il collegamento al Wi-Fi senza digitare la password. Eliminati i paragrafi aggiuntivi, compreso “Nella foto”. Totale 34 pagine, mappatura aggiornata. Build dei cinque capitoli con Typst 0.15.1 e controllo visivo delle pagine 33–34 completati, senza sovrapposizioni o contenuti fuori pagina.

### Pacco 5: eliminata la pagina sulle reti disponibili

Su richiesta del docente, eliminata pagina 32 “Le reti disponibili” dalla versione di 34 pagine. Non reinserirla automaticamente. “Il Wi-Fi in Windows” e WPS passano rispettivamente alle pagine 32 e 33. Numerazione e mappatura delle immagini aggiornate: 33 pagine. Build dei cinque capitoli con Typst 0.15.1 e controllo visivo delle due pagine finali completati, senza sovrapposizioni o contenuti fuori pagina; mappatura 1–33 verificata.

## Pool di domande del pacco 5 — Reti

Creato `domande/5_reti.md` sulla selezione corrente di 33 pagine: 100 domande con ID stabili M5-001–M5-100, 50 facili, 25 medie e 25 difficili; 80 scelte singole e 20 risposte multiple con due o tre opzioni corrette. Ogni domanda ha quattro opzioni e la soluzione con breve spiegazione nella tabella finale. Le singole distribuiscono la risposta corretta esattamente 20 volte per ciascuna lettera A–D. Formato e stile seguono gli altri pool.

Contenuti limitati agli argomenti conservati: reti e classificazione, mezzi trasmissivi, tecnologie di accesso, provider, Web e client-server, ipertesti e HTML, URL, browser, HTTP/HTTPS nel browser, cookie, VPN, intranet, velocità e unità, download/upload, confronto offerte, connessione Wi-Fi in Windows e WPS. Non reinserire IP, DNS, motori di ricerca, cache, posta elettronica, messaggistica, VoIP, extranet o approfondimenti rimossi. Nessuna domanda chiede di memorizzare prezzi commerciali; i confronti economici usano scenari dichiarati. Le difficili richiedono collegamenti e valutazione di situazioni, senza nozioni aggiuntive.

Verificati conteggi per livello e tipo, ID consecutivi e unici, quattro opzioni distinte, numero di risposte coerente con il tipo, 100 soluzioni complete e distribuzione delle chiavi. Riesame editoriale di formulazioni simili: nessuna domanda duplicata; le coppie segnalate dal confronto testuale riguardano concetti diversi (Internet/intranet e HTML/WPS). README aggiornato con il modulo 5 tra i pool. Nessuna modifica automatica ai quiz o creazione di moduli online.

## 6 - Sicurezza e benessere

Il sorgente `src/6 - Sicurezza e benessere.typ` contiene 16 slide, copertina inclusa, nello stile del capitolo 5. Copre nove riferimenti della sezione 6 del syllabus. Su richiesta del docente sono esclusi il backup (6.1.3) e la scansione antivirus (6.2.3). La teoria e le buone pratiche sono riscritte a partire da fonti tecniche primarie e presentate in forma indipendente da prodotti e sistemi operativi. L’ebook di Mario R. Storchi, `ICDL Computer Essentials eBook.pdf` (© 2020 AICA & Edizioni Manna), è la fonte dello schema della postazione, estratto senza ritagli né ridisegno. La slide 8 usa il caso documentato di Signal Plus Messenger. Crediti, mappatura e riferimenti tecnici per slide in `assets/ebook-capitolo-6/fonti.json`.

Su richiesta del docente, rimossi il sottotitolo della copertina, la precedente slide «Proteggere i dati» e «Il backup». La slide «Gli aggiornamenti» spiega in forma impersonale perché aggiornare un PC o un telefono anche se funziona bene. La slide 11 «Dispositivi elettronici e salute al video terminale» apre la sezione sul benessere prima di «Pause e illuminazione».

Le slide 6 e 7 distinguono modalità di diffusione e obiettivi del malware e presentano i casi Melissa e WannaCry.

Su successiva richiesta del docente, le slide 33–37 del file originale `ICDL – Modulo 1.pptx` sono integrate nelle pagine 12–16. Il riferimento alle pause del D.Lgs. 81/2008 è circoscritto al lavoro al videoterminale disciplinato dalla norma. Le indicazioni di accessibilità sono formulate per funzione.

Compilare l’anteprima locale con Typst 0.15.1 tramite `bash scripts/build.sh --capitolo-6`. Il PDF è in `tmp/anteprime/6 - Sicurezza e benessere.pdf`. La build per GitHub Pages continua a compilare i cinque capitoli pubblicati in `dist/`.

## Revisione critica del pool Reti e Apps Script

Prima di generare gli script, su richiesta del docente, riviste 87 domande del pool `domande/5_reti.md`, mantenendo tutti gli ID e la distribuzione 50/25/25, 80 singole e 20 multiple. Sostituiti distrattori assurdi o estranei con errori di comprensione pertinenti; riviste tutte le 25 difficili con confronti e vincoli su rete locale/Internet, mezzi, direzioni dei trasferimenti, URL, HTML, autorizzazioni e offerte. Rimossi quesiti meramente mnemonici su sigla WWW e autore del Web, sostituendoli con significato e obiettivo del Web. Tag HTML racchiusi in backtick per impedirne l’interpretazione come markup nel file Markdown. Nessun contenuto escluso reintrodotto.

In `apps-script/5_reti/` creati quattro script autonomi, funzioni `creaQuizReti1`–`creaQuizReti4`, sul modello dei quiz Computer. Distribuzioni facili/medie/difficili 9/8/8, 8/9/8, 8/8/9, 9/8/8. Ogni quiz contiene 20 singole e 5 multiple, tutte obbligatorie e da un punto, senza anagrafica aggiuntiva. Usate 84 domande diverse, con 16 ripetizioni tra quiz diversi e nessuna all’interno del singolo quiz. Preservare testi, opzioni, chiavi e spiegazioni del pool; rimossi soltanto i backtick tipografici nel titolo mostrato da Forms.

Chiavi `icdl_reti_quiz_1_v1`–`icdl_reti_quiz_4_v1` distinte, lock e protezione dai duplicati conservati; creazione in bozza ed esecuzione soltanto manuale in Google. Documentazione in `apps-script/5_reti/README.md`. Verifica: `node --test tests/apps_script_reti.test.cjs`, sei test locali passati, compresi confronto integrale al pool, convivenza degli otto script, punteggi, feedback, idempotenza, errori e interruzioni. Verificati nuovamente tutti i 100 quesiti: conteggi, opzioni uniche, chiavi, soluzioni e distribuzione 20 per lettera nelle singole. Non eseguiti gli script nell’account Google.
