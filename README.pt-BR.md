<p align="center"><img src="assets/demo.gif" alt="ARA 1277 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1277 logo" width="120"></p>

# ARA 1277 — Painel de Treinamento Interno

**Horas de treinamento, conclusões e metas em um painel local — sem nuvem, sem rastreamento.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1277/actions/workflows/ci.yml/badge.svg)

## O que faz

ARA 1277 visualiza horas mensais de treinamento e conclusões contra as metas: totais, atingimento de meta, melhor mês, tendência entre o primeiro e o último mês e status por mês.

- Interface trilíngue EN (padrão) / PT / ES com seletor visível e preferência salva (localStorage)
- Dashboard escuro premium com paleta e layout próprios
- CLI + API JSON local, demo offline determinística, gráfico SVG gerado pelo próprio código
- Só biblioteca padrão, zero dependências, sem rede externa, sem telemetria

## Interface

![ARA 1277](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Como rodar localmente

TypeScript, standard library only. No external dependencies.

```bash
./bin/ara1277 demo
./bin/ara1277 panel exemplo/meses.json
./bin/ara1277 grafico assets/grafico.svg
./bin/ara1277 serve   # http://127.0.0.1:12770
make check
```

Demo output (deterministic, fictional data, reference date 2026-12-17):

```text
ARA 1277 — Internal Training Dashboard (reference date 2026-12-17)
total_hours=2410 completions=1118 hours_goal=96.8% completions_goal=98.9%
- [alert] Jan — 320h / 400h goal (80%), 145 / 180 completions (80.6%) (score 80)
- [warn] Feb — 365h / 400h goal (91.3%), 168 / 180 completions (93.3%) (score 91.3)
- [ok] Mar — 410h / 400h goal (102.5%), 192 / 180 completions (106.7%) (score 100)
- [warn] Apr — 388h / 420h goal (92.4%), 171 / 190 completions (90%) (score 92.4)
- [ok] May — 455h / 420h goal (108.3%), 214 / 190 completions (112.6%) (score 100)
- [ok] Jun — 472h / 450h goal (104.9%), 228 / 210 completions (108.6%) (score 100)
- [ok] Best month: Jun — 472 training hours; trend first→last month +47.5% (score 100)
```

## API local

- `GET /api/health` → `{"ok":true,"agente":"ara1277","porta":12770}`
- `GET /api/demo` → demo result as JSON (`summary` + `items`)
- `POST /api/panel` with JSON like `exemplo/meses.json` → same result shape
- `GET /` → trilingual page (EN default, PT, ES; preference saved in localStorage)

## Testes

```bash
make check   # tests + deterministic chart diff + demo + example
```

Tests cover the core logic, the three languages (same i18n key set in EN/PT/ES, selector, EN default, localStorage) and that the three READMEs exist and link to each other.

## Privacidade

Tudo roda na sua máquina: o servidor escuta só em `127.0.0.1:12770`, sem CDN, sem telemetria e nenhum dado sai do computador. Dados de pessoas/treinamento colados ficam no processo local.

## Limites honestos

É um organizador local baseado apenas nos dados que você fornece. Não substitui seu LMS, registros de RH, controle de conformidade ou julgamento profissional. Confira nomes, prazos e conclusões nos sistemas oficiais antes de emitir certificados ou reportar números.

## License

MIT — Copyright (c) 2026 allyxzs. See [LICENSE](LICENSE).
