// Robô de resultados da Copa do Mundo 2026.
// Busca os placares numa API de futebol e gera ./resultados.json no formato que a página lê.
// Rodado pelo GitHub Action (.github/workflows/atualizar-resultados.yml).
//
// Variáveis de ambiente:
//   API_FOOTBALL_KEY  -> chave da API-Football (https://www.api-football.com / dashboard.api-football.com)
//   WC_LEAGUE_ID      -> (opcional) id da liga. Padrão: 1 (Copa do Mundo na API-Football)
//   WC_SEASON         -> (opcional) temporada. Padrão: 2026
//
// Observação: hoje o script mapeia os jogos da FASE DE GRUPOS (que alimentam a classificação),
// casando as seleções pelo confronto. O mata-mata depende de quem se classifica e pode ser
// adicionado depois. Times não reconhecidos aparecem no log para ajustarmos o "NAMES".

import { writeFile } from "node:fs/promises";

const KEY = process.env.API_FOOTBALL_KEY;
const LEAGUE = process.env.WC_LEAGUE_ID || "1";
const SEASON = process.env.WC_SEASON || "2026";
const OUT = new URL("../resultados.json", import.meta.url);

if (!KEY) { console.error("ERRO: defina o segredo API_FOOTBALL_KEY."); process.exit(1); }

/* ===== Mesma estrutura da página (mantém os mesmos números de jogo 1..72) ===== */
const GROUPS = {
  A:["MEX","RSA","KOR","CZE"], B:["CAN","BIH","QAT","SUI"], C:["BRA","MAR","HAI","SCO"],
  D:["USA","PAR","AUS","TUR"], E:["GER","CUW","CIV","ECU"], F:["NED","JPN","SWE","TUN"],
  G:["BEL","EGY","IRN","NZL"], H:["ESP","CPV","KSA","URU"], I:["FRA","SEN","IRQ","NOR"],
  J:["ARG","ALG","AUT","JOR"], K:["POR","COD","UZB","COL"], L:["ENG","CRO","GHA","PAN"]
};
const SCHEME = [ [[0,1],[2,3]], [[0,2],[3,1]], [[3,0],[1,2]] ];

// monta jogos 1..72 e índice por par de seleções
const byPair = {};
let id = 1;
for (const g of Object.keys(GROUPS)) {
  const tm = GROUPS[g];
  for (const round of SCHEME) for (const [i, j] of round) {
    const home = tm[i], away = tm[j];
    byPair[home + "|" + away] = { id, home, away };
    byPair[away + "|" + home] = { id, home, away };
    id++;
  }
}

/* ===== Nomes da API -> nossos códigos (normalizado, com apelidos) ===== */
const NAMES = {
  "mexico":"MEX","south africa":"RSA","south korea":"KOR","korea republic":"KOR","czech republic":"CZE","czechia":"CZE",
  "canada":"CAN","bosnia and herzegovina":"BIH","bosnia herzegovina":"BIH","qatar":"QAT","switzerland":"SUI",
  "brazil":"BRA","morocco":"MAR","haiti":"HAI","scotland":"SCO",
  "usa":"USA","united states":"USA","paraguay":"PAR","australia":"AUS","turkey":"TUR","turkiye":"TUR",
  "germany":"GER","curacao":"CUW","ivory coast":"CIV","cote divoire":"CIV","ecuador":"ECU",
  "netherlands":"NED","japan":"JPN","sweden":"SWE","tunisia":"TUN",
  "belgium":"BEL","egypt":"EGY","iran":"IRN","ir iran":"IRN","new zealand":"NZL",
  "spain":"ESP","cape verde":"CPV","cabo verde":"CPV","saudi arabia":"KSA","uruguay":"URU",
  "france":"FRA","senegal":"SEN","iraq":"IRQ","norway":"NOR",
  "argentina":"ARG","algeria":"ALG","austria":"AUT","jordan":"JOR",
  "portugal":"POR","dr congo":"COD","congo dr":"COD","democratic republic of congo":"COD","uzbekistan":"UZB","colombia":"COL",
  "england":"ENG","croatia":"CRO","ghana":"GHA","panama":"PAN"
};
const norm = s => (s||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z ]/g,"").trim();
const codeOf = name => NAMES[norm(name)] || null;

const ENC = new Set(["FT","AET","PEN"]);
const VIVO = new Set(["1H","2H","HT","ET","BT","P","LIVE","INT","SUSP"]);

async function main() {
  const url = `https://v3.football.api-sports.io/fixtures?league=${LEAGUE}&season=${SEASON}`;
  const res = await fetch(url, { headers: { "x-apisports-key": KEY } });
  if (!res.ok) { console.error("Falha na API:", res.status, await res.text()); process.exit(1); }
  const data = await res.json();
  const fixtures = data.response || [];
  console.log(`Recebidos ${fixtures.length} jogos da API.`);

  const jogos = {};
  const desconhecidos = new Set();
  for (const fx of fixtures) {
    const st = fx.fixture?.status?.short;
    const status = ENC.has(st) ? "ENCERRADO" : (VIVO.has(st) ? "AO_VIVO" : null);
    if (!status) continue; // ignora agendados
    const hc = codeOf(fx.teams?.home?.name), ac = codeOf(fx.teams?.away?.name);
    if (!hc) desconhecidos.add(fx.teams?.home?.name);
    if (!ac) desconhecidos.add(fx.teams?.away?.name);
    if (!hc || !ac) continue;
    const match = byPair[hc + "|" + ac];
    if (!match) continue; // confronto fora da fase de grupos (mata-mata) — ignora por enquanto
    const gh = fx.goals?.home, ga = fx.goals?.away;
    if (gh == null || ga == null) continue;
    // orienta o placar conforme nosso mandante/visitante
    const casa = (match.home === hc) ? gh : ga;
    const fora = (match.home === hc) ? ga : gh;
    jogos[match.id] = { casa, fora, status };
  }

  if (desconhecidos.size) console.warn("Seleções não reconhecidas (adicionar ao NAMES):", [...desconhecidos]);

  const out = { atualizadoEm: new Date().toISOString(), jogos };
  await writeFile(OUT, JSON.stringify(out, null, 2) + "\n");
  console.log(`OK: ${Object.keys(jogos).length} resultados gravados em resultados.json`);
}
main().catch(e => { console.error(e); process.exit(1); });
