import { useEffect } from 'react';

export type Language = 'en' | 'it';

const STORAGE_KEY = 'vpc-language';

export function readStoredLanguage(): Language {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'en' || stored === 'it') return stored;
    const browser = (navigator.language || '').toLowerCase();
    return browser.startsWith('it') ? 'it' : 'en';
  } catch {
    return 'en';
  }
}

function storeLanguage(language: Language) {
  try {
    window.localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // Storage can be unavailable (private mode, blocked site data); the UI still works.
  }
}

/**
 * English UI string -> Italian. Keys must match the rendered text exactly
 * (after trimming surrounding whitespace). Dataset content (artwork notes,
 * region names, survey codes) is intentionally not translated.
 */
const IT: Record<string, string> = {
  // Header & global
  'PreserVenice is a non-profit organization devoted to the preservation and restoration of public art in Venice, Italy.':
    'PreserVenice è un’organizzazione senza scopo di lucro dedicata alla conservazione e al restauro dell’arte pubblica a Venezia.',
  'PreserVenice Website': 'Sito PreserVenice',
  About: 'Chi siamo',
  'Search statues, monuments, reliefs, or GIS coordinates...': 'Cerca statue, monumenti, rilievi o coordinate GIS...',
  'Search Venetian artworks and GIS coordinates': 'Cerca opere veneziane e coordinate GIS',
  'Filter Options': 'Opzioni filtro',
  'Filter by Sestiere, Type, Attributes': 'Filtra per sestiere, tipo e attributi',
  'Interactive GIS Map': 'Mappa GIS interattiva',
  'PreserVenice Explore home': 'Home di PreserVenice',
  Statues: 'Statue',
  Monuments: 'Monumenti',
  Reliefs: 'Rilievi',
  Surveys: 'Rilievi sul campo',
  'Surveys / 3D Scans': 'Rilievi / Scansioni 3D',
  '3D Scans': 'Scansioni 3D',
  All: 'Tutti',
  Statue: 'Statua',
  Relief: 'Rilievo',
  Monument: 'Monumento',
  'Loading...': 'Caricamento...',
  Search: 'Cerca',
  'Something went wrong': 'Qualcosa è andato storto',
  'Reload PreserVenice': 'Ricarica PreserVenice',
  'Google Maps Platform quota reached. If you are the app owner, visit': 'Quota di Google Maps Platform raggiunta. Se gestisci l’app, visita il',
  'maps developer site': 'sito per sviluppatori di Maps',
  'for instructions to update your account.': 'per le istruzioni su come aggiornare il tuo account.',

  // Bottom navigation
  'Primary navigation': 'Navigazione principale',
  Explore: 'Esplora',
  Collection: 'Collezione',
  Lens: 'Lens',
  Routes: 'Itinerari',
  Support: 'Sostieni',
  Settings: 'Impostazioni',

  // Explore
  'Explore Venice’s monuments': 'Esplora i monumenti di Venezia',
  'Artwork of the Day': 'Opera del giorno',
  'DAILY GIS FOCUS': 'FOCUS GIS DEL GIORNO',
  Enlarge: 'Ingrandisci',
  'Enlarge artwork photo': 'Ingrandisci la foto dell’opera',
  'In Route': 'Nell’itinerario',
  'Add to Route': 'Aggiungi all’itinerario',
  'View Details': 'Vedi dettagli',
  'NARRATIVE EXPEDITIONS': 'PERCORSI NARRATIVI',
  'Popular Curated Trails': 'Percorsi curati più popolari',
  'Explore Route': 'Esplora il percorso',
  'Scroll trails left': 'Scorri i percorsi a sinistra',
  'Scroll trails right': 'Scorri i percorsi a destra',
  'Offline Vector Mode': 'Modalità vettoriale offline',
  'GIS Radar': 'Radar GIS',
  'Launch GIS': 'Apri GIS',
  Scan: 'Scansiona',
  'Retry Match': 'Riprova',
  'Quick Navigation': 'Navigazione rapida',
  'SPATIAL TOOLSET': 'STRUMENTI SPAZIALI',
  'Venice Statues': 'Statue di Venezia',
  'Stone Bas-Reliefs': 'Bassorilievi in pietra',
  'Venice GIS Map': 'Mappa GIS di Venezia',

  // Collection
  'PRESERVENICE VENICE SURVEY123 ARCHIVE': 'ARCHIVIO SURVEY123 DI PRESERVENICE',
  'Venice Heritage Collection': 'Collezione del patrimonio veneziano',
  'GIS Map': 'Mappa GIS',
  'Donate to Collection': 'Dona alla collezione',
  Inspect: 'Esamina',
  'No Matching Survey123 Artworks': 'Nessuna opera Survey123 corrispondente',
  Route: 'Itinerario',
  'View Record': 'Vedi scheda',
  'Search by monument code, artwork ID, region, field notes, or GUID...': 'Cerca per codice monumento, ID opera, zona, note di campo o GUID...',
  'Search artworks in collection': 'Cerca opere nella collezione',
  'Filter Parameters': 'Parametri di filtro',
  'Open catalog filter parameters': 'Apri i filtri del catalogo',
  'Clear region filter': 'Rimuovi filtro zona',

  // Filter modal
  'Filter Venice Survey123 Catalog': 'Filtra il catalogo Survey123 di Venezia',
  'Survey123 Artwork Type': 'Tipo di opera Survey123',
  'Only show artworks with recorded Survey123 general notes': 'Mostra solo opere con note generali Survey123',
  'Only show multi-photo records (2+ attachments)': 'Mostra solo schede con più foto (2+ allegati)',
  'Only show records with 3D model captured': 'Mostra solo schede con modello 3D',
  'Reset Filters': 'Azzera filtri',
  'Apply Filters': 'Applica filtri',
  'Close filters': 'Chiudi filtri',

  // Field survey
  'Citizen GIS Survey': 'Rilievo GIS dei cittadini',
  'CITIZEN GIS SURVEY': 'RILIEVO GIS DEI CITTADINI',
  'Log outdoor Venetian heritage into the GIS database': 'Registra il patrimonio veneziano all’aperto nel database GIS',
  'Field Survey Entry Recorded!': 'Rilievo registrato!',
  '1. Artwork Image': '1. Immagine dell’opera',
  'Photo or field snapshot': 'Foto o scatto sul campo',
  'Change Photo': 'Cambia foto',
  'Tap to capture or upload artwork photo': 'Tocca per scattare o caricare una foto dell’opera',
  'Supports camera capture and image uploads': 'Supporta fotocamera e caricamento immagini',
  '2. Location': '2. Posizione',
  'Auto-records current device GPS location': 'Registra automaticamente la posizione GPS del dispositivo',
  '3. Artwork Type': '3. Tipo di opera',
  '4. Additional Notes': '4. Note aggiuntive',
  Cancel: 'Annulla',
  'Close survey': 'Chiudi rilievo',
  'Remove image': 'Rimuovi immagine',
  'Refresh GPS location': 'Aggiorna posizione GPS',
  'Artwork subject, number of pieces, more refined location data, historical details, etc.':
    'Soggetto dell’opera, numero di pezzi, posizione più precisa, dettagli storici, ecc.',

  // GIS map
  'PreserVenice GIS Cartography': 'Cartografia GIS di PreserVenice',
  'ACTIVE ROUTE:': 'ITINERARIO ATTIVO:',
  Prev: 'Prec.',
  Next: 'Succ.',
  NEXT: 'SUCC.',
  Clear: 'Cancella',
  'Retry GPS': 'Riprova GPS',
  'Region:': 'Zona:',
  'Take Route Photo': 'Scatta una foto del percorso',
  'Enable GPS to begin turn-by-turn walking directions': 'Attiva il GPS per avviare le indicazioni a piedi',
  'Enable GPS Navigation': 'Attiva navigazione GPS',
  'Walking directions unavailable': 'Indicazioni a piedi non disponibili',
  'Retry Pedestrian Route': 'Riprova percorso pedonale',
  'View Art Piece': 'Vedi opera',
  'Walk Here from My Location': 'Raggiungi a piedi dalla mia posizione',
  'Close Map': 'Chiudi mappa',
  'Previous stop': 'Tappa precedente',
  'Advance to next art piece': 'Vai all’opera successiva',
  'Stop GPS location tracking': 'Interrompi tracciamento GPS',
  'Your GPS Location': 'La tua posizione GPS',
  Retry: 'Riprova',

  // Lightbox
  'Tap outside image or press Close to return': 'Tocca fuori dall’immagine o premi Chiudi per tornare',
  'Close enlarged image': 'Chiudi immagine ingrandita',
  'Previous photo': 'Foto precedente',
  'Next photo': 'Foto successiva',

  // Lens
  'VENICE SURVEY123 VISUAL INDEX': 'INDICE VISIVO SURVEY123 DI VENEZIA',
  'PreserVenice Lens': 'PreserVenice Lens',
  'Take a photo or choose from your library to match Venice statues, reliefs, and monuments':
    'Scatta una foto o scegline una dalla galleria per riconoscere statue, rilievi e monumenti di Venezia',
  'Help Catalogue Venetian Heritage': 'Aiuta a catalogare il patrimonio veneziano',
  'Try Another Photo': 'Prova un’altra foto',
  'Take Photo': 'Scatta foto',
  'Retry Live View': 'Riprova la fotocamera',
  'Matching Against Venice Index...': 'Confronto con l’indice di Venezia...',
  'Comparing visual geometry and stonework across indexed Survey123 artwork records.':
    'Confronto di forme e lavorazione della pietra con le opere Survey123 indicizzate.',
  'Photo Library': 'Galleria foto',
  'Flip Camera': 'Cambia fotocamera',
  'Visual Match Identified': 'Corrispondenza visiva trovata',
  'Query Photo': 'Foto inviata',
  'Survey123 Match': 'Corrispondenza Survey123',
  'Visual Recognition Evidence': 'Elementi del riconoscimento visivo',
  'Survey123 General Notes': 'Note generali Survey123',
  'View Survey123 Record': 'Vedi scheda Survey123',
  'Locate on GIS Map': 'Mostra sulla mappa GIS',
  'Scan Another Artwork': 'Analizza un’altra opera',
  'Scan another artwork': 'Analizza un’altra opera',
  'Capture photo': 'Scatta foto',
  'Close notice': 'Chiudi avviso',
  'Dataset Info': 'Info dataset',
  'Records Loaded:': 'Schede caricate:',
  'Reference Photos:': 'Foto di riferimento:',
  'Click to enlarge query photo': 'Clicca per ingrandire la foto inviata',
  'Click to enlarge artwork photo': 'Clicca per ingrandire la foto dell’opera',

  // Monument detail
  'Survey123 Overview': 'Panoramica Survey123',
  'ArcGIS Record Metadata': 'Metadati della scheda ArcGIS',
  'ArcGIS Survey123 Source Record': 'Scheda sorgente ArcGIS Survey123',
  'Artwork Type': 'Tipo di opera',
  '3D Model Captured': 'Modello 3D acquisito',
  'Creation Date': 'Data di creazione',
  'Survey Creator': 'Autore del rilievo',
  'Survey123 Region': 'Zona Survey123',
  'Not recorded in Survey123': 'Non registrata in Survey123',
  'Monument Code': 'Codice monumento',
  'Not recorded': 'Non registrato',
  'Region Unassigned': 'Zona non assegnata',
  'Exact WGS84 Coordinates': 'Coordinate WGS84 esatte',
  'Locate in GIS': 'Mostra nel GIS',
  'Added to Walking Route': 'Aggiunta all’itinerario a piedi',
  'Add to My Route': 'Aggiungi al mio itinerario',
  Close: 'Chiudi',
  'Locate on Map': 'Mostra sulla mappa',

  // Routes
  'Curated Heritage Trails': 'Percorsi del patrimonio',
  'GIS View': 'Vista GIS',
  'Custom User Route': 'Itinerario personalizzato',
  'My Venetian Discovery Itinerary': 'Il mio itinerario veneziano',
  'Map Custom Route on Lagoon GIS': 'Mostra l’itinerario sul GIS della laguna',
  'Close Trail': 'Chiudi percorso',
  Dismiss: 'Ignora',
  'Start Tour': 'Inizia il tour',
  'Start Live GIS Walking Tour': 'Inizia il tour a piedi con GIS',
  'Previous Stop': 'Tappa precedente',
  'Public Trail Photos': 'Foto pubbliche del percorso',
  'Add Photo on Map': 'Aggiungi foto sulla mappa',
  'No public trail photos yet': 'Ancora nessuna foto pubblica del percorso',
  Delete: 'Elimina',
  'Select Trail': 'Scegli percorso',
  'Remove from Route': 'Rimuovi dall’itinerario',
  'Delete your photo': 'Elimina la tua foto',

  // Settings
  'SYSTEM PREFERENCES': 'PREFERENZE DI SISTEMA',
  'Configure tidal sirens and offline vector tile caching': 'Configura le sirene di marea e la cache delle mappe offline',
  'Acqua Alta Siren Notifications': 'Notifiche sirena acqua alta',
  'Push alerts when Venice tide forecast exceeds critical threshold': 'Avvisi quando la previsione di marea supera la soglia critica',
  'Trigger Siren at:': 'Attiva la sirena a:',
  '+100 cm (Piazza San Marco flooded)': '+100 cm (Piazza San Marco allagata)',
  '+110 cm (Official Venice Acqua Alta warning)': '+110 cm (allerta ufficiale acqua alta)',
  '+130 cm (Severe lagoon inundation)': '+130 cm (grave inondazione della laguna)',
  'Offline Venice GIS Map Cache': 'Cache offline della mappa GIS',
  'Lagoon Tile Cache Ready for Fieldwork': 'Cache della laguna pronta per il lavoro sul campo',
  'Download Full Venetian Lagoon Offline Pack': 'Scarica il pacchetto offline completo della laguna',
  'Enable Acqua Alta Siren Notifications': 'Attiva notifiche sirena acqua alta',

  // Support
  'PreserVenice: Preserving Public Art': 'PreserVenice: conservare l’arte pubblica',
  'Spot an Uncataloged Statue, Relief, or Monument in Venice?': 'Hai visto una statua, un rilievo o un monumento non catalogato a Venezia?',
  'Launch 4-Field Citizen Survey': 'Apri il rilievo dei cittadini (4 campi)',
  'Donate Now': 'Dona ora',
  Submit: 'Invia',
  'United Nations Cultural Organization': 'Organizzazione delle Nazioni Unite per la cultura',
  'With the support of': 'Con il sostegno di',
  'Venice Office': 'Ufficio di Venezia',
  'Official Partner': 'Partner ufficiale',
  'Venice Lagoon Office': 'Ufficio della Laguna di Venezia',
  'Enter contribution amount': 'Inserisci l’importo del contributo',

  // Trail photo upload
  'View in Trail Menu': 'Vedi nel menu del percorso',
  'Back to GIS Map': 'Torna alla mappa GIS',
  'Take a photo of yourself along this curated trail': 'Scatta una foto di te lungo questo percorso',
  Retake: 'Riscatta',
  Flip: 'Gira',
  'Capture Photo': 'Scatta foto',
  'Take Selfie': 'Scatta un selfie',
  'Live Camera': 'Fotocamera',
  'Public Display Name': 'Nome pubblico',
  'Trail Note': 'Nota sul percorso',
  '(optional)': '(facoltativo)',
  'Sign out': 'Esci',
  'Sign in with Google to publish your trail photo publicly.': 'Accedi con Google per pubblicare la foto del percorso.',
  'Close photo upload': 'Chiudi caricamento foto',
  'Your name shown publicly on this trail': 'Il tuo nome mostrato pubblicamente su questo percorso',
  'Share a quick note about this spot along the walk...': 'Lascia una breve nota su questo punto del percorso...',
};

export function translate(text: string, language: Language): string {
  if (language === 'en') return text;
  const trimmed = text.trim();
  if (!trimmed) return text;
  const hit = IT[trimmed];
  if (!hit) return text;
  // Preserve the surrounding whitespace React rendered around the string.
  const lead = text.slice(0, text.indexOf(trimmed));
  const trail = text.slice(text.indexOf(trimmed) + trimmed.length);
  return lead + hit + trail;
}

// Kept at module scope so the English source survives language switches.
const textSource = new WeakMap<Text, string>();
const textWritten = new WeakMap<Text, string>();
const attrSource = new WeakMap<Element, Map<string, string>>();
const attrWritten = new WeakMap<Element, Map<string, string>>();

const TRANSLATABLE_ATTRS = ['placeholder', 'aria-label', 'title'] as const;
const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA', 'CODE', 'PRE']);

/**
 * Translates the rendered UI in place. Components keep rendering English;
 * this hook swaps known strings for Italian and remembers the English source
 * so switching back is lossless. When React later changes a text node, the
 * new value becomes that node's source, so dynamic text is never reverted.
 */
export function useDomTranslation(language: Language) {
  useEffect(() => {
    storeLanguage(language);
    document.documentElement.lang = language;

    const root = document.body;

    const shouldSkip = (el: Element | null) => {
      for (let cur = el; cur; cur = cur.parentElement) {
        if (SKIP_TAGS.has(cur.tagName) || cur.hasAttribute('data-no-translate')) return true;
      }
      return false;
    };

    const translateText = (node: Text) => {
      const current = node.nodeValue ?? '';
      const written = textWritten.get(node);
      if (written === undefined || current !== written) {
        // First sighting, or React rendered new content since our last write.
        textSource.set(node, current);
      }
      const next = translate(textSource.get(node) ?? current, language);
      if (next !== current) node.nodeValue = next;
      textWritten.set(node, next);
    };

    const translateAttrs = (el: Element) => {
      for (const attr of TRANSLATABLE_ATTRS) {
        const current = el.getAttribute(attr);
        if (current === null) continue;
        let sources = attrSource.get(el);
        let writes = attrWritten.get(el);
        if (!sources) attrSource.set(el, (sources = new Map()));
        if (!writes) attrWritten.set(el, (writes = new Map()));
        if (!writes.has(attr) || writes.get(attr) !== current) sources.set(attr, current);
        const next = translate(sources.get(attr) ?? current, language);
        if (next !== current) el.setAttribute(attr, next);
        writes.set(attr, next);
      }
    };

    const translateTree = (start: Node) => {
      if (start.nodeType === Node.TEXT_NODE) {
        if (!shouldSkip(start.parentElement)) translateText(start as Text);
        return;
      }
      if (start.nodeType !== Node.ELEMENT_NODE) return;
      if (shouldSkip(start as Element)) return;
      translateAttrs(start as Element);
      const walker = document.createTreeWalker(start, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
        acceptNode: (n) =>
          n.nodeType === Node.ELEMENT_NODE && (SKIP_TAGS.has((n as Element).tagName) || (n as Element).hasAttribute('data-no-translate'))
            ? NodeFilter.FILTER_REJECT
            : NodeFilter.FILTER_ACCEPT,
      });
      while (walker.nextNode()) {
        const n = walker.currentNode;
        if (n.nodeType === Node.TEXT_NODE) translateText(n as Text);
        else translateAttrs(n as Element);
      }
    };

    const observerOptions: MutationObserverInit = {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: [...TRANSLATABLE_ATTRS],
    };

    let pending: MutationRecord[] = [];
    let frame = 0;
    const observer = new MutationObserver((records) => {
      pending.push(...records);
      if (!frame) frame = requestAnimationFrame(flush);
    });

    function flush() {
      frame = 0;
      const records = pending;
      pending = [];
      observer.disconnect();
      try {
        for (const record of records) {
          if (record.type === 'childList') record.addedNodes.forEach(translateTree);
          else if (record.type === 'characterData') translateTree(record.target);
          else if (record.type === 'attributes' && record.target.nodeType === Node.ELEMENT_NODE) {
            if (!shouldSkip(record.target as Element)) translateAttrs(record.target as Element);
          }
        }
      } catch (err) {
        console.warn('[PreserVenice] translation pass skipped:', err);
      }
      observer.takeRecords();
      observer.observe(root, observerOptions);
    }

    try {
      translateTree(root);
    } catch (err) {
      console.warn('[PreserVenice] translation pass skipped:', err);
    }
    observer.observe(root, observerOptions);

    return () => {
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [language]);
}
