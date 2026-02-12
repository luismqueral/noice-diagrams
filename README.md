# noice-diagrams

diagrams that look like they belong in an academic paper or a nasa control room but depict spam emails, nigerian prince letters, lottery scams, and pharmaceutical pitches. all labels sourced verbatim from the dataset. misspellings are features.

<p align="center">
<img src="output/white/please-help-child-journey.png" width="49%" />
<img src="output/white/elektronik-lotto-git.png" width="49%" />
</p>
<p align="center">
<img src="output/white/prince-fayad-class.png" width="49%" />
<img src="output/white/continental-lottery-sequence.png" width="49%" />
</p>
<p align="center">
<img src="output/white/viagra-ready-flow.png" width="49%" />
<img src="output/white/enron-counterparties-er.png" width="49%" />
</p>

## how it works

source material lives in `emails.csv` — a spam/ham corpus. diagram sources are written in [mermaid](https://mermaid.js.org/) (`.mmd` files in `diagrams/`), with additional formats via [kroki](https://kroki.io/) (d2, graphviz, blockdiag, seqdiag, erd, ditaa, nomnoml) and [plantuml](https://plantuml.com/).

## render pipeline

```bash
npm install

# mermaid
npm run render:png          # transparent background
npm run render:white         # white background
npm run render:svg

# kroki-based formats
npm run render:kroki

# local graphviz
npm run render:graphviz

# plantuml via server
npm run render:plantuml
```

## structure

```
diagrams/        mermaid sources (.mmd)
diagrams/kroki/  d2, graphviz, blockdiag, seqdiag, erd, ditaa, nomnoml
diagrams/plantuml/  plantuml sources (.puml)
output/          rendered output organized by format and renderer
scripts/         render pipeline (mermaid, kroki, graphviz, plantuml)
```
