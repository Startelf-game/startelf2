'use strict';

const BLUE_ICONS={
  gear:'<path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.5"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18"/>',
  chart:'<path d="M3 21h19M5 20v-6h4v6m2 0V9h4v11m2 0V4h4v16"/>',
  news:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8m-8 4h8m-8 4h5"/>',
  target:'<circle cx="11" cy="13" r="9"/><circle cx="11" cy="13" r="5"/><path d="m11 13 9-9m-4 0 4 0v4"/>',
  trophy:'<path d="M7 3h10v7a5 5 0 0 1-10 0V3zm10 2h4v2a4 4 0 0 1-4 4M7 5H3v2a4 4 0 0 0 4 4m5 4v5m-4 1h8"/>',
  coins:'<ellipse cx="9" cy="7" rx="6" ry="3"/><path d="M3 7v4c0 4 12 4 12 0V7M3 11v4c0 4 12 4 12 0v-4m2-4c3 0 4 1 4 3v6c0 2-2 3-4 3h-2"/>',
  wallet:'<rect x="3" y="5" width="18" height="15" rx="2"/><path d="M3 8V5l13-3m5 9h-5a2 2 0 0 0 0 4h5"/>',
  people:'<circle cx="12" cy="7" r="3"/><path d="M6 20v-2a6 6 0 0 1 12 0v2M5 11a2 2 0 1 0-3-3m17 3a2 2 0 1 1 3-3M5 14a3 3 0 0 0-3 3v2m17-5a3 3 0 0 1 3 3v2"/>',
  star:'<path d="m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/>',
  bench:'<path d="M3 10V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v3M2 17v-4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4zM4 17v3m16-3v3"/>',
  scout:'<circle cx="6" cy="15" r="4"/><circle cx="18" cy="15" r="4"/><path d="m2 14 3-8a3 3 0 0 1 5 2v7m4 0V8a3 3 0 0 1 5-2l3 8m-12-2h4"/>',
  swap:'<path d="M4 8h15m-4-4 4 4-4 4m5 4H5m4-4-4 4 4 4"/>',
  exit:'<path d="M12 4H4v16h8m-2-8h11m-4-4 4 4-4 4"/>',
  home:'<path d="m2 12 10-9 10 9M5 10v11h5v-6h4v6h5V10"/>',
  plane:'<path d="m21 3-7 18-3-8-8-3 18-7zM11 13l5-5"/>',
  school:'<path d="m2 9 10-5 10 5-10 5-10-5zm4 2v6c4 3 8 3 12 0v-6m4-2v7"/>',
  building:'<path d="M2 8h20L12 3 2 8zm2 3v7m5-7v7m6-7v7m5-7v7M2 21h20"/>',
  stadium:'<ellipse cx="12" cy="8" rx="10" ry="4"/><path d="M2 8v7c0 2 4 4 10 4s10-2 10-4V8M7 7V3m10 4V3m-9 12v4m8-4v4"/>',
  fitness:'<path d="M2 9v6m4-9v12m12-12v12m4-9v6M6 12h12"/>',
  ball:'<circle cx="12" cy="12" r="9"/><path d="m12 7 5 4-2 5H9l-2-5 5-4zm0 0V3m5 8 4-1m-6 6 2 4m-8-4-2 4m0-9-4-1"/>',
  tactics:'<path d="M3 20c1-8 6-12 15-15m-5-1 6 1-2 6M4 4l4 4m0-4L4 8"/><circle cx="18" cy="17" r="3"/>',
  speed:'<path d="M4 19a9 9 0 1 1 16 0M12 14l4-5m-4-3v2M6 9l2 2m10 0 2-1"/>',
  chevron:'<path d="m9 6 6 6-6 6"/>', play:'<path d="M8 4l13 8-13 8z" fill="currentColor"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',check:'<path d="m5 12 4 4L19 6"/>'
};
function blueIcon(name){
  return `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${BLUE_ICONS[name]||""}</svg>`;
}
function blueBrand(){
  return '<button class="brand blue-brand" data-act="go" data-to="home" aria-label="STARTELF 2 Hauptmenü"><i aria-hidden="true"></i>Startelf <span>2</span></button>';
}
function blueHeader(back="home",caption="",c=null){
  return `<header class="blue-header">${blueBrand()}${caption?`<span class="desktop-only header-caption">${esc(caption)}</span>`:""}
    <div class="topright">${c?`<button class="header-icon" data-act="career-inbox" aria-label="Posteingang">${blueIcon("mail")}${c.event||c.inbox?.some(m=>!m.read)?'<i class="unread-dot"></i>':""}</button>`
      :`<span class="coin" aria-label="Manager-Coins">◇ ${num(data.profile.coins)}</span>`}
      <button class="header-icon" data-act="go" data-to="settings" aria-label="Einstellungen">${blueIcon("gear")}</button>
      ${back!=="home"?`<button class="header-icon" data-act="go" data-to="${back}" aria-label="Zurück">←</button>`:""}
    </div></header>`;
}
function blueTitle(icon,label,action=""){
  return `<div class="glass-title">${blueIcon(icon)}<h3>${esc(label)}</h3>${action}</div>`;
}
function blueLink(label,act,attrs=""){
  return `<button type="button" class="glass-link" data-act="${act}" ${attrs} aria-label="${esc(label)}">${blueIcon("chevron")}</button>`;
}
function bluePanel(icon,title,body,action="",extra=""){
  return `<section class="panel glass-panel ${extra}">${blueTitle(icon,title,action)}${body}</section>`;
}
function blueMetrics(items){
  return `<div class="blue-metrics">${items.map(([icon,label,value])=>`<div class="blue-metric">${blueIcon(icon)}<span>${esc(label)}</span><b>${esc(value)}</b></div>`).join("")}</div>`;
}
function blueSeason(c){
  const first=leagueOf(c.club).season.match(/^(\d{4})(?:-(\d{2,4}))?$/);
  if(!first)return "Saison "+c.season;
  const year=Number(first[1])+c.season-1;
  return "Saison "+year+(first[2]?"/"+String(year+1).slice(-2):"");
}
function blueMoney(amount){
  if(Math.abs(amount)<1e6)return money(amount);
  const number=new Intl.NumberFormat("de-AT",{minimumFractionDigits:1,maximumFractionDigits:1});
  return number.format(amount/1e6)+" Mio. €";
}
function blueHero(c,detail="",extra="",classes=""){
  return `<section class="blue-hero ${classes}"><div class="club-identity">
    ${badge(c.club,true)}<div><h2>${esc(club(c.club)[0])}</h2><p>${esc(detail||blueSeason(c))}</p></div>
  </div>${extra}</section>`;
}
function blueFixture(f,c=null){
  return `<div class="blue-fixture">${[f[0],f[1]].map(id=>`<div class="club-side">${badge(id,true)}<b>${esc(club(id)[0])}</b>${c?`<small class="fixture-strength">${esc(fixtureStrength(c,id))}</small>`:""}</div>`).join('<span class="versus">–</span>')}</div>`;
}
function blueFixtureLabel(c){
  const meta=fixtureMeta(c);
  return meta?cupName(meta.key)+" · "+meta.label:careerLeagueName(c)+" · "+(c.day+1)+". Spieltag";
}
function blueForm(results){
  return `<div class="form-badges">${results.length?results.map(r=>`<span class="${r.out}" aria-label="${({S:"Sieg",U:"Unentschieden",N:"Niederlage"})[r.out]||"Ergebnis"}">${esc(r.out)}</span>`).join(""):'<span class="U">–</span>'}</div>`;
}
function blueRows(rows){
  return `<dl class="glass-rows">${rows.map(([icon,label,value])=>`<div><dt>${blueIcon(icon)}${esc(label)}</dt><dd>${esc(value)}</dd></div>`).join("")}</dl>`;
}
function blueManager(){
  return `<section class="panel manager-brief"><div class="manager-photo" aria-hidden="true"></div>
    <div><span class="muted small">Manager</span><strong>${esc(data.profile.name)}</strong></div></section>`;
}
function blueUpcoming(c){
  const next=pendingCup(c);
  const safe=c.schedule.slice(c.day,c.day+(next?2:3)).map((round,index)=>{
    const fixture=round.find(pair=>pair.includes(c.club));
    return {fixture,label:(c.day+index+1)+". Spieltag"};
  });
  return next?[{fixture:[next.p.a,next.p.b],label:next.r.label},...safe]:safe;
}
function blueCalendar(c){
  const fixtures=blueUpcoming(c).filter(x=>x.fixture);
  return fixtures.length?`<div class="calendar-items">${fixtures.map(({fixture,label})=>{
    const home=fixture[0]===c.club, opponent=fixture[home?1:0];
    return `<div><span class="date-pill">${esc(label)}</span><b>${esc(club(opponent)[0])}</b>
      <span class="place-icon" aria-label="${home?"Heimspiel":"Auswärtsspiel"}">${blueIcon(home?"home":"plane")}</span></div>`;
  }).join("")}</div>`:'<p class="card-empty">Keine weiteren Spiele in dieser Saison.</p>';
}
function blueDomesticCup(c){
  const key="dom:"+leagueOf(c.club).country;
  return c.world?.cups?.find(t=>t.key===key&&t.teams.includes(c.club));
}
function blueGoals(c){
  const rank=standings(c).findIndex(r=>r.i===c.club)+1;
  const cup=blueDomesticCup(c);
  const targets=[
    ["Top 6 in der Liga",c.day>0&&rank<=6],
    ...(cup?[["Viertelfinale im "+cup.name,cup.rounds.some(r=>r.label.startsWith("Viertelfinale")&&r.pairs.some(p=>p.a===c.club||p.b===c.club))]]:[]),
    ["Nachwuchs fördern",c.academy?.graduates?.some(p=>p.month>=(c.season-1)*12)]
  ];
  return `<ul class="objective-list">${targets.map(([label,achieved])=>`<li><span class="objective-dot ${achieved?"done":""}" aria-label="${achieved?"Erreicht":"Offen"}">${achieved?blueIcon("check"):""}</span>${esc(label)}</li>`).join("")}</ul>`;
}
function blueNews(c,f){
  const lines=[], last=c.results.at(-1), opp=f?.find(id=>id!==c.club);
  if(c.event)lines.push(["Entscheidung offen",({offer:"Ein Transferangebot ist eingegangen.",contract:"Ein Spielervertrag läuft aus.",injury:"Ein Spieler steht verletzungsbedingt nicht zur Verfügung.",season:"Der Saisonrückblick ist verfügbar."})[c.event.type]||"Im Posteingang wartet eine Entscheidung."]);
  if(last)lines.push(["Letztes Ergebnis",`${club(c.club)[0]} ${last.gf}:${last.ga} ${club(last.opp)[0]}`]);
  if(opp!==undefined)lines.push([f[0]===c.club?"Nächstes Heimspiel":"Nächstes Auswärtsspiel",club(opp)[0]]);
  return lines.length?`<ul class="news-list">${lines.slice(0,2).map(([title,copy])=>`<li><b>${esc(title)}</b><span>${esc(copy)}</span></li>`).join("")}</ul>`
    : '<p class="card-empty">Aktuell gibt es keine Neuigkeiten.</p>';
}
function blueCentral(c){
  const fixture=nextFixture(c);
  const active=c.match&&!c.match.done;
  const call=active?["Fortsetzen","resume-match"]:c.event?["Entscheidung treffen","show-event"]:
    fixture?["Weiter zum Spieltag","start-match"]:["Neue Saison starten","next-season"];
  const rank=standings(c).findIndex(row=>row.i===c.club)+1;
  const mainAction=`<button class="blue-main-action" data-act="${call[1]}">${blueIcon("play")}<span>${call[0]}</span>${blueIcon("chevron")}</button>`;
  const form=`<div class="blue-form-line"><span>Aktuelle Form</span>${blueForm(c.results.slice(-5))}</div>`;
  const fixtureCard=fixture?bluePanel("calendar","Nächstes Spiel",`${blueFixture(fixture,c)}
    <div class="fixture-caption">${blueIcon("trophy")}<span>${esc(blueFixtureLabel(c))}</span></div>
    ${active?"":`<div class="coach-quick-actions">
      ${btn("Vorschlag übernehmen","coach-apply","","primary")}
      ${btn("Gegneranalyse","coach-advice","","ghost")}
    </div>`}`,"","central-next"):
    bluePanel("calendar","Nächstes Spiel",'<p class="card-empty">Die Saison ist abgeschlossen.</p>',"","central-next");
  return `${blueHero(c,"",form+mainAction,"central-hero")}
    <div class="blue-grid central-overview">
      ${blueManager()}
      ${fixtureCard}
      ${bluePanel("chart","Vereinsstatus",blueRows([["star","Teamstärke",Math.round(strength(c))],["coins","Budget",blueMoney(c.budget)],["chart","Tabellenplatz",c.day?rank+".":"–"]]),"","central-status")}
    </div>
    ${bluePanel("news","Neuigkeiten",blueNews(c,fixture),blueLink("Posteingang öffnen","career-inbox"))}
    <div class="blue-grid blue-halves">
      ${bluePanel("target","Saisonziele",blueGoals(c),blueLink("Verein öffnen","go",'data-to="club"'))}
      ${bluePanel("calendar","Kalender",blueCalendar(c),blueLink("Spielplan öffnen","open-league-fixtures"))}
    </div>`;
}

let bluePlayerId=null, blueSelectedSlot=null, blueMatchTab="live";
function blueName(p){return p?.name?.trim().split(/\s+/).at(-1)||"Leer";}
function bluePlayerCard(p,pos,act,attributes,classes=""){
  return `<button type="button" class="blue-player-card ${classes}${p?.inj?" injured":""}" data-act="${act}" ${attributes}
    aria-label="${esc(p?pos+" "+p.name+" · Stärke "+p.r:pos+" frei")}">
    ${portrait(p,"card-face")}<span class="player-grade"><span>${esc(pos)}</span><b>${p?.r??"–"}</b></span>
    <span class="player-name">${esc(blueName(p))}</span></button>`;
}
function blueFormation(c,isMatch=false){
  const field=`<svg class="formation-lines" viewBox="0 0 400 258" preserveAspectRatio="none" aria-hidden="true">
    <g fill="none" stroke="#dcf2ff" stroke-width="1.75" opacity=".8"><path d="M42 14h316l35 231H7zM25 129h350"/>
    <path d="M139 14l-3 37h128l-3-37m-106 0-1 15h92l-1-15M102 245l8-51h180l8 51m-143 0 2-29h86l2 29"/>
    <ellipse cx="200" cy="129" rx="39" ry="27"/><path d="M178 51a24 15 0 0 0 44 0M172 193a28 17 0 0 1 56 0"/></g></svg>`;
  const slots=FORM[c.formation];
  const cards=slots.map(([pos,x,y],i)=>{
    const p=c.players.find(player=>player.id===c.lineup[i]);
    return bluePlayerCard(p,pos,"blue-squad-player",`data-slot="${i}" style="--x:${x}%;--y:${y}%"`,
      (blueSelectedSlot===i||bluePlayerId===null&&blueSelectedSlot===null&&i===slots.length-1)?"selected":"");
  }).join("");
  const picker=isMatch?`<span class="formation-picker">${esc(c.formation)}</span>`
    :`<label class="formation-picker"><span>Formation</span><select data-setting="formation" aria-label="Formation">${Object.keys(FORM).map(name=>`<option ${c.formation===name?"selected":""}>${name}</option>`).join("")}</select></label>`;
  return `<section class="blue-hero formation-panel"><div class="formation-head">${picker}
    ${isMatch?"":btn("Beste Elf","auto-lineup","","ghost")}</div><div class="blue-pitch">${field}${cards}</div></section>`;
}
function bluePlayerDetail(c,isMatch=false){
  const fallback=c.players.find(p=>p.id===(c.lineup[10]||c.lineup.find(Boolean)));
  const p=c.players.find(player=>player.id===bluePlayerId)||fallback;
  if(!p){
    if(blueSelectedSlot!==null&&!isMatch)return bluePanel("people","Freie Position",btn("Position besetzen","lineup-slot",`data-slot="${blueSelectedSlot}"`,"primary"));
    return "";
  }
  if(blueSelectedSlot!==null&&!c.lineup[blueSelectedSlot]&&!isMatch){
    return bluePanel("people","Freie Position",btn("Position besetzen","lineup-slot",`data-slot="${blueSelectedSlot}"`,"primary"));
  }
  const slot=c.lineup.indexOf(p.id);
  const [first,...rest]=p.name.trim().split(/\s+/);
  const name=rest.join(" ")||first;
  const action=isMatch&&!c.match.done?btn("Wechsel","match-subs",c.match.sub>=5?"disabled":"","ghost"):
    isMatch?"":slot>=0?btn("Spieler wechseln","lineup-slot",`data-slot="${slot}"`,"ghost"):
    btn("Einsetzen","player-select",`data-id="${p.id}" ${p.inj?"disabled":""}`,"ghost");
  const importedLabels=["Tempo","Abschluss","Pässe","Dribbling","Verteidigung","Physis"];
  const academy=p.academyTraits;
  const traits=Array.isArray(p.attributes)?p.attributes.map((v,i)=>[importedLabels[i],v]):
    academy?[["Technik",academy.technik],["Athletik",academy.athletik],["Taktik",academy.taktik]]:[];
  traits.sort((a,b)=>b[1]-a[1]);
  return `<section class="panel glass-panel selected-player">
    <div class="selected-photo">${portrait(p,"detail")}</div>
    <div class="selected-name">${rest.length?`<span>${esc(first)}</span>`:""}<h3>${esc(name)}</h3>
      <span class="pos-pill">${esc(p.pos)}</span><b class="selected-rating"><small>GES</small>${p.r}</b></div>
    <div class="selected-facts">${blueRows([["calendar","Alter",p.age+" Jahre"],["fitness","Fitness",p.fitness+" %"],
      ["coins","Marktwert",blueMoney(marketValue(p))],["news","Vertrag",p.contract+" Mon."],
      ["ball","Saisonminuten",(p.minutesSeason===c.season?p.seasonMinutes??0:0)+" Min."]])}</div>
    <div class="player-skills"><div>${traits.length?`${blueIcon("star")}<strong>Stärken</strong> ${traits.slice(0,3).map(([name])=>`<span>${esc(name)}</span>`).join("")}`
      :`<strong>Potenzial</strong><span>${p.pot??p.r}</span>`}</div>${action}</div>
    </section>`;
}
function blueBench(c){
  const rows=c.players.filter(p=>!c.lineup.includes(p.id)).sort((a,b)=>b.r-a.r);
  return bluePanel("bench","Ersatzbank",rows.length?`<div class="bench-scroll">${rows.map(p=>bluePlayerCard(p,p.pos,
    "blue-squad-player",`data-id="${esc(p.id)}"`,p.id===bluePlayerId?"selected":"")).join("")}</div>`
    :'<p class="card-empty">Keine Spieler auf der Ersatzbank.</p>',"","bench-panel");
}
function blueSquadBoard(c,isMatch=false){
  return `<div class="squad-board">${blueFormation(c,isMatch)}${bluePlayerDetail(c,isMatch)}</div>`+blueBench(c);
}
function blueSquadSummary(c){
  const n=c.players.length||1;
  const age=c.players.reduce((sum,p)=>sum+p.age,0)/n;
  const fitness=Math.round(c.players.reduce((sum,p)=>sum+p.fitness,0)/n);
  return blueHero(c,"Kaderübersicht",blueMetrics([["people","Spieler",n],["calendar","Ø Alter",num(Math.round(age*10)/10)+" J."],
    ["star","Beste Elf",Math.round(strength(c))],["fitness","Fitness",fitness+" %"]]));
}

function blueTransferKey(p){return p.sourceId||p.id;}
function blueTransferPlayer(c,id){
  return c.market.find(p=>p.id===id)||c.transferWishlist?.find(p=>p.id===id);
}
function blueTransferRow(c,p,kind){
  const listed=(c.transferWishlist||[]).some(saved=>blueTransferKey(saved)===blueTransferKey(p));
  const clubName=p.fromClub!==undefined?CLUBS[p.fromClub]?.[0]:null;
  const buy=kind!=="departure";
  const price=buy?listedTransferFee(p):marketValue(p);
  return `<div class="blue-transfer-row">${portraitButton(p)}<div class="transfer-person"><b>${esc(p.name)}</b>
    <span>${esc(p.pos)} · ${p.age} Jahre</span></div>
    <div class="transfer-ovr"><small>GES</small><b>${p.r}</b></div>
    <div class="transfer-price"><small>Marktwert</small><b>${esc(blueMoney(marketValue(p)))}</b></div>
    ${clubName?`<span class="transfer-club" title="${esc(clubName)}">${badge(p.fromClub)}<span>${esc(clubName)}</span></span>`:""}
    <div class="transfer-buttons">${buy?`<button class="icon-round" data-act="wishlist-toggle" data-id="${esc(p.id)}"
      aria-label="${listed?"Von der Wunschliste entfernen":"Auf die Wunschliste setzen"}" aria-pressed="${listed}">${blueIcon(listed?"check":"plus")}</button>`:""}
    ${buy?`<button class="icon-round" data-act="buy-player" data-id="${esc(p.id)}" ${price>c.budget?"disabled":""} aria-label="${esc(p.name)} verpflichten"
      title="${esc(money(price))}">${blueIcon("chevron")}</button>`:
      `<button class="icon-round" data-act="player-portrait" data-id="${esc(p.id)}" aria-label="Spieler ansehen">${blueIcon("chevron")}</button>`}</div></div>`;
}
function blueTransfers(c){
  const sum=c.players.reduce((total,p)=>total+marketValue(p),0);
  const wages=c.players.reduce((total,p)=>total+(p.wage||0),0)*12;
  const shortlist=c.transferWishlist||[];
  const offer=c.event?.type==="offer"?c.players.find(p=>p.id===c.event.id):null;
  const recent=c.soldPlayers||[];
  const worldTransfers=(c.world.opponents?.transfers||[]).filter(t=>t.from!==c.club&&t.to!==c.club)
    .slice(-5).reverse();
  return `${blueHero(c,"",blueMetrics([["coins","Transferbudget",blueMoney(c.budget)],["wallet","Kaderwert",blueMoney(sum)],
    ["people","Gehälter / Jahr",blueMoney(wages)]]))}
    <div class="transfer-pairs transfer-overview">${bluePanel("swap","Verhandlungen",offer?`${blueTransferRow(c,offer,"departure")}${btn("Transferangebot öffnen","show-event","","primary")}`:
      '<p class="card-empty">Derzeit gibt es keine offenen Angebote.</p>')}
    ${bluePanel("exit","Abgänge",recent.length?`<ul class="news-list">${recent.slice(-3).reverse().map(p=>`<li><b>${esc(p.name)}</b><span>${esc(blueMoney(p.fee))} · Saison ${p.season}</span></li>`).join("")}</ul>`
      :'<p class="card-empty">Bisher sind keine Abgänge erfasst.</p>')}
    ${bluePanel("swap","Transfers anderer Vereine",worldTransfers.length?`<ul class="news-list">${worldTransfers.map(t=>
      `<li><b>${esc(t.name)} · ${blueMoney(t.fee)}</b><span>${esc(club(t.from)[0])} → ${esc(club(t.to)[0])}</span></li>`).join("")}</ul>`:
      '<p class="card-empty">Die KI-Vereine handeln im Sommer und zur Saisonhälfte.</p>')}</div>
    <div class="transfer-pairs ${shortlist.length>=3?"transfer-paired-lists":""}">${bluePanel("star","Wunschliste",shortlist.length?shortlist.map(p=>blueTransferRow(c,p,"wishlist")).join(""):
      '<p class="card-empty">Spieler über das Plus im Scout-Bericht hinzufügen.</p>')}${bluePanel("scout","Scout-Bericht",c.market.length?c.market.map(p=>blueTransferRow(c,p,"scout")).join(""):
      '<p class="card-empty">Keine Angebote verfügbar.</p>',btn("Neue Suche","refresh-market","","ghost glass-title-action"))}</div>`;
}

let blueCompetitionsOpen=false;
function blueMiniTable(c){
  const ranks=standings(c);
  const own=ranks.findIndex(row=>row.i===c.club);
  const visible=ranks.slice(0,5);
  if(own>=5)visible[4]=ranks[own];
  return `<table class="blue-mini-table"><thead><tr><th>#</th><th>Verein</th><th>Sp</th><th>Tore</th><th>Pkt</th></tr></thead>
    <tbody>${visible.map(row=>`<tr class="${row.i===c.club?"own":""}"><td>${ranks.indexOf(row)+1}</td>
    <td><button class="mini-club" data-act="opponent-roster" data-team="${row.i}" title="${esc(club(row.i)[0])}">${badge(row.i)}<span>${esc(club(row.i)[0])}</span></button></td><td>${row.p}</td><td>${row.gf}:${row.ga}</td><td><b>${row.pts}</b></td></tr>`).join("")}</tbody></table>`;
}
function blueLastResults(c){
  const last=c.results.slice(-3).reverse();
  return last.length?`<div class="recent-results">${last.map(r=>`<div>
    <span title="${esc(club(r.opp)[0])}">${badge(r.opp)}<span class="result-opponent">${esc(club(r.opp)[1])}</span></span>
    <b>${r.gf}:${r.ga}</b>${blueForm([r])}</div>`).join("")}</div>`:'<p class="card-empty">Noch keine Ergebnisse.</p>';
}
function blueCupTimeline(c,t){
  const rounds=t.rounds.filter((r,i)=>i===t.index||r.pairs.some(p=>p.a===c.club||p.b===c.club));
  const recent=rounds.slice(-5);
  const plan=recent.map(r=>{
    const i=t.rounds.indexOf(r);
    const own=r.pairs.find(p=>p.a===c.club||p.b===c.club);
    const done=i<t.index||t.finished;
    const won=done&&own?.winner===c.club;
    return `<li class="${!t.finished&&i===t.index?"current":won?"won":""}"><span>${esc(r.label)}</span><i>${won?blueIcon("check"):""}</i></li>`;
  }).join("");
  const stage=t.finished?t.winner===c.club?"Sieger":"Abgeschlossen":t.rounds[t.index]?.label||"Auslosung";
  return `<section class="panel glass-panel"><div class="glass-title">${trophyImage(t.key)}<div>
    <h3>${esc(t.name)}</h3><span class="muted small">${esc(stage)}</span></div>
    ${blueLink("Pokal öffnen","competition-open",`data-to="${esc(t.key)}"`)}</div>
    ${plan?`<ol class="cup-timeline">${plan}</ol>`:""}</section>`;
}
function blueCompetitions(c){
  if(blueCompetitionsOpen)return `<div class="competition-detail-view">
    ${btn("← Wettbewerbsübersicht","competition-back","","ghost")}${competitionsWorld(c)}</div>`;
  const fixture=nextFixture(c), cup=blueDomesticCup(c);
  return `${blueHero(c)}
    ${fixture?bluePanel("calendar","Nächstes Spiel",`<div class="competition-fixture">${blueFixture(fixture)}
      <div class="fixture-caption">${blueIcon("trophy")}<span>${esc(blueFixtureLabel(c))}</span></div></div>`,"","match-preview-panel"):""}
    <div class="blue-grid blue-halves">
      ${bluePanel("trophy",careerLeagueName(c),blueMiniTable(c),blueLink("Ganze Tabelle öffnen","competition-open",'data-to="league"'))}
      ${bluePanel("ball","Letzte Ergebnisse",blueLastResults(c))}
    </div>
    ${cup?blueCupTimeline(c,cup):""}
    <div class="blue-grid blue-halves">
      ${bluePanel("calendar","Kalender",blueCalendar(c),blueLink("Spielplan öffnen","open-league-fixtures"))}
      ${bluePanel("target","Saisonziele",blueGoals(c))}
    </div>
    ${btn("Alle Wettbewerbe und Saisonarchiv","competition-open",'data-to="league"',"ghost")}`;
}

function blueInfrastructure(c,academy){
  return `<div class="facility-list">${[["stadium","Stadion",facilityLevel(c,"stadium")],["building","Medizinzentrum",facilityLevel(c,"medicine")],["tactics","Trainingsanlage",academy.upgrades.training],["scout","Scouting",academy.upgrades.scouting]].map(([icon,label,value])=>`
    <div>${blueIcon(icon)}<span>${label}</span><div class="facility-meter" aria-hidden="true">${Array.from({length:4},(_,i)=>`<i class="${i<value?"filled":""}"></i>`).join("")}</div><b>${value}/4</b></div>`).join("")}</div>`;
}
function blueClub(c){
  const a=ensureAcademy(c), talents=(a.roster.length?a.roster:[...a.candidates,...(a.extraCandidates||[])]).slice().sort((x,y)=>y.pot-x.pot).slice(0,2);
  const wages=c.players.reduce((sum,p)=>sum+(p.wage||0),0)*12;
  const academyRows=talents.length?talents.map(p=>`<div class="talent-mini">${portraitButton(p)}<div><b>${esc(p.name)}</b>
    <span>${esc(p.pos)} · ${p.age} Jahre</span></div><div class="talent-potential"><small>Potenzial</small><b>${p.pot}</b></div></div>`).join("")
    :'<p class="card-empty">Aktuell sind keine Talente verfügbar.</p>';
  const history=c.history.slice().reverse().map(h=>`<div class="cardline"><div><b>Saison ${h.season}</b>
    <span class="small muted">Platz ${h.rank} · ${h.points} Punkte</span></div>
    ${btn("Tabelle","season-detail",`data-season="${h.season}"`)}</div>`).join("");
  return `${blueHero(c,"",`<p class="club-league-line">${blueIcon("trophy")}${esc(careerLeagueName(c))}</p>`)}
    <div class="blue-grid blue-halves">
      ${bluePanel("building","Vereinsprofil",blueRows([["trophy","Liga",careerLeagueName(c)],["ball","Spiele",c.stats.played],["star","Titel",c.trophies.length]]))}
      ${bluePanel("coins","Finanzen",blueRows([["wallet","Budget",blueMoney(c.budget)],["people","Gehälter / Jahr",blueMoney(wages)],["stadium","Heimspieleinnahmen",blueMoney(c.matchdayIncome??0)],
        ...(c.shop?.stadiumGames>0?[["stadium","Stadion-Aktion",c.shop.stadiumGames+" Heimspiele"]]:[])]))}
    </div>
    ${bluePanel("stadium","Infrastruktur",blueInfrastructure(c,a),blueLink("Stadion & Medizin","infrastructure-open"))}
    <div class="blue-grid blue-halves club-overview">
      ${bluePanel("people","Mitarbeiter",blueManager()+'<p class="small muted">Co-Trainer</p>',blueLink("Gegneranalyse öffnen","coach-advice"),"club-staff")}
      ${bluePanel("school","Jugendakademie",academyRows+`<p class="card-empty">${a.roster.length} in Ausbildung · ${a.candidates.length+(a.extraCandidates?.length??0)} zur Auswahl</p>`,blueLink("Jugendakademie öffnen","academy-open",'data-to="roster"'))}
      ${bluePanel("target","Vereinsziele",blueGoals(c))}
    </div>
    ${c.retired?.length?bluePanel("people","Karriere beendet",
      c.retired.slice(-6).reverse().map(p=>`<div class="cardline"><span>${esc(p.name)} · ${p.age} Jahre</span><b>Saison ${p.season}</b></div>`).join("")):""}
    <details class="panel glass-panel"><summary>Ligastatus und Saisonarchiv</summary>
      ${movementPanel(c)}${history||'<p class="card-empty">Noch keine abgeschlossene Saison.</p>'}
      ${btn("Karriere archivieren","archive","","ghost danger")}</details>`;
}

function blueMatchScore(c,m){
  const own=m.home===c.club;
  const state=m.shootout?"i. E.":m.done?"Abpfiff":playing?"LIVE":"Pause";
  const label=m.cupKey?cupName(m.cupKey)+" · "+m.cupLabel:careerLeagueName(c)+" · "+(m.done?c.day:c.day+1)+". Spieltag";
  return `<section class="blue-hero live-score"><p class="live-competition">${blueIcon("trophy")}${esc(label)}</p>
    <div class="blue-fixture"><div class="club-side">${badge(m.home,true)}<b>${esc(club(m.home)[0])}</b></div>
    <div class="live-center"><div class="live-clock"><span class="${playing&&!m.done?"on":""}">${state}</span><b>${m.minute}′</b></div>
    <strong>${own?m.gf:m.ga} – ${own?m.ga:m.gf}</strong>
    ${m.aggregate?`<small>Gesamt ${m.aggregate.join(":")}</small>`:""}
    ${m.penWinner!==undefined?`<small>i. E. ${esc(club(m.penWinner)[0])}</small>`:""}</div>
    <div class="club-side">${badge(m.away,true)}<b>${esc(club(m.away)[0])}</b></div></div></section>`;
}
function blueScene(c,m){
  const last=m.feed[0];
  const player=m.path?.playerId&&c.players.find(p=>p.id===m.path.playerId);
  const who=m.path?.ours?c.club:(m.home===c.club?m.away:m.home);
  const kind=m.path?.kind;
  const title=m.done?"Spiel beendet":!m.minute?"Anpfiff":kind==="goal"?"Tor!":kind==="shot"?"Abschluss":"Spielaufbau";
  return `<section class="blue-hero live-scene">
    <div class="scene-face">${player?portrait(player,"scene-portrait"):badge(m.minute?who:c.club,true)}</div>
    <div class="scene-copy"><div><span class="scene-pill">${blueIcon("target")} Aktuelle Szene</span><strong>${m.minute}′</strong></div>
      <h2>${esc(title)}</h2><p>${esc(last?.text||"Das Spiel beginnt.")}</p></div></section>`;
}
function blueTicker(m,all=false){
  return bluePanel("news",all?"Spielverlauf":"Liveticker",`<ol class="blue-ticker${all?" blue-ticker-full":""}" aria-live="${playing?"off":"polite"}">${m.feed.slice(0,all?80:8).map((f,i)=>{
    const goal=/^(TOR!|Tor für)/.test(f.text), swap=f.text.startsWith("Wechsel:"), shot=/Torwart|schießt/.test(f.text), interval=/Halbzeit|Abpfiff/.test(f.text);
    return `<li class="${goal?"is-goal":i===0?"is-latest":""}"><time>${f.min}′</time>${blueIcon(goal?"ball":swap?"swap":shot?"target":interval?"speed":"tactics")}
      <span>${esc(f.text)}</span></li>`;
  }).join("")}</ol>`);
}
function blueMatchStats(m){
  const possession=m.possTotal?Math.round(m.possOwn/m.possTotal*100):50;
  const stats=[["Ballbesitz",possession,100-possession,"%"],["Schüsse",m.sf,m.sa,""],
    ...(m.xgOwn!=null||m.xgOpp!=null?[["xG",m.xgOwn||0,m.xgOpp||0,""]]:[]),["Tore",m.gf,m.ga,""]];
  const fmt=value=>num(Math.round(value*100)/100);
  return bluePanel("chart","Spielstatistik",stats.map(([label,own,opp,unit])=>`<div class="live-stat">
    <div><b>${fmt(own)}${unit}</b><span>${label}</span><b>${fmt(opp)}${unit}</b></div>
    <div class="live-meter"><i style="width:${own+opp?own/(own+opp)*100:50}%"></i></div></div>`).join(""));
}
function blueMatchActions(m){
  const actions=[["tactics","Taktik","match-tactics",""],["swap","Wechsel","match-subs",m.sub>=5?"disabled":""],
    ["people","Team","match-view",'data-to="lineup"'],["gear","Einstellungen","match-options",""]];
  return bluePanel("tactics","Taktische Aktionen",`<div class="tactical-actions">${actions.map(([icon,name,act,attr])=>
    `<button class="button" data-act="${act}" ${attr}>${blueIcon(icon)}${name}</button>`).join("")}</div>`);
}
function blueSpeeds(all=false){
  const options=[[1,"Langsam"],[2,"Normal"],[4,"Schnell"]];
  if(all||matchSpeed===8)options.push([8,"8×"]);
  return bluePanel("speed","Spieltempo",`<div class="blue-speeds">${options.map(([value,label])=>
      `<button data-act="speed" data-speed="${value}" class="${matchSpeed===value?"active":""}" aria-pressed="${matchSpeed===value}">${label}</button>`).join("")}</div>`);
}
function blueShootout(c,m){
  const s=m.shootout, teams=[c.club,m.home===c.club?m.away:m.home];
  const kicks=side=>s.kicks.filter(k=>k.side===side).slice(-5).map(k=>
    `<span class="penalty-dot ${k.outcome==="Tor"?"scored":"missed"}" title="${esc(k.name+" · "+k.outcome)}">${k.outcome==="Tor"?"✓":"×"}</span>`).join("");
  const heading=s.winner!==null?club(s.winner)[0]+" gewinnt":s.kicks.length>=10?"Sudden Death":"Die ersten fünf Schüsse";
  return bluePanel("target","Elfmeterschießen",`
    <div class="penalty-score">${teams.map((id,i)=>`<div>${badge(id)}<b>${esc(club(id)[0])}</b><strong>${s.score[i]}</strong><div class="penalty-kicks">${kicks(i)}</div></div>`).join("")}</div>
    <p class="penalty-state"><b>${esc(heading)}</b></p>
    <div aria-live="polite">${s.kicks.slice(-3).reverse().map(k=>`<div class="cardline"><span>${esc(k.name)}</span><b>${esc(k.outcome)}</b></div>`).join("")}</div>
    ${m.done?"":`<div class="row wrap">${btn("Nächster Elfmeter","penalty-kick","","primary")}${btn(playing?"Pause":"Automatisch abspielen","toggle-match","","ghost")}</div>`}
  `);
}
function blueMatch(c){
  const m=c.match;
  if(!m)return blueCentral(c);
  if(m.shootout)return blueMatchScore(c,m)+blueShootout(c,m)+
    (m.done?btn("Zur Vereinszentrale","finish-view","","primary wide"):"");
  let body;
  switch(blueMatchTab){
    case "lineup":body=blueSquadBoard(c,true);break;
    case "tactics":body=tactics(c,true);break;
    case "stats":body=blueMatchStats(m);break;
    case "history":body=blueTicker(m,true);break;
    default:body=blueScene(c,m)+`<div class="blue-grid match-grid">${blueTicker(m)}
      <div class="blue-stack">${blueMatchStats(m)}${m.done?"":blueMatchActions(m)+blueSpeeds()}</div></div>`;
  }
  const action=m.done?"Zur Vereinszentrale":playing?"Pause":"Spiel fortsetzen";
  const instant=m.done?"":btn("Sofort simulieren","instant","","primary wide");
  return `<div class="match-view ${blueMatchTab==="live"?"match-view-live":""}">${blueMatchScore(c,m)}${instant}<div class="match-view-body">${body}</div><div class="match-footer">
    <button class="blue-main-action" data-act="${m.done?"finish-view":"toggle-match"}">${blueIcon("play")}<span>${action}</span>${blueIcon("chevron")}</button>
    </div></div>`;
}
