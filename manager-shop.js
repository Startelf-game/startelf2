"use strict";

const SHOP=[
  {id:"talent-token",category:"academy",type:"token",name:"Ausnahmetalent-Token",price:3600,
    desc:"Für eine neue Karriere. Ein 16-jähriges Talent deiner Wunschposition mit 95 Potenzial und 55–62 Stärke."},
  {id:"position-scout",category:"academy",type:"action",name:"Positionssichtung",price:350,
    desc:"Bei der nächsten Sichtung ist einer der zehn Plätze zusätzlich für deine Wunschposition vorgesehen."},
  {id:"second-look",category:"academy",type:"action",name:"Zweitsichtung",price:450,
    desc:"Tausche bei der aktuellen Sichtung ein Talent gegen ein neues derselben Position. Einmal pro Sichtung."},
  {id:"training-place",category:"academy",type:"action",name:"Akademie-Förderplatz",price:650,
    desc:"Ein Talent erhält sechs Spielmonate lang 25 % schnellere Entwicklung im Bereich unter Stärke 75."},
  {id:"targeted-search",category:"transfers",type:"action",name:"Gezielte Spielersuche",price:400,
    desc:"Der nächste Scout-Bericht bevorzugt deine Wunschposition und für dich bezahlbare Ablösen."},
  {id:"contract-joker",category:"transfers",type:"action",name:"Vertragsjoker",price:700,
    desc:"Verlängere den Vertrag eines Profis vorzeitig um zwölf Monate. Sein Gehalt steigt wie üblich um 10 %."},
  {id:"rehab",category:"club",type:"action",name:"Reha-Paket",price:500,
    desc:"Ein verletzter Spieler fällt ein Spiel kürzer aus. Die Wirkung greift nach dem Medizinbonus."},
  {id:"stadium-action",category:"club",type:"action",name:"Stadion-Aktion",price:800,
    desc:"Die nächsten drei Heimspiele bringen jeweils 15 % zusätzliche Spieltagseinnahmen."},
  {id:"upgrade-credit",category:"club",type:"action",name:"Ausbauzuschuss",price:1100,
    desc:"Der nächste Ausbau von Stadion, Medizinzentrum, Scouting oder Trainingsanlage kostet 10 % weniger. Du sparst bis zu 1 Mio. €."},
  {id:"touchline",category:"cosmetic",type:"outfit",name:"Flutlicht-Trainer",desc:"Kühler Blauton für dein Manager-Outfit.",price:350,art:"manager"},
  {id:"showcase",category:"cosmetic",type:"vitrine",name:"Pokalvitrine",desc:"Beleuchtete Glasvitrinen für deine gewonnenen Pokale.",price:450,art:"trophy"},
  {id:"classic",category:"cosmetic",type:"outfit",name:"Classic Edition",desc:"Warmer, klassischer Look.",price:350,art:"manager"},
  {id:"sport",category:"cosmetic",type:"outfit",name:"Matchday Edition",desc:"Kühler, sportlicher Look.",price:350,art:"manager"},
  {id:"warm",category:"cosmetic",type:"office",name:"Golden Hour",desc:"Warme Abendstimmung im Hub.",price:450,art:"desk"},
  {id:"blue",category:"cosmetic",type:"office",name:"Blue Hour",desc:"Kühle Abendstimmung im Hub.",price:450,art:"desk"},
];
const SHOP_CATEGORIES=[["academy","Akademie"],["transfers","Transfers"],["club","Verein"],["cosmetic","Kosmetik"]];
const SHOP_ACTIONS_PER_SEASON=2;
const SHOP_STYLE_TYPES=["outfit","office","vitrine"];
let shopCategory="academy";
let shopCareerId=null;

function shopActionsUsed(c){
  return c.shop?.usageSeason===c.season?c.shop.used:0;
}
function hasTalentToken(profile=data?.profile){
  return profile?.talentToken===true;
}
function validShopProfile(profile){
  return (profile.talentToken===undefined||typeof profile.talentToken==="boolean")&&
    SHOP_STYLE_TYPES.every(type=>{
      const style=type==="vitrine"&&profile.vitrine===undefined?"default":profile[type];
      return style==="default"||SHOP.some(item=>item.type===type&&item.id===style);
    });
}
function validCareerShop(c,safeId){
  const shop=c.shop;
  if(shop===undefined)return true;
  return !!shop&&typeof shop==="object"&&!Array.isArray(shop)&&
    (shop.usageSeason===undefined?shop.used===undefined:Number.isInteger(shop.usageSeason)&&shop.usageSeason>=1&&
      shop.usageSeason<=c.season&&Number.isInteger(shop.used)&&shop.used>=0&&shop.used<=SHOP_ACTIONS_PER_SEASON)&&
    (shop.intakePosition===undefined||ACADEMY_POS.includes(shop.intakePosition))&&
    (shop.secondLookMonth===undefined||Number.isInteger(shop.secondLookMonth)&&shop.secondLookMonth>=0)&&
    (shop.funding===undefined||shop.funding&&safeId(shop.funding.id)&&Number.isInteger(shop.funding.until)&&shop.funding.until>=0)&&
    (shop.stadiumGames===undefined||Number.isInteger(shop.stadiumGames)&&shop.stadiumGames>=0&&shop.stadiumGames<=3)&&
    (shop.subsidy===undefined||typeof shop.subsidy==="boolean")&&
    (shop.talentRedeemed===undefined||typeof shop.talentRedeemed==="boolean");
}
function equipShopStyle(type,id){
  if(!SHOP_STYLE_TYPES.includes(type))return false;
  if(id!=="default"&&(!data.profile.owned.includes(id)||!SHOP.some(item=>item.id===id&&item.type===type)))return false;
  data.profile[type]=id;
  return true;
}
function buyShopCollection(item){
  if(!item||data.profile.coins<item.price)return false;
  if(item.type==="token"){
    if(hasTalentToken())return false;
    data.profile.talentToken=true;
  }else if(SHOP_STYLE_TYPES.includes(item.type)){
    if(data.profile.owned.includes(item.id))return false;
    data.profile.owned.push(item.id);
    equipShopStyle(item.type,item.id);
  }else return false;
  data.profile.coins-=item.price;
  save();
  return true;
}
function redeemTalentToken(c,position){
  if(!hasTalentToken()||!ACADEMY_POS.includes(position)||c.shop?.talentRedeemed||data.careers.includes(c))return false;
  const a=ensureAcademy(c);
  const names=new Set([...c.players,...a.roster,...a.candidates].map(p=>p.name));
  const p=academyTalent(c,position,a.month,names,a.upgrades.scouting,{age:16,r:ri(c,55,62),pot:95});
  p.academyJoined=a.month;
  a.roster.push(p);
  (c.shop??={}).talentRedeemed=true;
  data.profile.talentToken=false;
  postCareerMail(c,"shop-talent-token",{title:"Ausnahmetalent aufgenommen",
    lines:[`${p.name} · ${p.pos}`,`16 Jahre · Stärke ${p.r} · Potenzial ${p.pot}`]});
  return true;
}
function talentTokenField(){
  if(!hasTalentToken())return "";
  return `<div><label for="career-talent-token">Ausnahmetalent-Token</label>
    <select id="career-talent-token" name="talent">
      <option value="">Für eine spätere Karriere aufheben</option>
      ${ACADEMY_POS.map(pos=>`<option value="${pos}">${pos} · Talent mit 95 Potenzial</option>`).join("")}
    </select></div>`;
}

function shopActionOptions(item,c){
  const a=c.academy, state=c.shop;
  const players=values=>values.map(p=>[p.id,`${p.name} · ${p.pos}`]);
  switch(item.id){
    case "position-scout":
      return state?.intakePosition?{reason:"Für die nächste Sichtung ist bereits eine Position eingeplant."}:
        {label:"Wunschposition",options:ACADEMY_POS.map(pos=>[pos,pos])};
    case "second-look":
      return a.intakeMonth===state?.secondLookMonth||!a.candidates.length?
        {reason:"Die Zweitsichtung ist erst bei der nächsten Talentsichtung verfügbar."}:
        {label:"Talent ersetzen",options:players(a.candidates)};
    case "training-place":{
      const active=state?.funding&&state.funding.until>a.month&&a.roster.some(p=>p.id===state.funding.id&&p.r<75&&p.r<p.pot);
      const eligible=a.roster.filter(p=>p.r<75&&p.r<p.pot&&p.age<=24);
      return active?{reason:"In der Akademie läuft bereits ein Förderplatz."}:!eligible.length?
        {reason:"In der Akademie ist kein förderbares Talent unter Stärke 75."}:
        {label:"Talent fördern",options:players(eligible)};
    }
    case "targeted-search":{
      const options=affordableScoutingPositions(c).map(pos=>[pos,pos]);
      return options.length?{label:"Gesuchte Position",options}:
        {reason:"Für dein aktuelles Transferbudget ist kein passender Spieler verfügbar."};
    }
    case "contract-joker":
      return {label:"Vertrag verlängern",options:c.players.map(p=>[p.id,`${p.name} · ${p.pos} · ${p.contract} Mon.`])};
    case "rehab":{
      const injured=c.players.filter(p=>p.inj>1);
      return injured.length?{label:"Spieler auswählen",options:injured.map(p=>[p.id,`${p.name} · ${p.inj} Spiele Ausfall`])}:
        {reason:"Für das Reha-Paket muss ein Spieler noch mindestens zwei Spiele ausfallen."};
    }
    case "stadium-action":
      return state?.stadiumGames>0?{reason:"Eine Stadion-Aktion läuft bereits."}:{};
    case "upgrade-credit":{
      const levels=c.academy.upgrades;
      const available=Object.entries(ACADEMY_UPGRADES).some(([key,u])=>levels[key]<u.tiers.length-1)||
        Object.entries(CLUB_UPGRADES).some(([key,u])=>facilityLevel(c,key)<u.tiers.length-1);
      return state?.subsidy?{reason:"Für den nächsten Ausbau ist bereits ein Zuschuss hinterlegt."}:
        available?{}:{reason:"Deine Einrichtungen sind bereits vollständig ausgebaut."};
    }
    default:
      return {reason:"Dieser Artikel ist derzeit nicht verfügbar."};
  }
}
function handleShopEffect(item,c,target){
  const a=c.academy,state=c.shop;
  switch(item.id){
    case "position-scout":
      state.intakePosition=target;
      return `Wunschposition ${target} für die nächste Talentsichtung`;
    case "second-look":{
      const index=a.candidates.findIndex(p=>p.id===target), former=a.candidates[index];
      const names=new Set([...c.players,...a.roster,...a.graduates,...a.candidates].map(p=>p.name));
      const replacement=academyTalent(c,former.pos,a.intakeMonth,names,a.upgrades.scouting);
      a.candidates[index]=replacement;
      state.secondLookMonth=a.intakeMonth;
      return `${replacement.name} · ${replacement.pos} · Potenzial ${replacement.pot}`;
    }
    case "training-place":
      state.funding={id:target,until:a.month+6};
      return `${a.roster.find(p=>p.id===target).name} · bis ${academyDate(state.funding.until)}`;
    case "targeted-search":
      if(!refreshMarket(c,target))return null;
      return `Der Scout-Bericht enthält verfügbare Spieler für ${target}.`;
    case "contract-joker":{
      const p=c.players.find(p=>p.id===target);
      const pending=c.event?.type==="contract"&&c.event.id===p.id;
      const mail=pending?saveCareerEvent(c):null;
      p.contract+=12;
      p.wage=Math.round(p.wage*1.1);
      delete p.notRenewSeason;
      if(pending){
        if(mail){mail.read=true;mail.decision="Mit Vertragsjoker verlängert";}
        c.event=null;
      }
      return `${p.name} · Vertrag läuft noch ${p.contract} Monate`;
    }
    case "rehab":{
      const p=c.players.find(p=>p.id===target);
      p.inj--;
      return `${p.name} · noch ${p.inj} ${p.inj===1?"Spiel":"Spiele"} Ausfall`;
    }
    case "stadium-action":
      state.stadiumGames=3;
      return "+15 % Einnahmen für die nächsten drei Heimspiele";
    case "upgrade-credit":
      state.subsidy=true;
      return "10 % Rabatt bis zu 1 Mio. € beim nächsten Ausbau";
    default:
      return null;
  }
}
function activateShopAction(item,c,target){
  if(item?.type!=="action"||!academyActive(c)||data.profile.coins<item.price||shopActionsUsed(c)>=SHOP_ACTIONS_PER_SEASON)return false;
  ensureAcademy(c);
  const choices=shopActionOptions(item,c);
  if(choices.reason||(choices.options&&!choices.options.some(([id])=>id===target)))return false;
  const used=shopActionsUsed(c);
  const state=c.shop??={};
  const applied=handleShopEffect(item,c,target);
  if(!applied)return false;
  state.usageSeason=c.season;
  state.used=used+1;
  data.profile.coins-=item.price;
  postCareerMail(c,`shop-${c.season}-${state.used}`,{title:item.name,lines:[applied,`${num(item.price)} Manager-Coins`]});
  save();
  return true;
}
function shopCareers(){
  return data.careers.filter(c=>!c.archived);
}
function shopCareer(preferred=shopCareerId){
  const careers=shopCareers();
  return careers.find(c=>c.id===preferred)||careers.find(c=>c.id===data.last)||careers[0];
}
function renderShop(){
  const profile=data.profile, chosen=shopCareer();
  const tabs=SHOP_CATEGORIES.map(([key,label])=>btn(label,"shop-tab",`data-to="${key}" aria-pressed="${shopCategory===key}"`,shopCategory===key?"primary":"ghost")).join("");
  const cards=SHOP.filter(item=>item.category===shopCategory).map(item=>{
    const owned=profile.owned.includes(item.id),active=owned&&profile[item.type]===item.id;
    const tokenHeld=item.type==="token"&&hasTalentToken();
    const equip=owned&&!active;
    const disabled=active||tokenHeld||(!equip&&(profile.coins<item.price||(item.type==="action"&&!chosen)));
    const label=active?"Ausgewählt":equip?"Aktivieren":tokenHeld?"Token verfügbar":`◇ ${num(item.price)} Coins`;
    return `<section class="panel shop-article"><h3>${esc(item.name)}</h3><p class="small muted">${esc(item.desc)}</p>
      ${btn(label,equip?"equip":"shop-offer",`data-id="${item.id}" data-type="${item.type}" ${disabled?"disabled":""}`,active||tokenHeld?"ghost":"primary")}</section>`;
  }).join("");
  const balance=chosen?`<span>${esc(chosen.name)} · ${shopActionsUsed(chosen)}/${SHOP_ACTIONS_PER_SEASON} Sportaktionen in Saison ${chosen.season}</span>`:
    "<span>Sportartikel werden in einer aktiven Karriere eingesetzt.</span>";
  return page("Shop","",`<div class="panel shop-balance"><b>◇ ${num(profile.coins)} Manager-Coins</b>${balance}</div>
    <div class="row wrap shop-tabs" aria-label="Shop-Kategorien">${tabs}</div><div class="shop-articles">${cards}</div>`,"home");
}
function shopOffer(id,preferred){
  const item=SHOP.find(entry=>entry.id===id);
  if(!item||data.profile.coins<item.price)return;
  if(item.type!=="action"){
    if(data.profile.owned.includes(id)||(item.type==="token"&&hasTalentToken()))return;
    showModal(item.name,`<p>${esc(item.desc)}</p><p><b>${num(item.price)} Manager-Coins</b></p><div class="stack">
      ${btn("Kaufen","shop-confirm",`data-id="${id}"`,"primary")}${btn("Abbrechen","close-modal","","ghost")}</div>`);
    return;
  }
  const c=shopCareer(preferred);
  if(!c)return;
  shopCareerId=c.id;
  const careers=shopCareers().map(x=>`<option value="${x.id}" ${x.id===c.id?"selected":""}>${esc(x.name)} · Saison ${x.season}</option>`).join("");
  const used=shopActionsUsed(c);
  let choices;
  if(!academyActive(c))choices={reason:"Diese Karriere hat ein laufendes Spiel."};
  else if(used>=SHOP_ACTIONS_PER_SEASON)choices={reason:"In dieser Saison wurden bereits zwei Sportartikel eingelöst."};
  else{
    ensureAcademy(c);
    choices=shopActionOptions(item,c);
  }
  const target=choices.options?`<div><label for="shop-target">${esc(choices.label)}</label>
    <select id="shop-target">${choices.options.map(([value,label])=>`<option value="${esc(value)}">${esc(label)}</option>`).join("")}</select></div>`:"";
  showModal(item.name,`<p>${esc(item.desc)}</p><div class="form-grid"><div><label for="shop-career">Karriere</label>
    <select id="shop-career" data-item="${id}">${careers}</select></div>${target}</div>
    <p class="small muted">${used}/${SHOP_ACTIONS_PER_SEASON} Sportaktionen in Saison ${c.season}</p>
    ${choices.reason?`<p class="muted">${esc(choices.reason)}</p>`:`<p><b>${num(item.price)} Manager-Coins</b></p>`}
    <div class="stack">${btn("Kaufen & einlösen","shop-confirm",`data-id="${id}" ${choices.reason?"disabled":""}`,"primary")}
    ${btn("Abbrechen","close-modal","","ghost")}</div>`);
}
function confirmShopPurchase(id){
  const item=SHOP.find(entry=>entry.id===id);
  if(!item)return;
  const c=data.careers.find(entry=>entry.id===$("#shop-career")?.value);
  const success=item.type==="action"?activateShopAction(item,c,$("#shop-target")?.value):buyShopCollection(item);
  if(!success){toast("Der Kauf ist derzeit nicht möglich.");return}
  closeModal();
  render();
  toast(item.type==="token"?"Token für eine neue Karriere gekauft.":item.type==="action"?"Shop-Artikel eingelöst.":"Kollektion ausgewählt.");
}

function academyShopStatus(c,a){
  const shop=c.shop;
  const plans=[];
  if(shop?.intakePosition)plans.push(`Nächste Sichtung · zusätzlicher Kandidat auf Position ${shop.intakePosition}`);
  const funding=shop?.funding;
  const talent=funding&&a.roster.find(p=>p.id===funding.id&&p.r<75&&p.r<p.pot);
  if(talent&&funding.until>a.month)plans.push(`Förderplatz · ${talent.name} bis ${academyDate(funding.until)}`);
  if(!plans.length)return "";
  return `<div class="panel small shop-status">${plans.map(plan=>`<p>${esc(plan)}</p>`).join("")}</div>`;
}
function renderTrophyRoom(trophies){
  const profile=data.profile;
  const showcase=profile.vitrine==="showcase";
  const shelf=trophies.length?trophies.map(t=>`<div class="panel item trophy-card"><h3>${esc(t.name)}</h3>
    ${trophyFigure(trophyKey(t))}<p class="muted small">${esc(club(t.club)[0])} · Saison ${t.season} · ${esc(t.career)}</p></div>`).join(""):
    `<div class="panel empty"><div class="hero-image portrait-block" style="--art:var(--trophy)"></div>
      <p>Dein erster sportlich gewonnener Titel wartet auf dich.</p></div>`;
  const choice=profile.owned.includes("showcase")?`<div class="row wrap">
    ${btn("Standard","equip",`data-type="vitrine" data-id="default" aria-pressed="${!showcase}"`,showcase?"ghost":"primary")}
    ${btn("Pokalvitrine","equip",`data-type="vitrine" data-id="showcase" aria-pressed="${showcase}"`,showcase?"primary":"ghost")}</div>`:"";
  return page("Trophäenraum","",choice+`<div class="trophy-display${showcase?" trophy-showcase":""}">${shelf}</div>`,"hub","","trophy-room");
}
