# noice-diagrams

Sophisticated diagrams depicting absurd content. Every visual looks like it belongs in an academic paper, a NASA control room, or a McKinsey slide deck — but the source material is spam emails, Nigerian prince letters, lottery scams, and pharmaceutical pitches.

The gap between how serious the diagram looks and how ridiculous its content is — that's the whole point.

## gallery

### "please help my child" — user journey

A single father from Italy needs PayPal donations for his cancer-sick sweet boy Nely. Rendered as a UX journey map with satisfaction scores.

![please help my child](output/white/please-help-child-journey.png)

### "elektronik lottery promotion" — git graph

A Netherlands lottery scam rendered as a version control history. The `winner` branch merges back to `main` at the "lotto international" tag.

![elektronik lotto git](output/white/elektronik-lotto-git.png)

### "prince fayad w bolkiah" — class diagram

The eldest son of Prince Jefri Bolkiah of Brunei needs your assistance with a controversial dispute. Object-oriented, naturally.

![prince fayad class](output/white/prince-fayad-class.png)

### "continental lotteries prize award department" — sequence diagram

You have won. The prize department in Madrid confirms. Ref CL ES 1026 9172 Batch 31.

![continental lottery sequence](output/white/continental-lottery-sequence.png)

### "are you ready to get it" — flowchart

Viagra is the number 1 med. Ordering online is a convinient fast and secure way. Millions of people do it daily.

![viagra ready flow](output/white/viagra-ready-flow.png)

### "enron counterparties" — ER diagram

The legitimate business correspondence of Enron, rendered as an entity-relationship model.

![enron counterparties er](output/white/enron-counterparties-er.png)

## how it works

Source material lives in `emails.csv` — a spam/ham corpus. Diagram sources are written in [Mermaid](https://mermaid.js.org/) (`.mmd` files in `diagrams/`), with additional formats via [Kroki](https://kroki.io/) (D2, Graphviz, BlockDiag, SeqDiag, ERD, DITAA, Nomnoml) and [PlantUML](https://plantuml.com/).

All labels, titles, and annotations use actual language from the dataset. Misspellings, broken grammar, and ALL CAPS outbursts are preserved — they're features, not bugs.

### render pipeline

```bash
npm install

# mermaid → PNG (transparent background)
npm run render:png

# mermaid → PNG (white background)
npm run render:white

# mermaid → SVG
npm run render:svg

# kroki-based formats (graphviz, blockdiag, seqdiag, erd, ditaa, nomnoml, d2)
npm run render:kroki

# graphviz via local dot
npm run render:graphviz

# plantuml via server
npm run render:plantuml
```

### output structure

```
output/
├── transparent/   ← mermaid PNGs (transparent bg)
├── white/         ← mermaid PNGs (white bg)
├── svg/           ← mermaid SVGs
├── graphviz/      ← dot → PNG
├── blockdiag/     ← blockdiag → PNG
├── seqdiag/       ← seqdiag → PNG
├── erd/           ← erd → PNG
├── ditaa/         ← ditaa → PNG
├── nomnoml/       ← nomnoml → SVG
├── d2/            ← d2 → SVG
├── plantuml/      ← plantuml → PNG
└── html/          ← D3/Plotly data visualizations
```

### numbers

- **89** Mermaid diagrams across flowcharts, sequence, class, state, ER, Gantt, pie, git graph, journey, and mindmap types
- **70+** Kroki diagrams across 7 format types
- **3** PlantUML sequence diagrams
- **6** interactive HTML visualizations (Sankey, chord matrix, network topology, word cloud, KPI dashboard)
- **4:3** aspect ratio, rendered at 3200×2400px

## datasets

Currently sourcing from `emails.csv` (spam/ham corpus). The project is designed to ingest new datasets — complaint databases, paranormal reports, court filings, product reviews — anything with desperate language, broken grammar, and unintentional poetry.

## license

Do whatever you want with this.
