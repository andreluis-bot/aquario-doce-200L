# Aquários do André — Hub

Pasta-contêiner dos três aquários do André (Botucatu SP). Cada aquário é um
projeto próprio em seu subdiretório, com seu próprio `CLAUDE.md` e guia HTML.
Antes de responder sobre um aquário específico, leia o `CLAUDE.md` do subdir.

## Subprojetos
- **`amazonico-200L/`** — Aquário Amazônico 200L (low-tech, sump lateral).
  Guia: `amazonico-200L/aquario_guia.html` · Doc: `amazonico-200L/CLAUDE.md`
- **`plantado-72L/`** — Nature Aquarium High Tech 72L (foco em flora).
  Guia: `plantado-72L/guia-aquario-plantado-72L.html` · Doc: `plantado-72L/CLAUDE.md`
- **`reef-64L/`** — Nano Reef Marinho 64L (foco em LPS).
  Guia: `reef-64L/reef_64l_andre.html` · Doc: `reef-64L/CLAUDE.md`

## Arquivos do hub (transversais aos três)
- `index.html` — página inicial "Aquários do André — Hub", linka os três guias
- `linha-do-tempo.html` — timeline dos 10 anos / dos três aquários
- `licoes-aprendidas.html` — lições aprendidas consolidadas
- `assets/padrao.css` + `assets/padrao.js` — CSS/JS compartilhado pelos três guias
- `img/hightec/` — imagens usadas pelo guia do `plantado-72L/`

## Infra
- Repositório git único (um `.git` na raiz) cobrindo os três aquários.
- `Dockerfile` + `docker-compose.yml` servem o hub.
- Scripts `*.py` na raiz são ferramentas de build/refactor históricas (não são
  parte dos aquários; podem ser organizadas em `tools/` futuramente).

## Histórico
- **30/06/2026:** reorganização — a pasta `aquario_doce-200L/` virou `aquarios/`,
  com os três aquários em subdiretórios (`amazonico-200L/`, `plantado-72L/`,
  ex-`aquariohigh-tec/`, e `reef-64L/`, ex-`aquariomarinho/`). Links internos,
  scheduled-tasks e o índice global `~/projetos/CLAUDE.md` foram atualizados.
  Acesso remoto (`claude-remote.service`, cwd `~/projetos`) não foi afetado.
