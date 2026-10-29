// Italian is the source language. Every other locale must satisfy the same shape.
export const it = {
  meta: {
    title: 'Tempĕro – Giovanna Calderoni',
    description:
      'Neuroscienze, musica e ricerca: attività musicali per il benessere, consulenza per artisti e DJ, preparazione mentale nello sport, ambienti sonori ed eventi. Giovanna Calderoni.',
  },
  skipLink: 'Vai al contenuto',
  brand: { name: 'Tempĕro', glyph: 'ĕ', prefix: 'Temp', suffix: 'ro' },
  language: { label: 'Lingua', current: 'Lingua corrente' },
  displayBar: {
    label: 'Lettura facilitata',
    menu: 'Menu',
    largeText: 'Testo grande',
    moreSpace: 'Più spazio',
    atkinsonFont: 'Font Atkinson',
    ruler: 'Righello',
    menuNavLabel: 'Menu delle sezioni',
  },
  nav: {
    label: 'Sezioni della pagina',
    items: [
      { id: 'percorsi', label: 'Cosa faccio', menuLabel: 'Percorsi' },
      { id: 'come-lavoro', label: 'Come lavoro', menuLabel: 'Come lavoro' },
      { id: 'chi-sono', label: 'Chi sono', menuLabel: 'Chi sono' },
      { id: 'esperienze', label: 'Esperienze', menuLabel: 'Esperienze' },
      { id: 'formazione', label: 'Formazione', menuLabel: 'Formazione' },
      { id: 'nome', label: 'Il nome', menuLabel: 'Il nome' },
      { id: 'contatti', label: 'Contatti', menuLabel: 'Contatti' },
    ],
  },
  accordion: { open: 'Apri', close: 'Chiudi' },
  services: {
    eyebrow: 'Cosa faccio',
    title: 'Quattro ambiti, un solo filo: la musica',
    items: [
      {
        title: 'Musica e benessere',
        summary: 'Attività musicali per anziani, persone con Parkinson o afasia, bambini e bebè.',
        intro:
          'Con la qualifica di musicoterapeuta in formazione, propongo attività musicali in collaborazione con le altre figure professionali coinvolte.',
        blocks: [
          {
            heading: 'Persone anziane e fragilità',
            text: 'La musica offre occasioni di partecipazione, espressione e condivisione, nel rispetto delle caratteristiche e dei tempi di ciascuno.',
          },
          {
            heading: 'Persone con Parkinson',
            text: "Il ritmo e l'esperienza musicale diventano strumenti da esplorare in percorsi personalizzati.",
          },
          {
            heading: 'Afasia e difficoltà neurologiche',
            text: 'Quando comunicare con le parole diventa difficile, la musica offre altre possibilità di espressione, ascolto e relazione.',
          },
          {
            heading: 'Bebè e bambini',
            text: 'Gioco sonoro, ritmo e creatività, con attività adatte all\'età. I progetti dedicati ai bebè sono in fase di progettazione.',
          },
        ],
        nested: {
          meta: 'Con la qualifica di musicoterapeuta in formazione',
          title: "Che cos'è la musicoterapia?",
          paragraphs: [
            'La musicoterapia utilizza la musica e gli elementi sonori all\'interno di un percorso pensato in relazione alle caratteristiche e ai bisogni della persona.',
            'Attraverso l\'ascolto, il ritmo, la voce e gli strumenti musicali è possibile sperimentare nuove modalità di espressione, comunicazione e relazione, anche quando le parole non bastano o risultano difficili.',
          ],
          listIntro: 'Le attività possono includere:',
          list: [
            'incontri individuali o di gruppo, in base al contesto e alle esigenze delle persone;',
            'ascolto musicale, per esplorare suoni, sensazioni e vissuti interiori;',
            'improvvisazione musicale e sonora, con la voce e gli strumenti;',
            'attività ritmiche, per sperimentare ritmo, sequenze e movimento;',
            'esperienze musicali condivise, per creare occasioni di ascolto e partecipazione;',
            'creazione di ambienti sonori, con strumenti, ascolto e tecnologie elettroniche.',
          ],
          closing:
            'Non è necessario saper suonare: ogni persona può avvicinarsi alla musica partendo dalle proprie possibilità, dai propri interessi e dal proprio modo di sentire.',
        },
      },
      {
        title: 'Artisti e DJ',
        summary: 'Consulenza, mental coaching, lezioni di DJing e produzione.',
        blocks: [
          {
            heading: 'Consulenza e affiancamento',
            text: 'Consulenze individuali e supporto nei processi creativi e nello sviluppo dei progetti artistici, anche direttamente negli studi di produzione.',
          },
          {
            heading: 'Lezioni di DJing e produzione',
            text: 'Tecniche di mixaggio, uso delle attrezzature DJ e produzione di musica elettronica, in percorsi individuali.',
          },
          {
            heading: 'Workshop: DJing, neuroscienze e musicoterapia',
            text: 'La consolle diventa uno spazio di ascolto e sperimentazione.',
          },
        ],
      },
      {
        title: 'Sport',
        summary: 'Preparazione mentale e psicologia dello sport.',
        blocks: [
          {
            heading: 'Mental coaching',
            text: 'Percorsi legati a obiettivi, risorse personali e consapevolezza della prestazione, con la musica quando è utile.',
          },
          {
            heading: 'Esperienza sul campo',
            text: "Tirocinio in ambito natatorio con squadre agonistiche di diverse fasce d'età, dai bambini agli adulti e ai master.",
          },
        ],
      },
      {
        title: 'Ambienti sonori ed eventi',
        summary: 'Workshop, DJ set, esperienze immersive e performance.',
        blocks: [
          {
            heading: 'Ambienti sonori',
            text: 'Con la musica elettronica creo spazi di ascolto e meditazione, anche in forma di esperienza dal vivo.',
          },
          {
            heading: 'Esperienza immersiva',
            text: "Poesia, meditazione, olfatto e musica elettronica si incontrano in un'unica esperienza.",
          },
          { heading: 'DJ set', text: 'La pista diventa uno spazio di incontro.' },
          {
            heading: 'Performance ibrida',
            text: 'Una meditazione guidata che attraversa frequenze e BPM, dalla quiete al movimento.',
          },
        ],
      },
    ],
    outro:
      'Progetto anche interventi su misura per associazioni, strutture, scuole e accademie, anche per bandi e iniziative sociali.',
  },
  approach: {
    eyebrow: 'Come lavoro',
    title: 'Quattro parole, un solo percorso',
    values: [
      {
        title: 'Ascolto',
        text: "Ogni percorso nasce dall'ascolto. Le domande aprono nuove possibilità e aiutano ciascuno a trovare risposte autentiche. L'ascolto è il primo gesto creativo.",
      },
      {
        title: 'Tempo',
        text: 'Ogni trasformazione ha il proprio ritmo. Lentezza, silenzio e riposo creano lo spazio in cui possono emergere nuove possibilità.',
      },
      {
        title: 'Trasformazione',
        text: 'Ogni persona possiede la capacità di evolvere. Trasformarsi significa ritrovare il proprio modo autentico di esprimersi.',
      },
      {
        title: 'Relazione',
        text: "La creatività cresce nell'incontro. Persone, linguaggi ed esperienze si intrecciano e generano idee che prendono forma insieme.",
      },
    ],
    stepsTitle: 'Come funziona un percorso',
    steps: [
      {
        label: 'Primo passo',
        title: "L'incontro",
        text: 'Un colloquio iniziale per conoscerci e ascoltare ciò che porti. Ciò che condividi è già parte del processo creativo: il Patto Tempĕro mette per iscritto ascolto, riservatezza e cura del lavoro di tutti.',
      },
      {
        label: 'Secondo passo',
        title: 'Il tuo percorso',
        text: 'Dal nostro incontro nasce una proposta su misura: da dove partiamo, gli obiettivi, il numero indicativo di incontri e le modalità.',
      },
      {
        label: 'Terzo passo',
        title: 'Il cammino insieme',
        text: 'Incontri, materiali personalizzati, esercizi, restituzioni e supporto. Il percorso resta aperto a evolvere insieme alla persona che lo attraversa.',
      },
    ],
    outro:
      'Cosa mi aspetto da te: curiosità, continuità, disponibilità all\'ascolto e tempo dedicato al percorso.',
  },
  invite: {
    title: 'Hai un progetto, un luogo o un evento in mente?',
    text: 'Raccontamelo: costruiamo insieme il primo passo.',
    cta: 'Scrivimi',
  },
  about: {
    eyebrow: 'Chi sono',
    title: 'Dove neuroscienze, musica e ricerca si incontrano',
    paragraphs: [
      'Sono Giovanna Calderoni: dottoressa in Neuroscienze e Neuropsicologia, DJ, produttrice di musica elettronica e musicoterapeuta in formazione.',
      "Oggi approfondisco le pratiche sonore e musicali dei contesti rave e il loro legame con gli stati di coscienza non ordinari. È un'area di studio e di ricerca, che porto avanti accanto al lavoro artistico e applicativo.",
    ],
    facts: [
      { title: 'Neuroscienze e neuropsicologia', note: 'Il metodo e lo sguardo' },
      { title: 'Musicoterapia', note: 'In formazione' },
      { title: 'DJing e produzione musicale', note: 'La pratica artistica' },
      { title: 'Antropologia, psicologia, sport, arte', note: 'Le altre direzioni del percorso' },
    ],
  },
  experience: {
    eyebrow: 'Esperienze',
    title: 'Progetti, ricerca e lavoro sul campo',
    intro: 'Una selezione dei lavori più recenti e del percorso professionale. Apri una voce per leggerla.',
    recentTitle: 'Progetti recenti',
    recent: [
      {
        meta: '2026 · Pubblicazione',
        title: 'The Conscious DJ: Science-Based Techniques for Peak Performance',
        paragraphs: [
          'Volume pubblicato su Amazon Kindle, scritto con Giorgia Angiuli, Alessandra Castelluccia, Davide Aruanno e Stefania Marasciulo.',
          'Temi: neuroscienze, psicologia della performance, mental skills training e alte prestazioni per DJ e artisti dal vivo.',
        ],
      },
      {
        meta: '2026 · Workshop al festival "Stop all\'Ansia"',
        title: 'Djing & The Brain',
        paragraphs: [
          'Un workshop per esplorare come la musica può cambiare la percezione di sé, unendo ricerca scientifica e antropologia. Il suono diventa non solo intrattenimento, ma uno strumento di consapevolezza e trasformazione.',
        ],
      },
      {
        meta: '2026 · Talk al festival "Intrecci"',
        title: 'Ascoltarsi: lavoro, mente e connessioni',
        paragraphs: [
          'Un talk su salute mentale, benessere e creatività. Si parte da una domanda: che impatto ha la salute mentale sul lavoro oggi? Tra burnout e fragilità invisibili, si esplora cosa significa, e cosa costa, trascurare se stessi.',
          'Si parla anche di come i suoni e il rumore influenzano la nostra vita e il nostro lavoro.',
        ],
      },
      {
        meta: '2026 · Progetto',
        title: 'Soundscape per Mamme e Bebè in piscina',
        paragraphs: [
          'Creazione di ambienti sonori marini: con sistemi di produzione elettronica nascono melodie e suoni di ambienti acquatici che accompagnano il corso "Mamme e Bebè" per l\'acquaticità dei neonati.',
        ],
      },
    ],
    researchTitle: 'Ricerca e ambienti sonori',
    research: [
      {
        meta: 'In corso · Ricerca in neuropsicologia e musicoterapia',
        title: 'Stati di coscienza non ordinari nei rave',
        paragraphs: [
          "Un'area di studio e di approfondimento sulle pratiche sonore e musicali degli eventi di musica elettronica e sugli stati di coscienza non ordinari che possono emergere.",
          'Il disegno di ricerca analizza la semiotica delle persone attraverso la letteratura neuroscientifica, psicologica, musicoterapica e antropologica.',
        ],
      },
      {
        meta: '2025 · Tesi di laurea',
        title: 'Musica come neurodoping nello sport',
        paragraphs: [
          'Il rapporto tra musica e prestazione sportiva è il tema della tesi di laurea in Neuroscienze e Neuropsicologia all\'Università di Torino.',
          'Un punto di incontro tra neuroscienze, neuropsicologia, interesse per la musica e applicazione delle conoscenze scientifiche al contesto sportivo.',
        ],
      },
      {
        meta: 'Ricerca sonora · Produzione musicale',
        title: "Ambienti sonori ed esperienze d'ascolto",
        paragraphs: [
          "Attraverso la produzione di musica elettronica esploro il suono come mezzo espressivo e come strumento per costruire esperienze d'ascolto, nate anche dall'interesse per la relazione tra musica, pensieri, stati emotivi e vissuto soggettivo.",
          "Il lavoro comprende ricerca sonora, composizione e esperienze musicali legate alla meditazione e all'esplorazione della dimensione interiore.",
        ],
        linksIntro: 'Da ascoltare su SoundCloud:',
        links: [
          { id: 'meditation', label: 'Meditazione e ascolto consapevole' },
          { id: 'emotions', label: 'Esplorazione emotiva' },
          { id: 'inner', label: 'Pensieri e dimensione interiore' },
        ],
      },
    ],
    careerTitle: 'Percorso professionale',
    career: [
      {
        period: 'Gennaio 2026 – gennaio 2027',
        title: 'Tirocinio in psicologia',
        place: 'Istituto Adler, Cuneo',
        text: "Osservazione psicologica e attività di supporto, a contatto con l'approccio adleriano e le pratiche di psicologia applicata.",
      },
      {
        period: 'Settembre – dicembre 2026',
        title: 'Ricerca su musicoterapia e riabilitazione neurologica',
        place: 'Pianezza (TO)',
        text: "Contributo ad attività di ricerca sull'impatto della musicoterapia nella riabilitazione neurologica e nell'attività fisica adattata (AFA).",
      },
      {
        period: 'Marzo – giugno 2026',
        title: 'Tirocinio di musicoterapia, riabilitazione neurologica',
        place: 'Bra (CN)',
        text: 'Partecipazione a interventi riabilitativi basati sulla musica con due gruppi di persone con Parkinson, a supporto di attività terapeutiche per le funzioni cognitive, emotive e motorie.',
      },
      {
        period: 'Da dicembre 2024',
        title: 'Musicoterapia e afasia',
        place: 'Associazione A.L.Ice, Fossano (CN)',
        text: 'Supporto a programmi riabilitativi con interventi di musicoterapia per persone con afasia. Progetto con anziani che unisce improvvisazione e musica elettronica in un contesto di riabilitazione del cammino.',
      },
      {
        period: 'Da 2024',
        title: 'DJ educator',
        text: 'Insegnamento a adulti e bambini, progettazione di programmi formativi, coaching alla performance e mentoring creativo.',
      },
      {
        period: 'Febbraio – luglio 2024',
        title: 'Istruttrice DJ e coordinatrice di corsi',
        text: 'Corsi di formazione DJ e coordinamento delle attività didattiche e dei corsi di DJing e produzione.',
      },
      {
        period: 'Da 2023',
        title: 'Consulente per il benessere mentale di artisti di musica elettronica',
        text: 'In collaborazione con Giorgia Angiuli.',
      },
      {
        period: 'Tirocinio',
        title: 'Tirocinio in ambito natatorio',
        text: "Esperienza con squadre agonistiche di diverse fasce d'età, dai bambini agli adulti e ai master.",
      },
      {
        period: 'Da 2023',
        title: 'Fondatrice di Tempĕro',
        text: 'Una pratica interdisciplinare che unisce neuroscienze, psicologia, musica, consapevolezza del corpo e processi creativi, per accompagnare consapevolezza di sé, regolazione emotiva e crescita personale con approcci mente-corpo.',
      },
    ],
  },
  education: {
    eyebrow: 'Formazione',
    title: 'Studi, specializzazioni e certificazioni',
    studiesTitle: 'Percorso di studi',
    studies: [
      { period: '2023 – 2025', title: 'Laurea in Neuroscienze e Neuropsicologia', place: 'Università di Torino' },
      { period: 'Dal 2023', title: 'Corso di formazione in Musicoterapia', place: 'A.P.I.M., Torino' },
      {
        period: '2023',
        title: 'NLP Practitioner (Programmazione Neuro-Linguistica)',
        place: 'Firenze',
      },
      { period: '2022', title: 'Certificazione professionale DJ', place: 'Italian DJ Academy, Torino' },
      { period: '2022', title: 'Master in Psicologia dello Sport', place: 'C.I.S.S.P.A.T., Padova' },
      { period: '2021', title: 'Certificazione Personal Trainer' },
      { period: '2018 – 2022', title: 'Scienze e Tecniche Psicologiche', place: 'Università di Urbino' },
    ],
    certificationsTitle: 'Certificazioni',
    certifications: [
      'Istruttrice di nuoto',
      'Apnea (Freediving), livello 1, FIPSAS',
      'Scuba Diving, livello 1',
      'Primo soccorso, Croce Rossa Italiana',
      'Programma imprenditoriale, Contamination Lab',
      'Borsa di lavoro Erasmus+, Londra',
    ],
    thesesTitle: 'Tesi',
    theses: [
      'Attività fisica, plasticità cerebrale e malattia di Parkinson',
      'Musica come neurodoping nello sport (2025): una revisione neuroscientifica, antropologica, neuropsicologica e PNEI',
    ],
    toolsTitle: 'Strumenti e lingue',
    tools:
      'Rekordbox, Serato, Virtual DJ, Ableton, giradischi. Italiano madrelingua; inglese e spagnolo a livello B1.',
  },
  name: {
    eyebrow: 'Il nome',
    title: 'Temprare, dal latino: armonizzare, bilanciare, rafforzare',
    paragraphs: [
      'Il nome Tempĕro si ispira al verbo latino temprare. Significa creare le condizioni perché qualcosa possa rivelarsi.',
      'La ĕ breve è un segno del tempo: una pausa, una sospensione, un respiro tra due suoni.',
      'Ogni percorso accompagna la persona verso il proprio centro, favorendo una relazione autentica con sé stessa, con la propria creatività e con il proprio modo di stare nel mondo.',
    ],
  },
  contact: {
    eyebrow: 'Contatti',
    title: 'Creiamo insieme lo spazio giusto',
    paragraphs: [
      'Raccontami il tuo progetto, il tuo contesto o il tuo evento. Ti rispondo per costruire insieme il primo passo.',
      'Sono disponibile a costruire collaborazioni con associazioni, centri diurni, RSA, strutture riabilitative, scuole, accademie e professionisti interessati a integrare la musica nei propri progetti.',
    ],
    form: {
      name: 'Nome e cognome',
      email: 'Email',
      message: 'Raccontami di cosa hai bisogno',
      privacy: "Ho letto l'informativa sulla privacy e acconsento al trattamento dei miei dati per essere ricontattato.",
      submit: 'Invia il messaggio',
      honeypot: 'Non compilare questo campo se sei una persona',
      sending: 'Invio in corso',
      success: 'Messaggio inviato. Grazie per avermi scritto.',
      error: 'Invio non riuscito. Riprova tra qualche minuto oppure scrivimi su Instagram.',
    },
    followText: 'Puoi anche ascoltarmi e seguirmi qui:',
  },
  footer: { tagline: '© Tempĕro · Giovanna Calderoni · Neuroscienze, musica, ricerca' },
  notFound: {
    title: 'Pagina non trovata',
    text: 'L\'indirizzo che hai aperto non esiste o è stato spostato.',
    back: 'Torna alla home',
  },
};

export type Dictionary = typeof it;
