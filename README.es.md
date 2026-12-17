<p align="center"><img src="assets/demo.gif" alt="ARA 1277 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1277 logo" width="120"></p>

# ARA 1277 — Panel de Capacitación Interna

**Horas de capacitación, finalizaciones y metas en un panel local — sin nube, sin rastreo.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1277/actions/workflows/ci.yml/badge.svg)

## Qué hace

ARA 1277 visualiza horas mensuales de capacitación y finalizaciones frente a las metas: totales, cumplimiento de metas, mejor mes, tendencia entre el primer y el último mes y estado por mes.

- Interfaz trilingüe EN (predeterminado) / PT / ES con selector visible y preferencia guardada (localStorage)
- Panel oscuro premium con paleta y diseño propios
- CLI + API JSON local, demo sin conexión determinista, gráfico SVG generado por el propio código
- Solo biblioteca estándar, cero dependencias, sin red externa, sin telemetría

## Interfaz

![ARA 1277](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Cómo ejecutarlo localmente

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

## Pruebas

```bash
make check   # tests + deterministic chart diff + demo + example
```

Tests cover the core logic, the three languages (same i18n key set in EN/PT/ES, selector, EN default, localStorage) and that the three READMEs exist and link to each other.

## Privacidad

Todo se ejecuta en tu máquina: el servidor escucha solo en `127.0.0.1:12770`, sin CDN, sin telemetría y ningún dato sale de la computadora. Los datos de personas/capacitación pegados quedan en el proceso local.

## Límites honestos

Es un organizador local basado solo en los datos que aportas. No sustituye tu LMS, registros de RR. HH., control de cumplimiento ni el juicio profesional. Verifica nombres, plazos y finalizaciones en los sistemas oficiales antes de emitir certificados o reportar cifras.

## License

MIT — Copyright (c) 2026 allyxzs. See [LICENSE](LICENSE).
