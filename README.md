# 🐟 Guias de Aquarismo — André

Documentação pessoal e técnica dos três aquários em operação simultânea.  
Projeto local servido via Docker/nginx em `http://localhost:9090`.

## Aquários

| Tanque | Volume | Tipo | Status |
|--------|--------|------|--------|
| 200L Amazônico | 145L útil | Low tech, água mole simulada | Fauna quase fechada |
| 72L Plantado | 54L útil | High tech, CO₂, aquasoil | Povoado |
| Reef 64L | ~55L útil | Marinho | Recuperação pós-crise |

## Estrutura

```
index.html                          # Hub central
amazonico-200L/
  aquario_guia.html                 # 200L Amazônico
  CLAUDE.md
plantado-72L/
  guia-aquario-plantado-72L.html    # 72L Plantado High Tech
  CLAUDE.md
reef-64L/
  reef_64l_andre.html               # Reef 64L
  CLAUDE.md
licoes-aprendidas.html              # Lições documentadas
linha-do-tempo.html                 # Projeção 10 anos
assets/
  padrao.css                        # Design system compartilhado
  padrao.js                         # JS compartilhado
```

## Como rodar

```bash
docker-compose up -d
# Acesse http://localhost:9090
```

## Tecnologias

- HTML/CSS/JS puro (sem framework)
- Docker + nginx para servir localmente
- Design system próprio com variáveis CSS (`--teal`, `--red`, `--gold`, etc.)
