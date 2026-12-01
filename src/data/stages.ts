import diagramImg from '../assets/gallery/diagram.jpg';
import hpActionImg from '../assets/gallery/hp_action.jpg';
import lenovoOpenImg from '../assets/gallery/lenovo_open.jpg';
import schematicImg from '../assets/gallery/schematic.jpg';
import tv2OpenImg from '../assets/gallery/tv2_open.jpg';
import tvOpenImg from '../assets/gallery/tv_open.jpg';
import type { IconName } from '../components/Icon';

export type StageId = 'reparalotodo' | 'sistematica' | 'overtime';

export interface StagePhase {
  periodLabel: string;
  title: string;
  summary: string;
  highlights: string[];
}

export interface StageInfo {
  id: StageId;
  order: string;
  company: string;
  role: string;
  period: string;
  location: string;
  badge?: string;
  sector: string;
  icon: IconName;
  tagline: string;
  overview: string[];
  activities: string[];
  phases?: StagePhase[];
  hardSkills: string[];
  softSkills: string[];
  mentors?: { label: string; value: string }[];
  challengeTitle: string;
  challengeText: string;
  referenceUrl?: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  width: number;
  height: number;
  title: string;
  caption: string;
  alt: string;
}

export const STUDENT_PROFILE = {
  name: 'Haseeb Saif',
  track: 'Informatica e Telecomunicazioni',
  classes: '4BIA → 5^BIA',
  title: 'Percorso FSL / PCTO 2026',
  subtitle:
    'Tre esperienze formative tra Spagna e Italia: dalla diagnostica hardware allo sviluppo Full-Stack fino all’e-commerce internazionale.',
};

export const STAGES: StageInfo[] = [
  {
    id: 'reparalotodo',
    order: '01',
    company: 'Reparalotodo',
    role: 'Tecnico Riparazione Elettronica & Diagnosi Hardware',
    period: '8 gennaio 2026 – 7 febbraio 2026',
    location: 'Santiago de Compostela, Galizia, Spagna',
    badge: 'Prima Esperienza',
    sector: 'Riparazione Elettronica · Hardware Diagnostics',
    icon: 'wrench',
    tagline:
      'Un mese in laboratorio su dispositivi reali dei clienti: teardown, diagnostica su schede e configurazione di sistemi.',
    overview: [
      'Reparalotodo è un laboratorio di riparazione elettronica a Santiago de Compostela. Ho lavorato a contatto con i tecnici su smartphone, tablet, laptop, televisori e console appartenenti a clienti reali.',
      'Oltre agli interventi hardware al banco, ho supportato il negozio nella configurazione di PC completi, stampanti, telecamere di sorveglianza e sistemi di sicurezza.',
    ],
    activities: [
      'Full teardown e pulizia approfondita di PS5 con aria compressa',
      'Sostituzione schermi su iPad e televisori; cambio tastiere su laptop',
      'Sostituzione flat flex e battery board su Samsung S21',
      'Diagnosi guasti su TV con studio degli schemi power supply board (PSU) e main board',
      'Configurazione sistema di sicurezza (sensori, allarme, telecomando) e telecamere su TV',
      'Configurazione completa di PC e stampanti, prime prove di saldatura e utilizzo gestionale Sattpv',
    ],
    hardSkills: [
      'Hardware Teardown',
      'Component Replacement',
      'Hardware Diagnostics',
      'Device Setup',
      'Basic Soldering',
      'Sattpv',
    ],
    softSkills: [
      'Teamwork',
      'Adattabilità culturale',
      'Problem Solving',
      'Autonomia',
      'Puntualità',
      'Iniziativa',
    ],
    challengeTitle: 'Adattamento al lavoro reale',
    challengeText:
      'Passare dal laboratorio scolastico alla responsabilità su dispositivi di clienti in un contesto linguistico nuovo mi ha insegnato precisione, metodo e collaborazione immediata con il team.',
    referenceUrl: 'https://note-d.github.io/website/',
  },
  {
    id: 'sistematica',
    order: '02',
    company: 'Sistematica',
    role: 'Junior Web & Full-Stack Developer Intern',
    period: '3 giugno 2026 – 18 giugno 2026',
    location: 'Terni, Italia',
    badge: 'Software Engineering',
    sector: 'Full-Stack Web Development',
    icon: 'code',
    tagline:
      'Percorso intensivo dai fondamenti HTML/CSS/JS fino a React con TypeScript, REST API, Google Maps e backend Java Spring Boot.',
    overview: [
      'Presso Sistematica a Terni ho seguito un percorso progressivo di sviluppo web moderno, passando rapidamente dalla manipolazione del DOM fino all’architettura a componenti e all’integrazione con un server backend.',
      'Affiancato dal team aziendale, ho affrontato problemi concreti di responsive layout, programmazione asincrona, gestione di dati tipizzati e comunicazione client-server.',
    ],
    activities: [
      'Creazione di interfacce responsive adattive con media query e rilevamento dispositivo (mobile-detect)',
      'Programmazione asincrona in JavaScript (Promises, async/await, callbacks, map/forEach)',
      'Sviluppo di applicazioni modulari in React & TypeScript (useState, useEffect, Props, Interfaces)',
      'Gestione del routing client-side (react-router-dom) e controlli su elementi opzionali',
      'Integrazione di Google Maps e navigator.geolocation per il rilevamento della posizione',
      'Configurazione Spring Tool Suite 4 e collegamento Tomcat/Spring Boot (GET, POST, PUT) con React',
    ],
    phases: [
      {
        periodLabel: '03 – 05 Giugno',
        title: 'Web Foundations & Responsive UI',
        summary:
          'HTML, CSS e JavaScript event handling; studio di REST API, sub-directory vs subdomain e tabelle responsive tra landscape e portrait.',
        highlights: ['DOM Events', 'Media Queries', 'mobile-detect'],
      },
      {
        periodLabel: '08 – 09 Giugno',
        title: 'Async JS & Architettura Client-Server',
        summary:
          'Promises, async/await e comunicazione tra pagine HTML tramite JSON e ID, comprendendo i ruoli di Frontend, Backend e Database.',
        highlights: ['Promises & async/await', 'JSON Data Flow', 'Frontend / Backend'],
      },
      {
        periodLabel: '10 – 17 Giugno',
        title: 'React, TypeScript, REST API & Maps',
        summary:
          'Componenti .tsx, state & effects, interfaces, routing, chiamate GET/POST, gestione valori opzionali e integrazione Google Maps con Geolocation.',
        highlights: ['React + TSX', 'REST API GET/POST', 'Google Maps API'],
      },
      {
        periodLabel: '18 Giugno',
        title: 'Java Spring Boot & Full-Stack Link',
        summary:
          'Setup di Spring Tool Suite 4 in VS Code, creazione di Java Model, endpoint GET/POST/PUT su Tomcat e connessione diretta con l’app React.',
        highlights: ['Spring Boot', 'Java Model', 'Tomcat Integration'],
      },
    ],
    hardSkills: [
      'React & TypeScript',
      'HTML5 / CSS3 / ES6+',
      'REST API & JSON',
      'react-router-dom',
      'Google Maps & Geolocation',
      'Java Spring Boot',
    ],
    softSkills: [
      'Analisi del codice',
      'Apprendimento rapido',
      'Debugging logico',
      'Confronto tecnico',
      'Problem Solving',
    ],
    mentors: [{ label: 'Team di riferimento', value: 'Raffaela, Matteo De Bonis, Iacopo Proietti' }],
    challengeTitle: 'Dal codice statico al Full-Stack',
    challengeText:
      'La sfida principale è stata padroneggiare il flusso logico dei dati: dal binding tra HTML/JS e JSON fino alla tipizzazione con TypeScript, evitando errori undefined e collegando React al server Spring Boot.',
  },
  {
    id: 'overtime',
    order: '03',
    company: 'Overtime',
    role: 'Frontend & E-Commerce Technical Support',
    period: '13 luglio 2026 – 10 ottobre 2026',
    location: 'Siviglia, Spagna',
    badge: 'Erasmus+ Experience',
    sector: 'Antiquariato & Collezionismo · Digital Platforms',
    icon: 'globe',
    tagline:
      'Esperienza Erasmus+ a Siviglia nel team Frontend e supporto tecnico, tra gestione cataloghi, aste online e piattaforme web.',
    overview: [
      'Durante il percorso Erasmus+ a Siviglia sono stato inserito in Overtime, azienda attiva nel settore dell’antiquariato e del collezionismo con vendita online tramite sito web e aste digitali.',
      'Lavorando nel team di sviluppo Frontend e assistenza tecnica, ho gestito l’aggiornamento del catalogo e partecipato alla migrazione e modifica della nuova piattaforma aziendale.',
    ],
    activities: [
      'Pulizia e miglioramento del catalogo: rimozione articoli duplicati e già venduti per mantenerlo coerente',
      'Inserimento nuovi prodotti sul sito con descrizione completa, fotografie e prezzo',
      'Studio approfondito della piattaforma spagnola Hooba e successiva gestione e modifica del nuovo sito',
      'Supporto operativo sull’ecosistema WordPress e sulle aste online tramite Bidspirit',
    ],
    hardSkills: ['WordPress', 'Hooba Platform', 'Bidspirit', 'Catalog Management', 'Frontend Support'],
    softSkills: [
      'Lingua Spagnola',
      'Resilienza',
      'Lavoro in Team',
      'Responsabilità',
      'Rispetto delle scadenze',
    ],
    mentors: [
      { label: 'Tutor Aziendale', value: 'Juan Mattias' },
      { label: 'Tutor Scolastico', value: 'Laura Ridolfi' },
    ],
    challengeTitle: 'La barriera linguistica trasformata in risorsa',
    challengeText:
      'Lavorare in un ambiente in cui si parlava esclusivamente spagnolo è stata la sfida iniziale più grande. Con impegno quotidiano e il supporto del datore di lavoro ho imparato rapidamente la lingua, riuscendo a collaborare con sicurezza.',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'tv-open',
    src: tvOpenImg,
    width: 600,
    height: 800,
    title: 'TV LG · Smontaggio completo',
    caption: 'Apertura scocca posteriore e ispezione dei moduli interni su televisore LG.',
    alt: 'Interno di un televisore LG aperto sul banco da lavoro durante la fase di smontaggio completo e diagnosi',
  },
  {
    id: 'lenovo-open',
    src: lenovoOpenImg,
    width: 600,
    height: 800,
    title: 'Laptop Lenovo · Scheda madre e ventola',
    caption: 'Analisi del sistema di raffreddamento, ventola e motherboard su portatile Lenovo.',
    alt: 'Laptop Lenovo aperto con vista su scheda madre, dissipatore e ventola interna durante intervento tecnico',
  },
  {
    id: 'hp-action',
    src: hpActionImg,
    width: 600,
    height: 800,
    title: 'Laptop HP · Rimozione scheda',
    caption: 'Smontaggio progressivo e scollegamento dei connettori flat su notebook HP.',
    alt: 'Laptop HP parzialmente smontato con rimozione della scheda interna e dei collegamenti hardware',
  },
  {
    id: 'tv2-open',
    src: tv2OpenImg,
    width: 800,
    height: 600,
    title: 'Secondo TV · Schede interne',
    caption: 'Confronto tra scheda di alimentazione (PSU), T-Con e main board su TV.',
    alt: 'Vista frontale delle schede interne di un secondo televisore aperto sul banco di laboratorio',
  },
  {
    id: 'schematic',
    src: schematicImg,
    width: 600,
    height: 800,
    title: 'Schema a mano · Sony KDL PSU',
    caption: 'Appunti e tracciamento tensioni sullo schema della power supply board Sony KDL.',
    alt: 'Schema elettrico disegnato a mano su foglio relativo alla power supply board di un televisore Sony KDL',
  },
  {
    id: 'diagram',
    src: diagramImg,
    width: 800,
    height: 600,
    title: 'Diagramma · Stand, Main Board e PSU',
    caption: 'Mappatura dei collegamenti tra supporto, scheda principale e alimentazione.',
    alt: 'Diagramma tecnico annotato che illustra i collegamenti tra stand, main board e unità PSU del televisore',
  },
];

export const CONCLUSIONS = {
  reflectionTitle: 'Bilancio Formativo',
  reflections: [
    'Nel corso del 2026 ho vissuto tre contesti lavorativi completamente diversi tra loro: dalla riparazione hardware a Santiago de Compostela, allo sviluppo Full-Stack a Terni, fino all’esperienza Erasmus+ nel settore e-commerce a Siviglia.',
    'Ogni stage ha aggiunto un tassello concreto: la manualità e il rigore diagnostico al banco, la logica del codice moderno tra React, TypeScript e Spring Boot, e la capacità di adattarmi a lingue, team e ritmi aziendali reali.',
  ],
  futureTitle: 'Prospettive Future',
  futureText:
    'Queste esperienze hanno confermato la mia strada dopo il diploma: iscrivermi a un corso di laurea in Informatica. Cerco un percorso legato alla scrittura del codice, capace di unire solidità teorica, sviluppo software concreto e stimoli sempre nuovi.',
};
