# LookBook AI ✨ - Reselling Expert Advisor

LookBook AI è una Web App intelligente progettata per dare una seconda vita ai capi dimenticati nell'armadio. Sfruttando la potenza di **GPT-4o-mini**, l'app analizza le foto dei capi e fornisce valutazioni di prezzo accurate, motivazioni basate sul mercato e consigli strategici per la vendita.

## Funzionalità Principali

- **Analisi AI Multimodale**: Carica una foto e ricevi una valutazione istantanea basata su Brand, Categoria e Stato del capo.
- **Valutazioni Dettagliate**: Il sistema fornisce un prezzo suggerito, un range di mercato e una spiegazione professionale (rarità, stagionalità, domanda).
- **Guardaroba Digitale (Storico)**: Salvataggio automatico di tutte le valutazioni su database MongoDB per la persistenza dei dati.
- **Interattività Avanzata**: Possibilità di eliminare vecchie valutazioni o di riaprire i dettagli di un capo cliccando semplicemente sulla card dello storico.
- **Interfaccia Moderna**: Design reattivo con Dark Mode, ottimizzato con componenti React.

## 🛠️ Tech Stack

**Frontend:**
- React.js
- Axios (Gestione chiamate API)
- CSS3 (Variabili personalizzate e Layout Flexbox/Grid)

**Backend:**
- Node.js & Express
- OpenAI API (Modello gpt-4o-mini con visione)
- MongoDB & Mongoose (Persistenza dei dati)

## 📦 Struttura del Progetto

```text
lookbook_project/
├── client/          # Frontend in React
├── server/          # Backend Node.js
├── README.md        # Documentazione
└── .gitignore       # File da escludere (es. node_modules, .env)