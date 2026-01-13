# Project Work - Bonifiche Ferraresi S.p.A.

## Report di Sostenibilità - Pagina Web

### 📋 Descrizione Progetto

Questo progetto è stato sviluppato per il Corso di Laurea in **Informatica per le Aziende Digitali (L-31)** nell'ambito del tema "Tecnologia web per la sostenibilità d'impresa".

**Obiettivo**: Sviluppare una pagina web per comunicare le attività di sostenibilità di Bonifiche Ferraresi S.p.A. e permettere il download dei report di sostenibilità.

**Azienda Selezionata**: Bonifiche Ferraresi S.p.A. Società Agricola - La più grande azienda agricola italiana per Superficie Agricola Utilizzata (6.500 ettari).

---

### 📁 File del Progetto

1. **index.html** - Pagina web principale
2. **styles.css** - Foglio di stile CSS
3. **README.md** - Questo file con le istruzioni

---

### 🚀 Come Utilizzare

#### Metodo 1: Apertura Diretta

1. Scarica i file `index.html` e `styles.css`
2. Assicurati che entrambi i file siano nella stessa cartella
3. Apri `index.html` con un browser web (Chrome, Firefox, Safari, Edge)

#### Metodo 2: Server Locale (Consigliato)

```bash
# Con Python 3
python -m http.server 8000

# Con Node.js (http-server)
npx http-server

# Poi apri il browser su http://localhost:8000
```

---

### 🎨 Caratteristiche Principali

#### Struttura della Pagina

- **Header con Navigazione**: Menu sticky che rimane visibile durante lo scroll
- **Hero Section**: Presentazione impattante con call-to-action
- **Chi Siamo**: Storia e profilo di Bonifiche Ferraresi
- **I Nostri Numeri**: Statistiche aziendali chiave
- **Impegno per la Sostenibilità**: 5 pilastri strategici dettagliati
  - Sostenibilità Ambientale
  - Biodiversità ed Ecosistemi
  - Tracciabilità di Filiera
  - Capitale Umano
  - Comunità e Territorio
- **Innovazione e Tecnologia**: Agricoltura di precisione, R&D, transizione energetica
- **Report di Sostenibilità**: Sezione dedicata con download dei report
- **Footer**: Contatti e link utili

#### Tecnologie Utilizzate

- **HTML5**: Markup semantico
- **CSS3**:
  - CSS Variables per design system
  - CSS Grid e Flexbox per layout responsive
  - Animazioni e transizioni fluide
  - Media queries per responsive design
- **JavaScript Vanilla**:
  - Smooth scrolling
  - Intersection Observer per animazioni
  - Highlight attivo nella navigazione

#### Design Responsive

- **Desktop** (>768px): Layout multi-colonna completo
- **Tablet** (768px): Layout ottimizzato a 1-2 colonne
- **Mobile** (<480px): Layout a colonna singola touch-friendly

---

### 🎨 Palette Colori

La palette è ispirata al mondo agricolo e alla sostenibilità:

- **Verde Principale** (#2c7a3e): Agricoltura, natura, crescita
- **Verde Scuro** (#1f5c2d): Affidabilità, professionalità
- **Oro/Terra** (#8b6914): Campi di grano, terra fertile
- **Arancio** (#e67e22): Energia, innovazione
- **Colori Neutri**: Testo e background per leggibilità

---

### ♿ Accessibilità

La pagina rispetta le **WCAG 2.1 Livello AA**:

- Contrasti colore ottimali per leggibilità
- Tag semantici HTML5
- Navigazione da tastiera supportata
- Focus states visibili
- Dimensioni minime cliccabili (≥44px)
- Alt text per le immagini (se presenti)

---

### 📊 Report Disponibili

#### Report 2023 (Featured)

- **Titolo**: Dichiarazione Non Finanziaria 2023
- **Link**: [https://www.bfspa.it/files/02286/gruppobfdnf2023.pdf](https://www.bfspa.it/files/02286/gruppobfdnf2023.pdf)
- **Dimensione**: 2.8 MB, 104 pagine
- **Standard**: GRI Standards 2021, D.Lgs. 254/2016, Tassonomia UE

#### Report Precedenti

- Report 2022: Su richiesta presso Bonifiche Ferraresi
- Bilanci Volontari 2018-2021: Disponibili sul sito corporate

---

### 💻 Codice e Commenti

Entrambi i file (HTML e CSS) contengono **commenti dettagliati** che spiegano:

- La funzione di ogni sezione
- Le scelte di implementazione
- Le best practices adottate
- Le proprietà CSS e il loro effetto
- La logica del codice JavaScript

**Esempio di commento HTML**:

```html
<!-- === REPORT DOWNLOAD SECTION === -->
<!-- Sezione principale dedicata ai report di sostenibilità.
     Include card per ogni report con descrizioni, highlights,
     features e link di download diretti. -->
```

**Esempio di commento CSS**:

```css
/* ===================================
   REPORT CARDS
   =================================== */
.report-card {
  /* Elevazione progressiva al passaggio del mouse */
  transition: var(--transition-normal); /* 0.3s */
}
```

---

### 🔧 Personalizzazione

#### Modificare i Colori

Modifica le variabili CSS in `styles.css`:

```css
:root {
  --color-primary: #2c7a3e; /* Verde principale */
  --color-secondary: #8b6914; /* Oro/terra */
  /* ... altre variabili ... */
}
```

#### Aggiungere Nuovi Report

Nel file `index.html`, duplica una sezione `.report-card` e modifica:

- Titolo (`report-title`)
- Anno (`report-year`)
- Descrizione (`report-description`)
- Tag (`highlight-tag`)
- Features (`report-features`)
- Link download (`href` nel pulsante)

#### Modificare le Sezioni

Ogni sezione è delimitata da commenti HTML chiari. Puoi:

- Aggiungere nuove card ai pilastri di sostenibilità
- Modificare i testi e le descrizioni
- Aggiungere nuove statistiche nella sezione numeri
- Personalizzare il footer con i tuoi contatti

---

### 📱 Browser Supportati

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

---

### 🏆 Best Practices Implementate

#### HTML

- Tag semantici (header, nav, main, section, footer)
- Struttura gerarchica dei titoli (h1, h2, h3)
- Meta tags per SEO e responsive
- Link con attributi `target="_blank"` per sicurezza

#### CSS

- CSS Variables per design system centralizzato
- Mobile-first approach con progressive enhancement
- BEM-inspired naming convention
- Modularizzazione del codice (sezioni separate)
- Animazioni performanti (transform, opacity)
- Utility classes per riutilizzo

#### JavaScript

- Vanilla JS (no dipendenze)
- Event delegation per performance
- Intersection Observer per animazioni ottimizzate
- Smooth scrolling nativo del browser

---

### 🔗 Link Utili

- **Sito Bonifiche Ferraresi**: [https://www.bfspa.it](https://www.bfspa.it)
- **BF Agricola**: [https://www.bfagricola.it](https://www.bfagricola.it)
- **Le Stagioni d'Italia**: [https://www.lestagioniditalia.it](https://www.lestagioniditalia.it)
- **LinkedIn Gruppo BF**: [https://www.linkedin.com/company/bf-s-p-a](https://www.linkedin.com/company/bf-s-p-a)

---

### 📧 Contatti Bonifiche Ferraresi

**Bonifiche Ferraresi S.p.A. Società Agricola**  
Via Cavicchini, 2  
44037 Jolanda di Savoia (FE)  
Tel: 0532 836102  
Email: info@bonificheferraresi.it

---

### 📝 Note Tecniche

#### Performance

- Nessuna dipendenza esterna (librerie/framework)
- CSS minimalista ma completo (~750 righe)
- JavaScript leggero (~100 righe)
- Immagini: SVG inline per hero section (scalabile)

#### SEO

- Meta description ottimizzata
- Tag semantici per crawling
- Struttura gerarchica dei contenuti
- URL friendly (anchor links)

#### Manutenibilità

- Codice ben commentato
- Struttura modulare
- Naming convention consistente
- Facile da estendere

---

### 🎓 Informazioni Accademiche

**Progetto realizzato per:**

- Corso di Laurea: Informatica per le Aziende Digitali (L-31)
- Settori Disciplinari: INF/01, ING-IND/35
- Tema: Tecnologia web per la sostenibilità d'impresa
- Traccia n. 3: Report di sostenibilità settore primario

**Competenze Sviluppate:**

- Programmazione web (HTML5, CSS3, JavaScript)
- Analisi di report di sostenibilità
- Design responsive e user experience
- Comunicazione corporate digitale
- Responsabilità sociale d'impresa (CSR)

---

### ✨ Caratteristiche Innovative

1. **Design Moderno**: Gradient, shadows, animazioni fluide
2. **Micro-interazioni**: Hover effects, scroll animations
3. **Information Architecture**: Struttura logica dei contenuti
4. **Visual Hierarchy**: Gerarchia chiara con dimensioni e colori
5. **Storytelling**: Narrazione efficace della sostenibilità aziendale

---

### 🚀 Possibili Sviluppi Futuri

- **Backend**: Gestione dinamica dei report con database
- **CMS**: Integrazione con WordPress o Strapi
- **Multilinguismo**: Versioni IT/EN della pagina
- **Analytics**: Google Analytics per tracciare le visite
- **Newsletter**: Form di iscrizione per aggiornamenti
- **Chatbot**: Assistente virtuale per informazioni
- **PDF Generator**: Generazione report personalizzati
- **Dashboard**: Area riservata con metriche ESG in tempo reale

---

### 📄 Licenza

Questo progetto è stato sviluppato a scopo didattico per il Corso di Laurea in Informatica per le Aziende Digitali.

I contenuti relativi a Bonifiche Ferraresi S.p.A. e al Gruppo BF sono di proprietà delle rispettive società.

---

### 🙏 Ringraziamenti

- **Bonifiche Ferraresi S.p.A.** per la disponibilità dei report di sostenibilità
- **Gruppo BF S.p.A.** per la trasparenza nella comunicazione ESG
- **Docenti del Corso** per la guida e il supporto

---

**Data di Creazione**: Novembre 2024  
**Versione**: 1.0  
**Autore**: Studente CdL Informatica per le Aziende Digitali (L-31): Dario Purpi

---

## 🎯 Quick Start

```bash
# 1. Scarica i file
# 2. Apri index.html nel browser
# 3. Esplora la pagina
# 4. Scarica i report di sostenibilità
```

**Enjoy! 🌱**
