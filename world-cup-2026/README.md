# 🏆 Copa do Mundo FIFA 2026 — Tabela Interativa

Página da Copa do Mundo 2026 (EUA 🇺🇸 · Canadá 🇨🇦 · México 🇲🇽 · 11 jun – 19 jul · 48 seleções · 104 jogos) com **horários de Brasília**, classificação, chaveamento e atualização automática de resultados.

## Conteúdo da pasta
- `index.html` — a página (autocontida: HTML + CSS + JS).
- `resultados.json` — placares lidos pela página (atualizado pelo robô).
- `scripts/fetch-resultados.mjs` — robô que busca os placares numa API e gera o `resultados.json`.
- `.github/workflows/atualizar-resultados.yml` — agenda o robô (a cada ~20 min) no GitHub Actions.

> ⚠️ No repositório publicado (ex.: `copadomundo2026`), estes arquivos ficam **na raiz**: `index.html`, `resultados.json`, a pasta `scripts/` e a pasta `.github/`.

## Funcionalidades
- **Idioma 🇧🇷/🇪🇸** — botão no topo alterna entre **português e espanhol** (fica salvo no navegador).
- **Próximos Jogos** — abre direto no próximo jogo a acontecer.
- **Grupos & Classificação** — 12 grupos com tabela que se atualiza (automática via robô, ou manual digitando placares).
- **Todos os Jogos** — passados (placar + **Replay**), ao vivo (🔴) e futuros, ordenados por horário e grupo.
- **Chaveamento** — 16 avos de final → oitavas → quartas → semifinais → final (+ 3º lugar).
- **Caminho do Brasil** (Grupo C) e **Caminho do Uruguai** (Grupo H).

## ⚙️ Ativar a atualização automática (robô)
1. **Crie uma conta gratuita** numa API de futebol — recomendada: **API-Football** (https://www.api-football.com). Copie sua **API key**.
2. No repositório do GitHub: **Settings → Secrets and variables → Actions → New repository secret**
   - Name: `API_FOOTBALL_KEY`
   - Secret: *(cole a chave)*
3. Garanta que o **GitHub Actions** está habilitado (aba **Actions** do repositório). O robô roda sozinho a cada ~20 min e também pode ser disparado na mão em **Actions → “Atualizar resultados da Copa 2026” → Run workflow**.
4. Pronto: o robô grava o `resultados.json` e a página passa a mostrar 🟢 *“Resultados automáticos”*. Sem chave/robô, ela funciona em 🟡 *modo manual (bolão)*.

### Ajustes finos
- O id da liga/temporada está no script (`WC_LEAGUE_ID=1`, `WC_SEASON=2026`). Se a API usar outro id para a Copa 2026, ajuste no workflow (variáveis comentadas) ou no `scripts/fetch-resultados.mjs`.
- Se alguma seleção não for reconhecida, o nome aparece no **log do Actions** (“Seleções não reconhecidas”) — basta adicioná-lo ao mapa `NAMES` no script.
- Hoje o robô preenche a **fase de grupos** (que alimenta a classificação). O mata-mata depende de quem se classifica e pode ser ligado depois.

## Precisão dos dados
- ✅ Confirmados: os 12 grupos (sorteio FIFA 05/12/2025), jogos do Brasil, abertura, datas das fases do mata-mata e final no MetLife.
- ⚠️ Indicativos: horários/sedes das demais partidas de grupo seguem os slots oficiais (13h/16h/19h/22h de Brasília).
- ⚠️ Os cruzamentos exatos dos 16 avos dependem da classificação e dos 8 melhores terceiros (definidos pela FIFA após a fase de grupos).

Fontes: [FIFA.com](https://www.fifa.com/pt/tournaments/mens/worldcup/canadamexicousa2026) · [Wikipedia](https://en.wikipedia.org/wiki/2026_FIFA_World_Cup) · [Knockout stage](https://en.wikipedia.org/wiki/2026_FIFA_World_Cup_knockout_stage).
