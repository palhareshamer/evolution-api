# 🏆 Copa do Mundo FIFA 2026 — Tabela Interativa

Página **única e autocontida** (`index.html`, sem dependências externas) com tudo sobre a Copa do Mundo de 2026 (EUA 🇺🇸 · Canadá 🇨🇦 · México 🇲🇽 · 11 jun – 19 jul · 48 seleções · 104 jogos).

## Como abrir
Basta abrir o arquivo `index.html` em qualquer navegador (duplo clique). Não precisa de servidor nem internet — exceto para os links de "melhores momentos", que abrem uma busca no YouTube.

## O que tem
- **Grupos & Classificação** — os 12 grupos (A–L) com tabela de classificação que **se atualiza sozinha** conforme você digita os placares (simulador). Os dados ficam salvos no seu navegador (`localStorage`).
- **Todos os Jogos** — os 104 jogos em ordem cronológica, com **horário de Brasília**, sede, grupo/fase, busca por seleção e filtros por grupo e por fase.
- **Próximos Jogos** — aba que abre direto no próximo jogo a acontecer, em ordem cronológica.
- **Todos os Jogos** — passados (com placar e botão de **replay**/melhores momentos) e futuros, ordenados por horário e grupo.
- **Chaveamento (Mata-mata)** — bracket visual: 16 avos de final → oitavas → quartas → semifinais → final (+ disputa de 3º lugar).
- **Caminho do Brasil** — Grupo C (Brasil, Marrocos, Haiti, Escócia) e o trajeto até a final.
- **Melhores momentos** — botão ▶ em cada jogo abrindo uma busca no YouTube.

## Precisão dos dados
- ✅ **Confirmados:** composição dos 12 grupos (sorteio FIFA de 05/12/2025), jogos do Brasil, jogo de abertura, datas das fases do mata-mata e local da final (MetLife Stadium).
- ⚠️ **Indicativos:** horários e sedes das demais partidas da fase de grupos seguem os slots oficiais (13h/16h/19h/22h de Brasília) — confirme o detalhe final na FIFA.
- ⚠️ Os **confrontos exatos dos 16 avos de final** dependem da classificação e dos 8 melhores terceiros, definidos pela FIFA após a fase de grupos.

## Como atualizar
Toda a informação está em estruturas JavaScript no topo do `<script>` em `index.html`:
`T` (seleções), `GROUPS` (grupos), `GDATES` (datas das rodadas), `OVERRIDES` (jogos confirmados) e `R32`/`R16`/`QF`/`SF`/`FINAL` (mata-mata). Edite ali para corrigir horários/sedes.

Fontes: [FIFA.com](https://www.fifa.com/pt/tournaments/mens/worldcup/canadamexicousa2026) · [Wikipedia (2026 FIFA World Cup)](https://en.wikipedia.org/wiki/2026_FIFA_World_Cup) · [Knockout stage](https://en.wikipedia.org/wiki/2026_FIFA_World_Cup_knockout_stage).
