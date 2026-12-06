(()=>{let t="dark";try{t=localStorage.getItem("kbl-theme")||"dark"}catch(e){}document.documentElement.dataset.theme=t;const set=()=>{const b=document.getElementById("thbtn");if(b)b.textContent=document.documentElement.dataset.theme==="dark"?"☀️":"🌙"};document.addEventListener("DOMContentLoaded",()=>{set();const b=document.getElementById("thbtn");if(b)b.onclick=()=>{const n=document.documentElement.dataset.theme==="dark"?"light":"dark";document.documentElement.dataset.theme=n;try{localStorage.setItem("kbl-theme",n)}catch(e){}set()}});set()})();
{
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const nf=(v,d=2)=>v==null||isNaN(v)?"–":(+v).toLocaleString("de-DE",{minimumFractionDigits:0,maximumFractionDigits:d});
const pct=(v,d=2)=>v==null||isNaN(v)?"–":nf(v,d)+" %";
const sp=(v,d=2)=>v==null||isNaN(v)?"–":(v>0?"+":"")+nf(v,d)+" %";
const eur=v=>(+v).toLocaleString("de-DE",{style:"currency",currency:"EUR",maximumFractionDigits:0});
const cs=c=>c==="EUR"||!c?"€":c;
const money=(v,c)=>v==null||isNaN(v)?"–":(+v).toLocaleString("de-DE",{minimumFractionDigits:2,maximumFractionDigits:2})+" "+cs(c);
const num=s=>s==null?null:+String(s).replace(/\./g,"").replace(",",".");
const hl=s=>esc(s).replace(/\[\[(.+?)\]\]/g,"<b>$1</b>");
const ul=a=>a&&a.length?`<ul>${a.map(x=>`<li>${hl(x)}</li>`).join("")}</ul>`:`<p class="tip">Keine Angabe.</p>`;
const stp=d=>d?`<span class="stamp">Stand ${esc(d)}</span>`:"";
const dd=s=>s&&/^\d{4}-/.test(s)?s.split("-").reverse().join("."):s;
const slug=s=>s.toLowerCase().replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/ß/g,"ss").normalize("NFKD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const M=window.META||{kurz:{},reg:{},stk:{}};
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};

/* Anlageklassen */
const CL=[
{id:"aktien",n:"Aktienfonds",s:"Aktienfonds",c:"#e03131",tag:"Aktiv gemanagt",was:"Ein Investmentfonds (Sondervermögen), der mindestens 51 % in Aktien anlegt. Viele Anleger bündeln ihr Geld, ein Fondsmanagement wählt die Aktien aktiv aus.",wie:["Anteilspreis = Wert aller Aktien im Fonds ÷ Anzahl der Anteile, täglich neu berechnet.","Ertrag aus Kursgewinnen und Dividenden, ausgeschüttet oder thesauriert.","Streuung über viele Unternehmen senkt das Einzelwertrisiko.","Rückgabe an jedem Bankarbeitstag, Kauf meist mit Ausgabeaufschlag.","Steuer: 30 % Teilfreistellung."],say:"Für Kunden mit 5+ Jahren Anlagehorizont, die Schwankungen aushalten. Gut als Sparplan."},
{id:"etf",n:"ETFs",s:"ETFs",c:"#2b8fd6",tag:"Passive Indexfonds",was:"Exchange Traded Fund: ein passiver Indexfonds, der an der Börse gehandelt wird und einen Index wie DAX oder MSCI World möglichst genau nachbildet.",wie:["Physisch vollständig: kauft alle Indexwerte in Indexgewichtung (Alternativen: Sampling, Swap).","Keine Managerentscheidung, daher sehr niedrige Kosten; beim Kauf Spread und Ordergebühr.","Ergebnis = Index minus Kosten (Tracking Difference).","Sondervermögen, bei Insolvenz der Gesellschaft geschützt.","Aktien-ETFs: 30 % Teilfreistellung."],say:"Für kostenbewusste Kunden, die den Markt abbilden wollen. Idealer Kernbaustein."},
{id:"renten",n:"Rentenfonds",s:"Rentenfonds",c:"#a61e2b",tag:"Anleihen im Fonds",was:"Ein Fonds, der in Anleihen investiert: Staatsanleihen, Pfandbriefe, Unternehmensanleihen.",wie:["Ertrag aus Zinsen (Kupons) und Kursveränderungen.","Zinsen steigen → Anleihekurse fallen und umgekehrt (Duration).","Bonitätsrisiko: schwächerer Schuldner = höherer Zins.","Kein fester Fälligkeitstermin (außer Laufzeitfonds).","Steuer: keine Teilfreistellung."],say:"Für Kunden, die laufende Zinserträge mit wenig Schwankung suchen."},
{id:"misch",n:"Mischfonds",s:"Mischfonds",c:"#f2706b",tag:"Aktien + Anleihen",was:"Ein Fonds, der Aktien, Anleihen und teils weitere Anlagen kombiniert.",wie:["Das Fondsmanagement legt die Mischung fest und passt sie an.","Defensive Varianten mehr Anleihen, offensive mehr Aktien.","Steuer: 15 % Teilfreistellung bei mindestens 25 % Aktien."],say:"Für Kunden, die nicht selbst zwischen Aktien und Anleihen entscheiden wollen."},
{id:"vv",n:"Vermögensverwaltende Fonds",s:"VV-Fonds",c:"#8c3b3b",tag:"Flexible Steuerung",was:"Fonds mit flexibler, vermögensverwaltender Strategie, oft Dachfonds oder Bausteine einer Fondsvermögensverwaltung.",wie:["Das Management wechselt frei zwischen Anlageklassen.","Ziel: gutes Verhältnis von Ertrag zu Risiko, oft mit Risikobudget."],say:"Für Kunden, die die Steuerung komplett abgeben wollen."},
{id:"immo",n:"Immobilienfonds",s:"Immobilienfonds",c:"#e8552f",tag:"Offene Immobilienfonds",was:"Ein offener Immobilienfonds kauft und verwaltet Gewerbeimmobilien (Büro, Handel, Hotel, Logistik). Der Anleger wird mittelbar Miteigentümer.",wie:["Ertrag aus Mieten und Wertänderungen.","Bewertung durch Gutachter, nicht Börse, daher geringe Schwankung.","Liquiditätsreserve; Rücknahme kann in Krisen beschränkt oder ausgesetzt werden.","KAGB: 24 Monate Mindesthaltedauer, 12 Monate Kündigungsfrist.","Steuer: 60 % Teilfreistellung, 80 % bei Auslandsschwerpunkt."],say:"Für Kunden, die Mieterträge wollen und das Geld mittelfristig nicht brauchen."},
{id:"sonst",n:"Weitere Fonds",s:"Weitere",c:"#c98a8a",tag:"Geldmarkt, Laufzeit, Vorsorge",was:"Geldmarkt-, Garantie-, Lebenszyklus-, Dach- und alternative Fonds.",wie:["Geldmarktfonds: sehr kurzfristige Anlagen, geringe Schwankung.","Lebenszyklusfonds: Aktienanteil sinkt zum Zieljahr.","Garantiefonds: Kapitalgarantie zum Stichtag."],say:"Je nach Typ: Liquiditätsparkplatz, Vorsorge oder Beimischung."},
{id:"festzins",n:"Festzins & Tresor",s:"Festzins",c:"#2aa6a0",tag:"Anleihen mit Rückzahlung",was:"Schuldverschreibungen einer Bank: fester Zins (Festzins) oder Kapitalschutz am Ende plus Indexteilhabe bis zum Cap (Tresor).",wie:["Festzins: fester Zins, 100 % Rückzahlung am Fälligkeitstag.","Tresor: Kapitalschutz zum Laufzeitende, Indexteilhabe bis zum Cap, keine laufenden Zinsen.","Bei Verkauf vor Fälligkeit: Börsenkurs, fällt bei steigenden Zinsen.","Emittentenrisiko: kein Sondervermögen, keine Einlagensicherung."],say:"Für sicherheitsorientierte Kunden mit festem Anlagehorizont."},
{id:"aa",n:"Aktienanleihen",s:"Aktienanl.",c:"#7c6ad6",tag:"Hoher Kupon, Aktienrisiko",was:"Anleihe mit hohem, festem Kupon. Steht die Aktie am Ende unter dem Basispreis, gibt es Aktien statt Geld.",wie:["Kupon wird immer gezahlt.","Aktie am Ende ≥ Basispreis: 100 % Rückzahlung.","Darunter: Lieferung Nominal ÷ Basispreis Aktien.","Wirtschaftlich verkaufter Put, daher der hohe Kupon; schwankende Aktie = höherer Kupon.","Gewinn auf Kupon begrenzt, Emittentenrisiko."],say:"Für Kunden mit Seitwärtserwartung, die die Aktie zum Basispreis auch kaufen würden."},
{id:"express",n:"Express-Aktienanleihen",s:"Express",c:"#c2569f",tag:"Zins + frühe Rückzahlung",was:"Mischung aus Aktienanleihe und Express-Zertifikat auf einen Index: jährlicher Zins, vorzeitige Rückzahlung an Bewertungstagen möglich.",wie:["Zins jährlich bis zur Rückzahlung.","Index am Bewertungstag ≥ Rückzahlungslevel: vorzeitig 100 % zurück.","Am Ende: über Barriere 100 %, darunter Verlust wie der Index.","Ertrag auf den Zins begrenzt, Emittentenrisiko DekaBank."],say:"Für Kunden, die festen Zins wollen und einen moderaten Indexrückgang verkraften."}];
const CM=Object.fromEntries(CL.map(c=>[c.id,c]));
const STKC="#4f7fd9";

/* Zeichnungsprodukte */
const PKB=window.PRODUKTKORB||{zp:[],fonds:null,stand:""},ZP=PKB.zp,PK_STAND=PKB.stand;
const ZBY=Object.fromEntries(ZP.map(z=>[z.i,z]));

/* kuratierte Aktientexte */
const D=(name,branche,sitz,kurz,punkte)=>({name,branche,sitz,kurz,punkte});
const DAX=[
D("Adidas","Sportartikel","Herzogenaurach","Zweitgrößter Sportartikelhersteller der Welt: Schuhe, Bekleidung, Fußball.",["Hauptrivale Nike","Marke mit den drei Streifen"]),
D("Airbus","Luft- und Raumfahrt","Leiden (NL), Toulouse","Verkehrsflugzeuge (A320-Familie, A350), Hubschrauber, Rüstung und Raumfahrt.",["Duopol mit Boeing","Großer Auftragsbestand über Jahre"]),
D("Allianz","Versicherung","München","Größter Versicherer Europas: Sach, Leben, Kranken und Vermögensverwaltung (PIMCO, Allianz Global Investors).",["Beliebter Dividendenwert"]),
D("BASF","Chemie","Ludwigshafen","Einer der größten Chemiekonzerne der Welt, Verbundstandort Ludwigshafen.",["Energiepreise sind ein großer Kostenfaktor","Agrarsparte soll eigenständig werden"]),
D("Bayer","Pharma und Agrar","Leverkusen","Pharma, rezeptfreie Gesundheitsprodukte und Crop Science (Saatgut, Pflanzenschutz).",["Monsanto-Übernahme 2018","Glyphosat-Klagen in den USA belasten"]),
D("Beiersdorf","Konsumgüter","Hamburg","Hautpflege: Nivea, Eucerin, La Prairie; dazu Klebstoffe von tesa.",["Mehrheitsaktionär: maxingvest (Familie Herz)"]),
D("BMW","Automobil","München","Premiumautos: BMW, Mini, Rolls-Royce; Motorräder.",["Familie Quandt/Klatten hält knapp die Hälfte"]),
D("Brenntag","Chemiehandel","Essen","Weltmarktführer im Vertrieb von Chemikalien und Inhaltsstoffen.",["Händler, kein Hersteller"]),
D("Commerzbank","Banken","Frankfurt","Privat- und Unternehmenskunden, starke Mittelstandsbank; Comdirect integriert.",["UniCredit ist großer Aktionär","Bund hält noch einen Anteil"]),
D("Continental","Reifen und Gummiprodukte","Hannover","Reifen und ContiTech; Autozuliefersparte 2025 als Aumovio abgespalten.",["Konzernumbau zum Reifenhersteller"]),
D("Daimler Truck","Nutzfahrzeuge","Leinfelden-Echterdingen","Einer der größten Lkw- und Bushersteller: Mercedes-Benz Trucks, Freightliner, Fuso.",["2021 von Daimler abgespalten"]),
D("Deutsche Bank","Banken","Frankfurt","Größte deutsche Bank: Unternehmensbank, Investmentbank, Privatkunden (inkl. Postbank), Vermögensverwalter DWS.",[]),
D("Deutsche Börse","Börse und Finanzdienste","Eschborn","Xetra, Terminbörse Eurex, Verwahrer Clearstream, Indexanbieter STOXX.",["Über STOXX berechnet sie den DAX selbst"]),
D("DHL Group","Logistik","Bonn","Weltmarktführer im Express- und Frachtgeschäft, dazu Post und Paket in Deutschland.",["Früher Deutsche Post"]),
D("Deutsche Telekom","Telekommunikation","Bonn","Größter Telekomkonzern Europas, Mehrheit an T-Mobile US.",["Bund und KfW sind Anteilseigner","Ertragstreiber USA"]),
D("E.ON","Versorger","Essen","Strom- und Gasnetze sowie Energievertrieb, größter Verteilnetzbetreiber Europas.",["Profitiert vom Netzausbau"]),
D("Fresenius","Gesundheit","Bad Homburg","Fresenius Kabi (Infusionen, Generika, Ernährung) und Helios-Kliniken.",[]),
D("Fresenius Medical Care","Gesundheit","Bad Homburg","Weltmarktführer für Dialyse: Kliniken und Dialysegeräte.",["Seit Dezember 2024 wieder im DAX (für Covestro)"]),
D("GEA","Maschinenbau","Düsseldorf","Anlagen und Prozesstechnik für Lebensmittel, Getränke, Milch und Pharma.",["Seit September 2025 im DAX"]),
D("Hannover Rück","Rückversicherung","Hannover","Einer der größten Rückversicherer der Welt.",["Mehrheitsaktionär Talanx (HDI)"]),
D("Heidelberg Materials","Baustoffe","Heidelberg","Zement, Kies und Beton weltweit, Vorreiter bei CO₂-Abscheidung.",["Früher HeidelbergCement"]),
D("Henkel","Konsumgüter und Klebstoffe","Düsseldorf","Weltmarktführer bei Klebstoffen (Loctite, Pritt) und Marken wie Persil und Schwarzkopf.",["Vorzugsaktie im DAX, Familie Henkel kontrolliert"]),
D("Hochtief","Bau","Essen","Internationaler Baukonzern: Turner (USA), CIMIC (Australien), Beteiligung an Abertis.",["Mehrheit beim spanischen ACS","Seit Juni 2026 im DAX (für Porsche SE)"]),
D("Infineon","Halbleiter","Neubiberg","Leistungshalbleiter, Chips für Autos, Industrie und Energie.",["Profitiert von E-Mobilität und Rechenzentren"]),
D("Mercedes-Benz Group","Automobil","Stuttgart","Premium-Pkw und Vans.",["Großaktionäre u. a. Geely und BAIC"]),
D("Merck KGaA","Pharma und Spezialchemie","Darmstadt","Healthcare, Life Science (Laborbedarf) und Electronics.",["Ältestes Pharma- und Chemieunternehmen der Welt (1668)","Familie Merck hält die Mehrheit"]),
D("MTU Aero Engines","Triebwerke","München","Triebwerksteile und Instandhaltung, Partner von Pratt & Whitney.",[]),
D("Münchener Rück","Rückversicherung","München","Als Munich Re einer der größten Rückversicherer der Welt, Erstversicherer ERGO.",["Beliebter Dividendenwert"]),
D("Porsche SE","nicht mehr im DAX","Stuttgart","Holding der Familien Porsche und Piëch, hält die Mehrheit der Stimmrechte an Volkswagen.",["Seit Juni 2026 nicht mehr im DAX, ersetzt durch Hochtief","Nicht verwechseln mit Porsche AG (Sportwagen, seit 2025 im MDAX)"]),
D("Qiagen","Biotech und Diagnostik","Venlo (NL), Hilden","Probenvorbereitung und molekulare Diagnostik.",[]),
D("Rheinmetall","Rüstung","Düsseldorf","Munition, Waffen, Panzer und Militärfahrzeuge.",["Stark gewachsen seit 2022","Für Nachhaltigkeitspräferenzen oft ausgeschlossen"]),
D("RWE","Versorger","Essen","Stromerzeuger mit starkem Ausbau von Wind und Solar.",["Braunkohleausstieg im Rheinischen Revier 2030"]),
D("SAP","Software","Walldorf","Europas größter Softwarekonzern: ERP und Cloud für Unternehmen.",["Eines der schwersten DAX-Gewichte, Kappung bei 15 %"]),
D("Scout24","Internetplattform","München","Betreibt ImmoScout24, Deutschlands größten Immobilienmarktplatz.",["Seit September 2025 im DAX"]),
D("Siemens","Technologie","München","Industrieautomatisierung, Software, Gebäudetechnik und Bahn (Mobility).",["Eines der schwersten DAX-Gewichte"]),
D("Siemens Energy","Energietechnik","München","Gasturbinen, Stromnetztechnik und Windkraft (Siemens Gamesa).",["Großer Kursanstieg dank Netzausbau"]),
D("Siemens Healthineers","Medizintechnik","Erlangen","Bildgebung (MRT, CT), Labordiagnostik und Strahlentherapie (Varian).",["Siemens als Großaktionär"]),
D("Symrise","Duft- und Aromastoffe","Holzminden","Düfte, Aromen und Inhaltsstoffe für Lebensmittel, Kosmetik und Tiernahrung.",[]),
D("Volkswagen","Automobil","Wolfsburg","VW, Audi, Porsche, Škoda, Seat/Cupra, Lkw über Traton.",["Vorzugsaktie im DAX","Porsche SE und Land Niedersachsen sind Großaktionäre"]),
D("Vonovia","Immobilien","Bochum","Größter Wohnungskonzern Deutschlands mit über einer halben Million Wohnungen.",["Zinsabhängig"]),
D("Zalando","Online-Handel","Berlin","Mode- und Lifestyle-Plattform, Übernahme von About You.",[])
];
const WELT=[
D("Apple","Mag 7 · Technologie","Cupertino, USA","iPhone, Mac, iPad, Wearables und ein wachsendes Servicegeschäft (App Store, iCloud, Apple Pay).",["Starke Marke, hohe Margen, große Aktienrückkäufe"]),
D("Microsoft","Mag 7 · Software und Cloud","Redmond, USA","Windows, Office/Microsoft 365, Cloud-Plattform Azure, LinkedIn, Xbox.",["Großer Partner von OpenAI, KI-Treiber im Unternehmensgeschäft"]),
D("Alphabet","Mag 7 · Internet","Mountain View, USA","Mutter von Google: Suche, Werbung, YouTube, Android, Google Cloud, Waymo.",["Zwei Aktiengattungen (A und C)"]),
D("Amazon","Mag 7 · Onlinehandel und Cloud","Seattle, USA","Größter Onlinehändler der Westwelt und mit AWS Marktführer im Cloud-Computing.",["AWS liefert einen Großteil des Gewinns"]),
D("Meta Platforms","Mag 7 · Soziale Medien","Menlo Park, USA","Facebook, Instagram, WhatsApp, Threads; Werbefinanzierung, hohe KI-Investitionen.",["Früher Facebook"]),
D("Nvidia","Mag 7 · Halbleiter","Santa Clara, USA","Grafikprozessoren und KI-Beschleuniger für Rechenzentren, dominiert den Markt für KI-Chips.",["Zeitweise wertvollstes Unternehmen der Welt"]),
D("Tesla","Mag 7 · Elektroautos","Austin, USA","Elektroautos, Batteriespeicher, Solartechnik; Fokus auf autonomes Fahren und Robotik.",["Sehr hohe Bewertung und Schwankung","Werk in Grünheide bei Berlin"]),
D("Broadcom","Halbleiter und Software","Palo Alto, USA","Netzwerk- und Spezialchips, maßgeschneiderte KI-Chips, Infrastruktursoftware (VMware).",[]),
D("TSMC","Halbleiter-Auftragsfertigung","Hsinchu, Taiwan","Weltgrößter Auftragsfertiger von Chips, produziert für Apple, Nvidia und viele andere.",["Geopolitisches Risiko Taiwan","Werk in Dresden im Bau"]),
D("ASML","Halbleiter-Ausrüstung","Veldhoven, Niederlande","Einziger Hersteller von EUV-Lithografiemaschinen für die modernsten Chips.",["Europas wichtigster Tech-Wert"]),
D("Samsung Electronics","Elektronik und Speicherchips","Suwon, Südkorea","Speicherchips, Smartphones, Displays und Haushaltsgeräte.",[]),
D("Tencent","Internet","Shenzhen, China","WeChat, Onlinespiele, Bezahldienste und Cloud.",["China-Regulierungsrisiko"]),
D("Berkshire Hathaway","Holding","Omaha, USA","Beteiligungsholding von Warren Buffett: Versicherungen, Eisenbahn, Energie, große Aktienpakete (z. B. Apple).",["Zahlt keine Dividende"]),
D("JPMorgan Chase","Banken","New York, USA","Größte Bank der USA: Privatkunden, Investmentbanking, Vermögensverwaltung.",[]),
D("Visa","Zahlungsverkehr","San Francisco, USA","Weltweites Kartenzahlungsnetzwerk, verdient an jeder Transaktion.",["Konkurrent Mastercard"]),
D("Eli Lilly","Pharma","Indianapolis, USA","Diabetes- und Abnehmmedikamente (Mounjaro, Zepbound), Onkologie, Alzheimer.",["Wertvollster Pharmakonzern der Welt"]),
D("Novo Nordisk","Pharma","Bagsværd, Dänemark","Diabetes und Adipositas (Ozempic, Wegovy).",["Starker Wettbewerb mit Eli Lilly"]),
D("Walmart","Einzelhandel","Bentonville, USA","Größter Einzelhändler der Welt, wachsendes Onlinegeschäft.",[]),
D("LVMH","Luxusgüter","Paris, Frankreich","Louis Vuitton, Dior, Moët & Chandon, Hennessy, Sephora, Tiffany.",["Größter Luxuskonzern der Welt"]),
D("Nestlé","Nahrungsmittel","Vevey, Schweiz","Größter Lebensmittelkonzern: Nescafé, Nespresso, KitKat, Maggi, Tiernahrung.",["Klassischer defensiver Dividendenwert"]),
D("Oracle","Software und Cloud","Austin, USA","Datenbanken, Unternehmenssoftware und schnell wachsende Cloud-Infrastruktur für KI.",[])];
const CUR=Object.fromEntries([...DAX,...WELT].map(d=>[d.name,d]));
const SECC={Technologie:"#2b8fd6",Industrie:"#d9a321",Gesundheit:"#2fa37a",Finanzen:"#7c6ad6",Konsum:"#c2569f",Energie:"#e07b3c",Versorger:"#2aa6a0",Telekommunikation:"#4f7fd9",Grundstoffe:"#a1866b",Immobilien:"#d9677a",Anleihen:"#8a94a6",Immobilienfonds:"#e07b3c","Keine Angabe":"#b8bec9",Sonstige:"#b8bec9"};
const SECMAP={Technologie:"Technologie",Industrie:"Industrie",Pharma:"Gesundheit",Versicherungen:"Finanzen",Banken:"Finanzen",Finanzdienstleister:"Finanzen",Einzelhandel:"Konsum",Konsumgüter:"Konsum",Nahrungsmittel:"Konsum",Automobile:"Konsum",Medien:"Konsum","Öl & Gas":"Energie",Versorger:"Versorger",Telekommunikation:"Telekommunikation",Chemie:"Grundstoffe",Rohstoffe:"Grundstoffe","Bau & Werkstoffe":"Grundstoffe",Immobilien:"Immobilien",Finanzen:"Finanzen",Gesundheitswesen:"Gesundheit",Energie:"Energie","Nicht-zyklische Konsumgüter":"Konsum","Zyklische Konsumgüter":"Konsum","Nicht-energetische Grundstoffe":"Grundstoffe","Dienstleistungen für Verbraucher":"Konsum","Dienstleistungen für Unternehmen":"Industrie"};
const REGN={NA:"Keine Angabe",DE:"Deutschland",EU:"Europa ohne DE",US:"Nordamerika",AS:"Asien-Pazifik",SO:"Schwellenländer/Sonstige"};
const REGC={NA:"#c5cad3",DE:"#d9a321",EU:"#2b8fd6",US:"#c2569f",AS:"#2fa37a",SO:"#8a94a6"};
const PAL=["#2b8fd6","#d9a321","#c2569f","#2fa37a","#e07b3c","#7c6ad6","#2aa6a0","#4f7fd9","#d9677a","#a1866b","#8a94a6"];
const short=n=>String(n).replace(/^Deka[- ]/,"").replace(/ CF( \(A\))?$/,"").replace(" UCITS ETF"," ETF").replace(/®/g,"");

/* Daten */
let IDX={F:[],A:[],X:{},fx:{}},FBY={},ABY={},ASL={},STAND="",P=[],act=null,hov=null;
const SHC={},DET={},SER={};
const shard=h=>SHC[h]||(SHC[h]=fetch(`d/${h}.json`).then(r=>r.json()).then(o=>{Object.assign(DET,o);return o}).catch(()=>({})));
const hOf=k=>k.startsWith("a:")?(ABY[k.slice(2)]||{}).h:k.startsWith("x:")?IDX.X[k]:(FBY[k]||{}).h;
const det=k=>{if(!k)return Promise.resolve(null);if(DET[k])return Promise.resolve(DET[k]);const h=hOf(k);return h==null?Promise.resolve(null):shard(h).then(()=>DET[k]||null)};
const dec=o=>{if(!o)return [];let t=0;return o.t.map((d,i)=>(t+=d,[t,o.c[i]]))};
const ser=k=>{if(SER[k])return SER[k];const o=DET[k]&&DET[k].p;if(!o)return null;return SER[k]={o,d:dec(o).map(([t,c])=>[t*864e5,c]),i1:o.i1?dec(o.i1).map(([t,c])=>[t*6e4,c]):null,i5:o.i5?dec(o.i5).map(([t,c])=>[t*6e4,c]):null}};
const fundObj=i=>{const r=FBY[i];return r?{id:i,i,kind:"fund",cls:r.c,n:r.n,row:r}:null};
const pObj=id=>ZBY[id]?{...ZBY[id],id,kind:"zp"}:fundObj(id);

/* Charts */
const RANGES=["1T","1W","1M","3M","6M","YTD","1J","3J","5J"];
const slice=(x,r)=>{const d=x.d;if(!d.length)return [];const L=d[d.length-1][0];
if(r==="1T")return x.i1&&x.i1.length>3?x.i1:d.slice(-2);
if(r==="1W")return x.i5&&x.i5.length>3?x.i5:d.filter(p=>p[0]>=L-7*864e5);
const days={"1M":30,"3M":91,"6M":182,"1J":365,"3J":1096,"5J":1900}[r];
const from=r==="YTD"?new Date(new Date(L).getFullYear(),0,1).getTime():L-days*864e5;
const i=d.findIndex(p=>p[0]>=from);return i<0?[]:d.slice(Math.max(0,i-1))};
const chg=(x,r)=>{const s=slice(x,r);return s.length>1?(s[s.length-1][1]/s[0][1]-1)*100:null};
const fmtD=(t,intra)=>new Date(t).toLocaleString("de-DE",intra?{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"}:{day:"2-digit",month:"2-digit",year:"numeric"});
const chartTile=(key,title,span,sub)=>{const x=key?ser(key):null;return `<div class="t ${span}" data-chart="${esc(key||"")}"><h3><span>${esc(title)} ${x&&x.d.length?stp(fmtD(x.d[x.d.length-1][0])):""}</span>${x?`<span class="rng">${RANGES.map(r=>`<button data-r="${r}" aria-pressed="${r==="1J"}">${r}</button>`).join("")}</span>`:""}</h3>${x?`<div style="display:flex;gap:12px;align-items:baseline;flex-wrap:wrap"><span class="chg"></span><span class="tip ct"></span></div><div class="chart"><svg></svg></div>`:`<p class="tip" style="padding:40px 0;text-align:center">Für dieses Produkt gibt es keinen Kursverlauf.</p>`}${sub?`<p class="note">${esc(sub)}</p>`:""}</div>`};
const mountCharts=root=>{for(const el of root.querySelectorAll("[data-chart]")){const x=ser(el.dataset.chart);if(!x)continue;let r="1J";const svg=el.querySelector("svg"),cg=el.querySelector(".chg"),tp=el.querySelector(".ct");
const draw=()=>{const s=slice(x,r),W=svg.clientWidth,H=svg.clientHeight;if(!W)return;if(s.length<2){svg.innerHTML=`<text x="${W/2}" y="${H/2}" text-anchor="middle">Keine Daten für diesen Zeitraum</text>`;cg.textContent="";tp.textContent="";return}
const intra=r==="1T"&&x.i1&&x.i1.length>3||r==="1W"&&x.i5&&x.i5.length>3,m={l:8,r:56,t:10,b:22},ys=s.map(p=>p[1]),mn=Math.min(...ys),mx=Math.max(...ys),pad=(mx-mn)*.08||mx*.01,lo=mn-pad,hi=mx+pad,t0=s[0][0],t1=s[s.length-1][0];
const X=i=>m.l+(W-m.l-m.r)*(intra?i/(s.length-1):(s[i][0]-t0)/((t1-t0)||1)),Y=v=>m.t+(H-m.t-m.b)*(1-(v-lo)/(hi-lo));
const up=s[s.length-1][1]>=s[0][1],col=up?"#0e9f6e":"#e0443a",ch=(s[s.length-1][1]/s[0][1]-1)*100;
cg.textContent=sp(ch);cg.className="chg "+(up?"pos":"neg");const base=`${money(s[s.length-1][1],x.o.cur)} · ${fmtD(t1,intra)}`;tp.textContent=base;
let line="";s.forEach((p,i)=>line+=(i?"L":"M")+X(i).toFixed(1)+","+Y(p[1]).toFixed(1));
const gid="g"+Math.random().toString(36).slice(2);
let h=`<defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity=".35"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient></defs>`;
for(let k=0;k<4;k++){const v=lo+(hi-lo)*(k+.5)/4;h+=`<line x1="${m.l}" x2="${W-m.r}" y1="${Y(v)}" y2="${Y(v)}" style="stroke:var(--grid)"/><text x="${W-m.r+6}" y="${Y(v)+4}">${nf(v,v>=1000?0:2)}</text>`}
h+=`<path d="${line}L${X(s.length-1)},${H-m.b}L${X(0)},${H-m.b}Z" fill="url(#${gid})"/><path d="${line}" fill="none" stroke="${col}" stroke-width="2"/>`;
h+=`<text x="${m.l}" y="${H-5}">${fmtD(t0,intra)}</text><text x="${W-m.r}" y="${H-5}" text-anchor="end">${fmtD(t1,intra)}</text><g class="hv" style="display:none"><line y1="${m.t}" y2="${H-m.b}" stroke="#8d9cc4" stroke-dasharray="3 3"/><circle r="4" fill="${col}"/></g>`;
svg.innerHTML=h;const hv=svg.querySelector(".hv"),hl2=hv.querySelector("line"),hc=hv.querySelector("circle");
svg.onpointermove=e=>{const b=svg.getBoundingClientRect(),px=e.clientX-b.left;let bi=0,bd=1e9;for(let i=0;i<s.length;i++){const q=Math.abs(X(i)-px);if(q<bd){bd=q;bi=i}}hv.style.display="";hl2.setAttribute("x1",X(bi));hl2.setAttribute("x2",X(bi));hc.setAttribute("cx",X(bi));hc.setAttribute("cy",Y(s[bi][1]));tp.textContent=`${money(s[bi][1],x.o.cur)} · ${fmtD(s[bi][0],intra)} · ${sp((s[bi][1]/s[0][1]-1)*100)} seit Beginn`};
svg.onpointerleave=()=>{hv.style.display="none";tp.textContent=base}};
el.querySelector(".rng").onclick=e=>{const b=e.target.closest("button");if(!b)return;r=b.dataset.r;for(const q of el.querySelectorAll(".rng button"))q.setAttribute("aria-pressed",q===b);draw()};
const ro=new ResizeObserver(draw);ro.observe(svg)}};

/* Bausteine */
const kpi=(lab,val,sub,bar,col,dt)=>`<div class="t s3 kpi"><div class="lab">${esc(lab)} ${stp(dt)}</div><div class="val">${val}</div>${sub?`<div class="sub">${sub}</div>`:""}${bar!=null?`<div class="prog"><i style="width:${Math.max(0,Math.min(100,bar))}%;background:${col||"var(--cc)"}"></i></div>`:""}</div>`;
const hbarsH=(arr,col)=>{const mx=Math.max(...arr.map(x=>x[1]||0),1);return `<div class="hb">${arr.map(([h,v,c])=>`<div class="l">${h}<i style="width:${(v||0)/mx*100}%;background:${c||col||"var(--cc)"}"></i></div><div class="v">${pct(v,1)}</div>`).join("")}</div>`};
const hbars=(arr,col)=>hbarsH(arr.map(([n,v,c])=>[esc(n),v,c]),col);
const donut=(arr,colf)=>{arr=arr.filter(x=>x[1]>0);const tot=arr.reduce((s,x)=>s+x[1],0)||1;let a=-Math.PI/2,h="";const R=58,r=38,cx=64,cy=64;
arr.forEach(([n,v],i)=>{const f=v/tot,p=(rr,an)=>[cx+rr*Math.cos(an),cy+rr*Math.sin(an)];
if(f>=.999){h+=`<circle cx="${cx}" cy="${cy}" r="${(R+r)/2}" fill="none" stroke="${colf(n,i)}" stroke-width="${R-r}"/>`}else{const a1=a+f*2*Math.PI-.015,L=a1-a>Math.PI?1:0,[x0,y0]=p(R,a),[x1,y1]=p(R,a1),[x2,y2]=p(r,a1),[x3,y3]=p(r,a);h+=`<path d="M${x0} ${y0}A${R} ${R} 0 ${L} 1 ${x1} ${y1}L${x2} ${y2}A${r} ${r} 0 ${L} 0 ${x3} ${y3}Z" fill="${colf(n,i)}"/>`}a+=f*2*Math.PI});
return `<div class="dn"><svg viewBox="0 0 128 128" aria-hidden="true">${h}</svg><div class="lg">${arr.map(([n,v],i)=>`<div><i style="background:${colf(n,i)}"></i><span>${esc(n)}</span><span>${pct(v/tot*100,1)}</span></div>`).join("")}</div></div>`};
let tbn=0;
const tabsTile=(span,title,tabs)=>`<div class="t ${span}" data-tabs="${++tbn}"><h3>${esc(title)}</h3><div class="tabs" role="tablist">${tabs.map((t,i)=>`<button role="tab" aria-selected="${i===0}" data-i="${i}">${esc(t[0])}</button>`).join("")}</div>${tabs.map((t,i)=>`<div class="tp" ${i?"hidden":""}>${t[1]}</div>`).join("")}</div>`;
const mountTabs=root=>{for(const el of root.querySelectorAll("[data-tabs]"))el.querySelector(".tabs").onclick=e=>{const b=e.target.closest("button");if(!b)return;el.querySelectorAll(".tabs button").forEach(q=>q.setAttribute("aria-selected",q===b));el.querySelectorAll(".tp").forEach((p,i)=>p.hidden=i!==+b.dataset.i)}};
const copyB=v=>`<button class="copy" data-c="${esc(v)}">${esc(v)}</button>`;
const mountCopy=root=>{for(const b of root.querySelectorAll(".copy,.cp"))b.onclick=e=>{e.preventDefault();e.stopPropagation();const t0=b.textContent;navigator.clipboard?.writeText(b.dataset.c).then(()=>{b.textContent="kopiert ✓";setTimeout(()=>b.textContent=t0,900)}).catch(()=>{})}};
const idsB=(isin,wkn)=>`${isin?`<button class="cp" data-c="${esc(isin)}" title="ISIN kopieren">ISIN ${esc(isin)}</button>`:""}${wkn?`<button class="cp" data-c="${esc(wkn)}" title="WKN kopieren">WKN ${esc(wkn)}</button>`:""}`;
const tt=(label,lines)=>`<span class="tt" tabindex="0">${esc(label)}<span class="tb" role="tooltip">${lines.map(esc).join("<br>")}</span></span>`;
const loading=root=>{root.innerHTML=`<div class="empty" style="margin-top:40px">Lade Daten …</div>`};
const autoKurz=f=>{const KW=/(weltweit|global|Europa|europäisch\w*|Deutschland|deutsch\w*|USA|Nordamerika|Asien|Japan|China|Schwellenländer\w*|Emerging Markets|Eurozone|Euroland|Aktien|Anleihen|Staatsanleihen|Unternehmensanleihen|Pfandbriefe|Immobilien|Dividend\w*|nachhaltig\w*|ESG|Kapitalzuwachs|Zinserträge?|Ausschüttung\w*|Mischung|Geldmarkt|Technologie|Gesundheit|Infrastruktur|Index|ETF)/g;
const src=(f.g&&f.g.length?f.g.slice(0,2):(f.z||[]).slice(0,2)).join(" ");const s=src.length>420?src.slice(0,410).replace(/\s\S*$/,"")+" …":src;return esc(s).replace(KW,"<b>$1</b>")};

/* Markenfarben (Annäherung) */
const BRAND={"Nvidia":"#76b900","Advanced Micro Devices":"#1b1b1b","Apple":"#1d1d1f","Meta Platforms":"#0866ff","Tesla":"#cc0000","Microsoft":"#0078d4","Amazon":"#ff9900","Intel":"#0071c5","Alphabet":"#4285f4","Broadcom":"#cc092f","TSMC":"#c8102e","Oracle":"#c74634","Palantir":"#101113","Eli Lilly":"#d52b1e","Samsung Electronics":"#1428a0","Netflix":"#e50914","Walmart":"#0071ce","Berkshire Hathaway":"#1f2f5c","Visa":"#1a1f71","JPMorgan Chase":"#117aca","Mastercard":"#eb001b","Coca-Cola":"#f40009","PepsiCo":"#004b93","McDonald's":"#da291c","Tencent":"#0052d9","Nike":"#111111","ASML":"#10069f","Alibaba":"#ff6a00","Walt Disney":"#113ccf","Novartis":"#0460a9","Toyota":"#eb0a1e","Shell":"#fbce07","SAP":"#0070f2","Roche":"#0b41cd","Siemens Energy":"#641e8c","Nestlé":"#5b4a3a","TotalEnergies":"#ed0000","Siemens":"#009999","LVMH":"#2b2118","Infineon":"#0a3d7a","Allianz":"#003781","Rheinmetall":"#002d62","Deutsche Telekom":"#e20074","BYD":"#c3002f","Novo Nordisk":"#001965","Deutsche Bank":"#0018a8","Ferrari":"#da291c","Münchener Rück":"#003d6b","L'Oréal":"#000000","Bayer":"#10384f","Deutsche Börse":"#00205b","Mercedes-Benz Group":"#222222","BASF":"#004a96","Commerzbank":"#ffd100","BMW":"#1c69d4","DHL Group":"#ffcc00","Adidas":"#000000","Volkswagen":"#001e50","RWE":"#1d4477","Heidelberg Materials":"#009b77","E.ON":"#ea1c0a","Vonovia":"#1f3a5f","Daimler Truck":"#1d1d1d","Fresenius":"#0063af","Airbus":"#00205b","MTU Aero Engines":"#003a79","Merck KGaA":"#503291","Fresenius Medical Care":"#0063be","Siemens Healthineers":"#ec6602","Hannover Rück":"#00305e","Qiagen":"#1a4d8f","Scout24":"#333f48","Deutsche Lufthansa":"#05164d","Symrise":"#e30613","Continental":"#ffa500","Henkel":"#e1000f","Beiersdorf":"#00136f","Zalando":"#ff6900","Hochtief":"#1d3c6e","GEA":"#0056a4","Porsche AG":"#1a1a1a","Brenntag":"#003c76",
"LBBW":"#0091d3","Vanguard":"#96151d","Barclays Bank PLC":"#00395d","DekaBank":"#e60000"};
Object.assign(BRAND,window.BRANDX||{});
const isLight=c=>{const n=parseInt(c.slice(1),16),r=n>>16,g=n>>8&255,b=n&255;return (.299*r+.587*g+.114*b)>170};
const brandHead=(el,col)=>{if(!el||!col)return;el.style.setProperty("--hb",col);el.classList.toggle("lt",isLight(col))};

/* Kostenrechner Fonds */
function kostenTile(f){const ek=f.ek!=null?f.ek:0,lk=f.lk!=null?f.lk:0;
return `<div class="t s7 kr" data-ek="${ek}" data-lk="${lk}"><h3><span>Kostenrechner ${stp(STAND)}</span><span class="tip">Ausgabeaufschlag ${pct(ek)} · laufende Kosten ${pct(lk)} p. a.</span></h3>
<div class="krin"><label>Anlagebetrag<span class="kre"><input type="text" inputmode="decimal" value="1.000" aria-label="Anlagebetrag in Euro"><b>€</b></span></label><div class="krq">${[1000,5000,10000].map(v=>`<button class="chip" data-v="${v}" aria-pressed="${v===1000}">${nf(v,0)} €</button>`).join("")}</div></div>
<div class="scg krout"></div><p class="note">Ausgabeaufschlag = einmalig beim Kauf, vom Anlagebetrag abgezogen (Ausgabepreis = Anteilswert + Aufschlag). Laufende Kosten = jährlich, bereits im Anteilspreis verrechnet, hier auf den angelegten Betrag gerechnet. ${ek?"Viele Sparkassen gewähren Rabatte auf den Ausgabeaufschlag.":"Bei ETFs fällt kein Ausgabeaufschlag an, dafür Ordergebühr und Spread."}</p></div>`}
function mountKosten(root){const el=root.querySelector(".kr");if(!el)return;const ek=+el.dataset.ek,lk=+el.dataset.lk,inp=el.querySelector("input"),out=el.querySelector(".krout");
const calc=()=>{const B=Math.max(0,num(inp.value)||0),aa=B-B/(1+ek/100),inv=B-aa,lfd=inv*lk/100,e2=v=>v.toLocaleString("de-DE",{style:"currency",currency:"EUR"});
const card=(t,c,v,sub)=>`<div class="scn" style="--sc:${c}"><span>${t}</span><b>${e2(v)}</b><i>${sub}</i></div>`;
out.innerHTML=card("Ausgabeaufschlag","#d9a321",aa,`einmalig · ${pct(ek)}`)+card("Laufende Kosten p. a.","#c2569f",lfd,`jährlich · ${pct(lk)}`);
el.querySelectorAll(".krq button").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.v===B))};
inp.oninput=calc;inp.onblur=()=>{const v=num(inp.value);if(v!=null&&!isNaN(v))inp.value=nf(v,2)};
el.querySelector(".krq").onclick=e=>{const b=e.target.closest("button");if(b){inp.value=nf(+b.dataset.v,0);calc()}};calc()}

function fuerTile(c){const W=WS.fonds;if(!W)return "";
return `<div class="t s5 fu"><h3><span>Für welche Anleger?</span><span class="pill">${esc(c.n)}</span></h3><p class="kurz" style="font-size:13.5px;margin:0 0 10px">${hl(c.say)}</p><div class="fug"><div><h4 class="pos">✓ Passt, wenn …</h4>${ul(W.passt)}</div><div><h4 class="neg">✕ Passt nicht, wenn …</h4>${ul(W.passtNicht)}</div></div><div class="kv" style="margin-top:8px">${[["Horizont",W.fuer.horizont],["Risiko",W.fuer.risiko]].map(([x,y])=>`<span>${x}</span><span>${hl(y)}</span>`).join("")}</div></div>`}

/* Ausführlicher Steckbrief für Fonds */
function steckbrief(p,f,c){const S=(M.fs||{})[p.id]||{},row=p.row||{};
const top=(f.t||[]).slice(0,3).map((q,k)=>{const sl=(f.tk||[])[k];return sl&&ASL[sl]?ASL[sl].n:String(q[0]).replace(/\s+(Inc\.?|Corp\.?|Reg\.?.*|Registered.*|Namens.*|Inhaber.*|Aandelen.*|Actions.*|N\.V\..*|S\.A\..*|AG|SE|plc.*)$/i,"").replace(/ Reg\.Sh.*| Reg\.Shares.*| Reg\.Shs.*/,"")});
const br=(f.sw||[]).slice(0,3).map(q=>`${q[0]} ${nf(q[1],0)} %`);
const rows=[["Ziel",S.ziel],["Ansatz",S.ansatz],["Anlageuniversum",S.universum],["Index",f.ix||null],["Erträge",f.ev?(/thes/i.test(f.ev)?"[[Thesaurierend]]: Erträge werden wieder angelegt":"[["+f.ev.replace(/^Ausschüttung/,"Ausschüttend")+"]]"):null]].filter(r=>r[1]);
return `<div class="t s7 sb"><h3><span>Steckbrief ${stp(STAND)}</span><span class="pill">${esc(c.n)}</span></h3><div class="kv sbkv">${rows.map(([l,v])=>`<span>${l}</span><span>${hl(v)}</span>`).join("")}</div>${f.tf!=null?(()=>{const t=+f.tf,why=t>=80?"Immobilienfonds mit Auslandsschwerpunkt":t>=60?"Immobilienfonds":t>=30?"Aktienfonds (mind. 51 % Aktien)":t>=15?"Mischfonds (mind. 25 % Aktien)":"Renten- und sonstige Fonds";return `<div class="tfx"><div class="tfn">${nf(t,0)}<small> %</small></div><div><b>Teilfreistellung</b><span>${t?`${nf(t,0)} % der Erträge sind steuerfrei, nur ${nf(100-t,0)} % unterliegen der Abgeltungsteuer.`:"Keine Teilfreistellung: Erträge sind voll steuerpflichtig."}</span><small>${why} · InvStG</small></div></div>`})():""}</div><div class="t s5 sbk"><h3>Auf einen Blick</h3><p class="kurz">${M.kurz[p.id]?hl(M.kurz[p.id]):autoKurz(f)}</p></div>`}

/* Ausschüttungsmonate aus der Historie (Tage seit 1970) */
const MON=["Jan.","Feb.","März","April","Mai","Juni","Juli","Aug.","Sep.","Okt.","Nov.","Dez."];
const divMonths=dv=>{if(!dv||!dv.length)return null;const L=dv[dv.length-1][0],rec=dv.filter(q=>q[0]>L-400),use=rec.length?rec:dv.slice(-1);const ms=[...new Set(use.map(q=>new Date(q[0]*864e5).getMonth()))].sort((x,y)=>x-y);const n=ms.length;
return ms.map(m=>MON[m]).join(", ")+" ("+(n>=12?"monatlich":n>=4?"vierteljährlich":n>=2?"halbjährlich":"jährlich")+")"};
/* Markenfarbe für Top-Positionen */
const BRAND2=[["texas instruments","#cc0000"],["accenture","#a100ff"],["johnson & johnson","#d51900"],["exxon","#ed1b2d"],["abbvie","#071d49"],["cisco","#049fd9"],["chevron","#0054a4"],["merck & co","#00857c"],["bank of america","#012169"],["hsbc","#db0011"],["caixabank","#007eae"],["bbva","#004481"],["bilbao","#004481"],["bankinter","#ff6600"],["danske","#003755"],["deere","#367c2b"],["air liquide","#0079c1"],["american tower","#0055a5"],["arista","#1b3d6d"],["cheniere","#0b2d71"],["cloudflare","#f38020"],["micron","#0060a9"],["national grid","#00148c"],["novozymes","#173c2d"],["rubrik","#00b388"],["space exploration","#1a1a1a"],["subsea","#0f3a5f"],["walt disney","#113ccf"],["taiwan semiconduct","#c8102e"],["münchener rück","#003d6b"],["williams","#1f4e9e"],["viking","#1c2a4a"],["ferrovial","#ee2e24"],["galderma","#002a5c"],["elia","#00a3e0"],["attendo","#e4007c"],["roche","#0b41cd"],["palo alto","#fa582d"],["crowdstrike","#e01f3d"],["rtx","#ce1126"],["nextera","#0072bc"],["eli lilly","#d52b1e"]];
const holdCol=(name,sl)=>{if(sl&&ASL[sl]&&BRAND[ASL[sl].n])return BRAND[ASL[sl].n];const n=String(name).toLowerCase();for(const k of Object.keys(BRAND))if(n.startsWith(k.toLowerCase()))return BRAND[k];const h=BRAND2.find(([k])=>n.includes(k));return h?h[1]:null};

/* 5-Jahres-Dividendenspur: je 12-Monats-Fenster ein Dreieck, links alt, rechts neu */
const divTri=(dv,endT,startT)=>{if(!dv)return "";const L=endT||Date.now()/864e5,w=[4,3,2,1,0].map(k=>{const hi=L-365*k,lo=hi-365;return [startT&&hi<startT+30?null:dv.some(q=>q[0]>lo&&q[0]<=hi),new Date(lo*864e5).getFullYear(),new Date(hi*864e5).getFullYear()]});
return `<span class="dtri" title="Dividende je 12-Monats-Zeitraum, links vor 5 Jahren, rechts zuletzt">${w.map(([p,y0,y1])=>`<i class="${p==null?"o":p?"y":"n"}" title="${y0}/${String(y1).slice(2)}: ${p==null?"noch nicht aufgelegt":p?"gezahlt":"keine Zahlung"}"></i>`).join("")}</span>`};

/* Gewinnschwelle: wie lange dauerte es historisch, bis die Wertentwicklung (inkl. Ausschüttungen) den Ausgabeaufschlag eingespielt hat */
const breakEven=(x,ek,lk)=>{if(!x||x.d.length<260)return null;ek=ek||0;lk=lk||0;const d=x.d,dv=new Map((x.o.div||[]).map(q=>[q[0],q[1]]));const tr=[1];
for(let i=1;i<d.length;i++){const dd=Math.round(d[i][0]/864e5),div=dv.get(dd)||0;tr.push(tr[i-1]*(d[i][1]+div)/d[i-1][1])}
const end=d[d.length-1][0]/864e5,S=[];
for(let s=0;s<d.length-20;s+=3){let k=s+1;for(;k<d.length;k++){const y=(d[k][0]-d[s][0])/864e5/365,gross=tr[k]/tr[s]*Math.pow(1+lk/100,y),hurdle=(1+ek/100)*Math.pow(1+lk/100,y);if(gross>=hurdle&&tr[k]>tr[s])break}
S.push([d[s][0]/864e5,k<d.length?(d[k][0]-d[s][0])/864e5:Infinity])}
/* Anteil im Plus nach dd Tagen: nur Kaufzeitpunkte, die mindestens dd Tage zurückliegen */
const P=dd=>{const el=S.filter(q=>q[0]<=end-dd);return el.length>=20?el.filter(q=>q[1]<=dd).length/el.length*100:null};
const C=[[7,"1W"],[14,"2W"],[30,"1M"],[61,"2M"],[91,"3M"],[182,"6M"],[273,"9M"],[365,"1J"],[548,"1,5J"],[730,"2J"],[1095,"3J"],[1461,"4J"],[1826,"5J"]].map(([dd,l])=>[l,P(dd),dd]).filter(q=>q[1]!=null);
if(!C.length)return null;let j=C.findIndex(q=>q[1]>=50);if(j<0)j=C.length-1;let st0=Math.max(0,j-2);
const st=C.slice(st0,st0+6);const el=S.filter(q=>q[0]<=end-365),fin=S.filter(q=>q[1]<Infinity).map(q=>q[1]).sort((a,b)=>a-b);
const all=S.map(q=>q[1]).sort((a,b)=>a-b),med=all[Math.floor(all.length/2)];
const full=(()=>{for(const dd of [...new Set(fin.map(v=>Math.ceil(v)))]){const v=P(dd);if(v!=null&&v>=100)return dd}return null})();return {full,med:med===Infinity?null:med,p1:P(365)??0,never:S.filter(q=>q[1]===Infinity).length/S.length*100,n:S.length,st,pAt:l=>(C.find(q=>q[0]===l)||[0,null])[1]}};
const fmtDur=dys=>dys==null?"–":dys<45?(w=>w+(w===1?" Woche":" Wochen"))(Math.max(1,Math.round(dys/7))):dys<730?(m=>m+(m===1?" Monat":" Monate"))(Math.round(dys/30.4)):nf(dys/365,1)+" Jahre";

/* Produktwissen */
const WS=window.WISSEN||{};
const wkey=p=>p.kind==="fund"?"fonds":p.cls==="festzins"?(p.chart?"tresor":"festzins"):p.cls;
const scn=(t,cond,v,base,col)=>`<div class="scn" style="--sc:${col}"><span>${esc(t)}</span><p>${hl(cond)}</p><b>${eur(v)}</b><i class="${v<base?"neg":"pos"}">${sp((v/base-1)*100,1)}</i></div>`;
function szen(p,f){const B=10000;
if(p.kind==="fund"){const ek=f&&f.ek!=null?f.ek:0,lk=f&&f.lk!=null?f.lk:0,inv=B/(1+ek/100);
return `<div class="scg">${scn("Ausgabeaufschlag",`Einmalig [[${pct(ek)}]] auf den Anteilswert`,B-inv,B,"#d9a321").replace(/<i[^>]*>.*?<\/i>/,"<i>einmalig</i>")}${scn("Angelegt",`Davon arbeiten im Fonds`,inv,B,"#2fa37a").replace(/<i[^>]*>.*?<\/i>/,"<i>Anlagebetrag</i>")}${scn("Laufende Kosten",`[[${pct(lk)} p. a.]], im Preis enthalten`,inv*lk/100,B,"#c2569f").replace(/<i[^>]*>.*?<\/i>/,"<i>pro Jahr</i>")}</div><p class="note">Beispiel für 10.000 € Einmalanlage. Viele Sparkassen geben Rabatte auf den Ausgabeaufschlag; ETFs haben keinen, dafür Ordergebühr und Spread.</p>`}
const k=p.k||p.zins||0;
if(wkey(p)==="festzins"){const n=p.jahre||3;return `<div class="scg">${scn("Bis Fälligkeit halten",`${n} × [[${nf(k)} % Zins]] + [[100 %]] Rückzahlung`,B+n*k*100,B,"#2fa37a")}${scn("Verkauf nach 1 Jahr",`Marktzins [[+1 Prozentpunkt]] → Kurs ≈ ${nf(100-(n-1))} % + 1 Zinszahlung`,B*(1-(n-1)/100)+k*100,B,"#d9a321")}${scn("Emittent fällt aus",`[[Insolvenz]] oder [[Bail-in]] des Emittenten`,0,B,"#d9534f")}</div><p class="note">Vereinfachte Rechnung pro 10.000 €, vor Steuern und Kosten.</p>`}
if(wkey(p)==="tresor")return `<div class="scg">${scn("Index +40 %",`Anstieg über dem [[Cap]] → Rückzahlung [[122 %]]`,12200,B,"#2fa37a")}${scn("Index +10 %",`Teilhabe am Anstieg → [[110 %]]`,11000,B,"#2aa6a0")}${scn("Index −30 %",`[[Kapitalschutz]] → [[100 %]]`,B,B,"#d9a321").replace(/<i[^>]*>.*?<\/i>/,"<i>±0 %, kein Zins</i>")}</div><p class="note">Am Laufzeitende 12/2033, Teilhabe 1:1 am Decrement-Index angenommen. Verbindlich: Basisinformationsblatt.</p>`;
if(p.cls==="aa"){const z=k*100;return `<div class="scg">${scn("Aktie +10 %",`Über [[Basispreis]] → [[100 % Geld]] + Kupon`,B+z,B,"#2fa37a")}${scn(`Aktie −${nf(Math.max(1,Math.floor(k/2)))} %`,`[[Aktienlieferung]], aber der [[Kupon puffert]]`,B*(1-Math.max(1,Math.floor(k/2))/100)+z,B,"#d9a321")}${scn("Aktie −30 %",`[[Lieferung]]: Aktien im Wert von 7.000 € + Kupon`,B*.7+z,B,"#d9534f")}</div><p class="note">Basispreis = 100 % des Startkurses angenommen, 10.000 € Nennbetrag. [[Verlust erst ab einem Kursrückgang von mehr als ${nf(k)} %]].</p>`.replace(/\[\[(.+?)\]\]/g,"<b>$1</b>")}
if(p.cls==="express"){const z=k*100;return `<div class="scg">${scn("Index nach 1 Jahr ≥ Start",`[[Vorzeitige Rückzahlung]] 100 % + 1 Zins`,B+z,B,"#2fa37a")}${scn("Seitwärts bis zum Ende",`Index über [[Barriere]] → 100 % + 4 Zinsen`,B+4*z,B,"#2aa6a0")}${scn("Index am Ende −45 %",`[[Unter Barriere]] → 55 % + 4 Zinsen`,B*.55+4*z,B,"#d9534f")}</div><p class="note">Barriere z. B. bei 60 % angenommen, Bewertungstage jährlich bis 12/2030. Verbindliche Schwellen: Basisinformationsblatt.</p>`}
return ""}
function ablauf(p){const y0=2026,y1=+String(p.f).slice(-4)||y0+1,n=Math.max(1,y1-y0),w=wkey(p);
const lab=j=>j===n?"Fälligkeit":w==="express"?"Bewertung + Zins":w==="tresor"?"–":"Zins";
return `<div class="tl"><div class="tln"><b>Zeichnung</b><span>bis ${esc(String(p.z).split(",")[0])}</span></div>${Array.from({length:n},(_,j)=>`<div class="tln${j===n-1?" end":""}"><b>${y0+j+1}</b><span>${esc(lab(j+1))}${j===n-1?" "+esc(p.f):""}</span></div>`).join("")}</div>`}
function wissen(p,f,c){let W=WS[wkey(p)];if(!W)return "";if(f&&f.src)W={...W,titel:"ETF (Fremdanbieter)",kurz:"Ein [[ETF]] ist ein [[Sondervermögen]]: Das Geld der Anleger liegt [[getrennt vom Vermögen der Fondsgesellschaft]]. Der Fonds bildet [[passiv]] einen [[Index]] nach und wird [[über die Börse]] gehandelt. Dieser ETF stammt nicht von der Deka, sondern von [[Vanguard]].",fakten:[["Rechtsform","[[Sondervermögen]] (OGAW, Irland)"],["Verwaltung","Fondsgesellschaft des Anbieters"],["Kontrolle","[[Verwahrstelle]] verwahrt das Vermögen"],["Handel","[[Börsentäglich]] über die Börse, Spread und Ordergebühr"]]};
const fakt=`<div class="wf">${W.fakten.map(([a,b])=>`<div><span>${esc(a)}</span><p>${hl(b)}</p></div>`).join("")}</div>`;
const steps=`<ol class="wst">${W.steps.map(([a,b])=>`<li><b>${esc(a)}</b><p>${hl(b)}</p></li>`).join("")}</ol>`;
const fuer=`<div class="wfu"><div class="kv">${[["Anlageziel",W.fuer.ziel],["Horizont",W.fuer.horizont],["Risiko",W.fuer.risiko],["Kenntnisse",W.fuer.kenntnis]].map(([a,b])=>`<span>${a}</span><span>${hl(b)}</span>`).join("")}</div><div><h4 class="pos">✓ Passt, wenn …</h4>${ul(W.passt)}</div><div><h4 class="neg">✕ Passt nicht, wenn …</h4>${ul(W.passtNicht)}</div></div>`;
const ris=`<div class="wf">${W.risiken.map(([a,b])=>`<div class="wr"><span>${esc(a)}</span><p>${hl(b)}</p></div>`).join("")}</div>`;
const pr=`<div class="wpr"><div><h4>Merke für die Prüfung</h4>${ul(W.pruef)}</div><div><h4>Begriffe</h4><div class="kv">${W.begriffe.map(([a,b])=>`<span><b>${esc(a)}</b></span><span>${esc(b)}</span>`).join("")}</div></div></div>`;
const tabs=[["Auf einen Blick",`<p class="kurz">${hl(W.kurz)}</p>${fakt}`],["So funktioniert es",steps+(p.kind==="zp"?ablauf(p):(c&&c.wie?`<h4>Speziell: ${esc(c.n)}</h4>${ul(c.wie)}`:""))],[p.kind==="fund"?"Kostenbeispiel":"Rechenbeispiele",szen(p,f)],["Für wen?",fuer],["Risiken",ris],["Prüfungswissen",pr]];
return tabsTile("s12 wis","Produkt verstehen: "+W.titel,tabs)}

/* Ring (Meine Auswahl) */
const svgR=$("ring");
const RCL=()=>CL.filter(c=>P.some(p=>p.cls===c.id));
function drawRing(){const W=svgR.clientWidth,H=svgR.clientHeight;if(!W||!P.length)return;const cx=W/2,cy=H/2,m=Math.min(W,H),narrow=W<600,C=RCL();
const sw=Math.max(22,m*(narrow?.085:.075)),rm=m*(narrow?.27:.25),rn=narrow?m*.47:Math.min(H*.44,W*.27),n=C.length,maxCh=Math.max(12,Math.floor((W/2-rn-34)/6.6));
$("hub").style.width=$("hub").style.height=(2*(rm-sw/2)-18)+"px";
const pt=(r,a)=>[cx+r*Math.cos(a),cy+r*Math.sin(a)];
const arcP=(r,a0,a1)=>{const [x0,y0]=pt(r,a0),[x1,y1]=pt(r,a1);return `M${x0.toFixed(1)} ${y0.toFixed(1)}A${r} ${r} 0 ${a1-a0>Math.PI?1:0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`};
const cnt=C.map(c=>P.filter(p=>p.cls===c.id).length),gapA=(sw*1.15)/rm,tot=2*Math.PI-gapA*n,wsum=cnt.reduce((s,v)=>s+Math.max(v,.8),0);
const show=hov||act;let a=-Math.PI/2+gapA/2;
let h=`<defs><filter id="rglow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7"/></filter>${C.map((c,i)=>{const a0=a,a1=a+tot*Math.max(cnt[i],.8)/wsum;a=a1+gapA;c._a=[a0,a1];const [x0,y0]=pt(rm,a0),[x1,y1]=pt(rm,a1);return `<linearGradient id="rg-${c.id}" gradientUnits="userSpaceOnUse" x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}"><stop offset="0" stop-color="${c.c}" stop-opacity=".75"/><stop offset="1" stop-color="${c.c}"/></linearGradient>`}).join("")}</defs>`;
h+=`<circle cx="${cx}" cy="${cy}" r="${rm}" fill="none" stroke-width="${sw+10}" class="rtrack"/><circle cx="${cx}" cy="${cy}" r="${rm+sw/2+12}" fill="none" class="rorbit"/>`;
C.forEach((c,i)=>{const [a0,a1]=c._a,on=show===c.id,dim=show&&!on,items=P.filter(p=>p.cls===c.id),am=(a0+a1)/2,w=on?sw+10:sw,[tx,ty]=pt(rm,am),[lx,ly]=pt(rm+sw/2+(narrow?14:22),am),right=Math.cos(am)>=0.15,left=Math.cos(am)<=-0.15;
h+=`<g class="seg${on?" on":""}" data-c="${c.id}" tabindex="0" role="button" aria-label="${esc(c.n)}, ${items.length} Produkte" style="opacity:${dim?.35:1}">${on?`<path d="${arcP(rm,a0,a1)}" stroke="${c.c}" stroke-width="${w}" stroke-linecap="round" fill="none" filter="url(#rglow)" opacity=".55"/>`:""}<path class="sarc" d="${arcP(rm,a0,a1)}" stroke="url(#rg-${c.id})" stroke-width="${w}" stroke-linecap="round" fill="none"/>${a1-a0>.22?`<text x="${tx}" y="${ty+5}" text-anchor="middle" class="scnt">${items.length}</text>`:""}${narrow||show?"":`<text x="${lx}" y="${ly+4}" text-anchor="${right?"start":left?"end":"middle"}" class="slab"><tspan class="sdot" fill="${c.c}">●</tspan> ${esc(c.s)}</text>`}</g>`;
});
svgR.innerHTML=h;const c=show?CM[show]:null;{const lg=$("ringlg");if(lg){const it=c?P.filter(p=>p.cls===c.id):[];lg.innerHTML=it.length?it.map((p,j)=>`<a href="#p-${esc(p.id)}" style="--lc:${c.c}"><i class="d"></i><span>${esc(p.sn||p.n)}</span></a>`).join(""):`<p class="tip">Anlageklasse im Ring antippen: Hier erscheinen die Produkte mit Namen.</p>`}}
$("hub").style.setProperty("--hc",c?c.c:"var(--srot)");$("hub").innerHTML=c?`<i>${P.filter(p=>p.cls===c.id).length}</i><b>${esc(c.n)}</b><span>${esc(c.tag)}</span><em>× zurück</em>`:`<i>${P.length}</i><b>Produkte</b><span>im Produktkorb</span><em>Segment wählen</em>`;
$("klassebox").innerHTML=c?`<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px;--cc:${c.c}"><div><h3><span><span class="pill">${esc(c.n)}</span> Was ist das?</span></h3><p class="kurz" style="font-size:14px">${hl((c.id==="festzins"?WS.festzins:WS[c.id]||WS.fonds)?(WS[c.id]?(c.id==="festzins"?WS.festzins:WS[c.id]||WS.fonds).kurz:c.was):c.was)}</p><p class="tip"><b style="color:var(--ink)">Für wen?</b> ${esc(c.say)}</p></div><div><h3>So funktioniert es</h3>${ul(c.wie)}</div>${(c.id==="festzins"?WS.festzins:WS[c.id]||WS.fonds)?`<div><h3>Merke für die Prüfung</h3>${ul((c.id==="festzins"?WS.festzins:WS[c.id]||WS.fonds).pruef.slice(0,3))}</div>`:""}</div>`:`<p class="tip" style="margin:0">Wähle eine Anlageklasse im Ring: Hier erscheint die Erklärung. Alle ${IDX.A.length} Aktien und eine durchsuchbare Fondsliste findest du unter <a href="#recherche">Recherche</a>.</p>`}
svgR.addEventListener("pointerover",e=>{const g=e.target.closest(".seg");if(g&&e.pointerType==="mouse"&&hov!==g.dataset.c){hov=g.dataset.c;drawRing()}});
$("ringbox").addEventListener("pointerleave",()=>{if(hov){hov=null;drawRing()}});
const pickR=e=>{const nd=e.target.closest("[data-p]");if(nd){location.hash="p-"+nd.dataset.p;return}const g=e.target.closest(".seg");if(g){act=act===g.dataset.c&&!hov?null:g.dataset.c;hov=null;drawRing();listR()}};
svgR.addEventListener("click",pickR);svgR.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();pickR(e)}});
$("hub").onclick=()=>{act=null;hov=null;drawRing();listR()};
function listR(){$("filt").innerHTML=[`<button class="chip" data-c="" aria-pressed="${!act}">Alle</button>`,...RCL().map(c=>`<button class="chip" data-c="${c.id}" aria-pressed="${act===c.id}"><i style="background:${c.c}"></i>${esc(c.s)}</button>`)].join("");
const L=P.filter(p=>!act||p.cls===act);$("cnt").textContent=`${L.length} von ${P.length}`;
$("plist").innerHTML=L.map(p=>`<div class="pli"><a href="#p-${esc(p.id)}"><i style="background:${CM[p.cls].c}"></i><span>${esc(p.n)}<small>${p.f?esc(CM[p.cls].n)+" · fällig "+esc(p.f):esc(p.row&&p.row.s||CM[p.cls].n)}</small></span></a><span class="ids">${idsB(p.i||p.id,p.w||(p.row&&p.row.w))}</span></div>`).join("");mountCopy($("plist"))}
$("filt").onclick=e=>{const b=e.target.closest("[data-c]");if(b){act=b.dataset.c||null;hov=null;drawRing();listR()}};

/* Produktseite */
let tok=0;
async function prodPage(p){const my=++tok,root=$("v-prod");loading(root);visit("p:"+p.id);
const ck=p.kind==="fund"?p.id:p.chart||(p.basis?"a:"+p.basis:null);await Promise.all([p.kind==="fund"?det(p.id):null,ck?det(ck):null]);if(my!==tok)return;
const c=CM[p.cls]||CM.sonst,nav=p.row&&!p.row.m?IDX.F:P,i=nav.findIndex(q=>(q.i||q.id)===p.id),prev=nav[(i-1+nav.length)%nav.length],next=nav[(i+1)%nav.length];root.style.setProperty("--cc",c.c);
const pid=q=>q.i||q.id;
let h=`<div class="t s12 head"><a class="btn" href="${p.row&&!p.row.m?"#recherche":"#produkte"}">← ${p.row&&!p.row.m?"Recherche":"Produktkorb"}</a><span class="pill">${esc(c.n)}</span><h2>${esc(p.n)}</h2>${p.kind==="zp"?`<button class="btn" data-star="p:${esc(p.id)}">${WL.includes("p:"+p.id)?"★ Gemerkt":"☆ Merken"}</button>`:starBtn("p:"+p.id)}<a class="btn" href="#p-${esc(pid(prev))}" aria-label="Vorheriges Produkt">‹</a><a class="btn" href="#p-${esc(pid(next))}" aria-label="Nächstes Produkt">›</a><div class="meta" id="pmeta"></div></div>`;
if(p.kind==="fund"){const D0=DET[p.id];if(!D0){root.innerHTML=`<div class="empty">Keine Detaildaten.</div>`;return}const f=D0.d,W=f.we||{},x=ser(p.id),px=x&&x.d.length?x.d[x.d.length-1][1]:num(f.pr),d1=x?chg(x,"1T"):null;
const klasse=steckbrief(p,f,c);
if(f.hw)h+=`<div class="t s12 warn"><h3>Achtung: Rücknahmebeschränkung</h3><p>${esc(f.hw.split("\n").slice(0,3).join(" "))}</p></div>`;
const bx=f.bx?`<br>Börse: ${money(f.bx[0])} (${sp((f.bx[0]/px-1)*100,0)} zum Anteilswert)`:"";
{const s=x?slice(x,"1M"):[],ek=f.ek||0,up=d1==null||d1>=0,sv=s.length>1?(()=>{const ys=s.map(q=>q[1]),mn=Math.min(...ys),mx=Math.max(...ys),W=120,H=34;return `<svg class="pxs" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><path d="${s.map((q,k)=>(k?"L":"M")+(k/(s.length-1)*W).toFixed(1)+","+(H-2-(q[1]-mn)/((mx-mn)||1)*(H-4)).toFixed(1)).join("")}" fill="none" stroke="${s[s.length-1][1]>=s[0][1]?"#0e9f6e":"#e0443a"}" stroke-width="1.8" vector-effect="non-scaling-stroke"/></svg>`})():"";
h+=`<div class="t s3 kpi pxt"><div class="lab">${f.src?"Kurs":"Rücknahmepreis"} ${stp(dd(f.pd)||STAND)}</div><div class="pxv"><b>${(+px).toLocaleString("de-DE",{minimumFractionDigits:2,maximumFractionDigits:2})}<small> €</small></b>${d1!=null?`<span class="pxc ${up?"pos":"neg"}">${up?"▲":"▼"} ${sp(d1)}</span>`:""}</div><div class="pxr">${sv}<span>1 Monat</span></div>${ek&&!f.src?`<div class="pxa"><span>Ausgabepreis</span><b>${money(px*(1+ek/100))}</b></div>`:""}${f.bx?`<div class="pxa"><span>Börsenkurs</span><b>${money(f.bx[0])} <small>(${sp((f.bx[0]/px-1)*100,0)})</small></b></div>`:""}</div>`}
{const rk=+f.rk||0,RC=["#1f9d6b","#5fb34a","#a6c23a","#e0b100","#e8902f","#e0603a","#c9302c"],RW=["sehr gering","gering","mäßig","mittel","erhöht","hoch","sehr hoch"];
h+=`<div class="t s3 kpi rkt"><div class="lab">Risikoklasse ${stp(STAND)}</div>${rk?`<div class="rkv"><b>${rk}</b><small>von 7</small><span style="color:${RC[rk-1]}">${RW[rk-1]}</span></div><div class="rks">${[1,2,3,4,5,6,7].map(k=>`<i class="${k===rk?"on":""}" style="${k<=rk?"background:"+RC[k-1]:""}">${k}</i>`).join("")}</div><div class="rkl"><span>sicherheitsorientiert</span><span>risikobereit</span></div>`:`<div class="val">–</div><div class="sub">Keine Angabe</div>`}</div>`}
{const ek=f.ek||0,lk=f.lk||0,gauge=(v,mx,col)=>`<span class="kg"><i style="width:${Math.max(3,Math.min(100,v/mx*100))}%;background:${col}"></i></span>`;
h+=`<div class="t s3 kpi kost"><div class="lab">Kosten ${stp(STAND)}</div><div class="kost2"><div><span class="kl">Laufende Kosten</span><b>${nf(lk,2)}<small> %</small></b><span class="ks">pro Jahr</span>${gauge(lk,2.5,"#c2569f")}</div><div><span class="kl">Ausgabe&shy;aufschlag</span><b>${ek?nf(ek,2):"0"}<small> %</small></b><span class="ks">einmalig beim Kauf</span>${gauge(ek,5.5,"#d9a321")}</div></div></div>`}
{const v=W.v1?num(W.v1):null,lo=W.lo?num(W.lo):null,hi=W.hi?num(W.hi):null,lv=v==null?null:v<8?["niedrig","#1f9d6b"]:v<16?["mittel","#e0b100"]:v<25?["erhöht","#e8902f"]:["hoch","#c9302c"],pos=lo!=null&&hi!=null&&px&&hi>lo?Math.max(0,Math.min(100,(px-lo)/(hi-lo)*100)):null;
h+=`<div class="t s3 kpi volt"><div class="lab">Schwankung ${stp(W.rd||STAND)}</div>${v!=null?`<div class="rkv"><b>${nf(v,1)}<small style="font-size:14px"> %</small></b><small>Volatilität 1 J.</small><span style="color:${lv[1]}">${lv[0]}</span></div><div class="vsc"><i style="left:${Math.min(100,v/30*100)}%"></i></div><div class="rkl"><span>0 %</span><span>15 %</span><span>30 %+</span></div>`:`<div class="val">–</div>`}</div>`}
h+=chartTile(x?p.id:null,"Kursverlauf","s12","Anteilspreise bzw. Börsenkurse (Yahoo Finance). Keine Echtzeitkurse; bei Fonds nur ein Preis pro Tag.");
const sk=f.sk&&f.sk!=="Strukturdaten"?f.sk.replace(" (in %)","").replace("Die größten ",""):"Struktur";
h+=`<div class="t s4"><h3>${esc(sk)} ${stp(f.sd)}</h3>${f.sw&&f.sw.length?donut(f.sw.map(([n,v])=>[n,v||0]).concat([["Sonstige",Math.max(0,100-f.sw.reduce((s,q)=>s+(q[1]||0),0))]]),(n,i)=>n==="Sonstige"?"#c5cad3":PAL[i%PAL.length]):`<p class="tip">Keine Strukturdaten veröffentlicht.</p>`}</div>`;
h+=`<div class="t s4"><h3><span>Top-Positionen ${stp(f.td)}</span><span class="tip">${f.t&&f.t.length?"zus. "+pct(f.t.reduce((s,q)=>s+(q[1]||0),0),1):""}</span></h3>${f.t&&f.t.length?hbarsH(f.t.map(([n,v],k)=>{const sl=(f.tk||[])[k];return [sl&&ASL[sl]?`<a href="#a-${sl}">${esc(ASL[sl].n)}</a>`:esc(n),v,p.cls==="renten"?null:holdCol(n,sl)]})):`<p class="tip">${p.cls==="immo"?"Immobilienfonds veröffentlichen hier keine Einzelobjekte.":"Keine Top-Positionen veröffentlicht."}</p>`}</div>`;
h+=`<div class="t s4"><h3>Kennzahlen ${stp(W.ds||STAND)}</h3>${`<div class="kv">${[["Positionen",p.row.np?"ca. "+nf(p.row.np,0):null],["Div.-Rendite 12 M.",(()=>{const dv=(x&&x.o.div)||[];if(!dv.length||!px)return /thes/i.test(f.ev||"")?"thesaurierend":null;const L=x.d[x.d.length-1][0]/864e5,s=dv.filter(q=>q[0]>L-365).reduce((t,q)=>t+q[1],0);return s?{raw:`${money(s)} (${pct(s/px*100)}) ${divTri(dv,L,x.d[0][0]/864e5)}`}:{raw:`– ${divTri(dv,L,x.d[0][0]/864e5)}`}})()],["Gewinnschwelle",(()=>{const b=breakEven(x,f.ek||0,f.lk||0);if(!b)return null;const ek=f.ek||0,lk=f.lk||0,p=l=>b.pAt(l)??0;
const G=p("6M")>=80?["A","sehr schnell","#1f9d6b"]:p("1J")>=80?["B","schnell","#5fb34a"]:p("2J")>=80?["C","mittel","#e0b100"]:p("3J")>=60?["D","langsam","#e8902f"]:["E","sehr langsam","#d9443a"];
return {raw:`<span class="bvg" style="--gc:${G[2]}"><b>${G[0]}</b>${G[1]} · Median ${fmtDur(b.med)}</span><span class="bfull">${b.full!=null?`<b>100 % im Plus</b> nach spätestens <b>${fmtDur(b.full)}</b> · Break-even für jeden Kaufzeitpunkt`:`<b>100 % noch nie erreicht</b> · ${nf(b.never,0)} % der Kaufzeitpunkte bis heute nicht im Plus`}</span><span class="bst" style="grid-template-columns:repeat(${b.st.length},minmax(0,1fr))">${b.st.map(([l,v])=>`<span title="nach ${l}: ${nf(v,0)} % der Kaufzeitpunkte im Plus nach Kosten"><b class="bx"><i style="height:${Math.max(4,v)}%;background:${v>85?"#1f9d6b":v>=70?"#e0b100":"#d9443a"}"></i></b><em>${l}</em><small>${nf(v,0)}</small></span>`).join("")}</span><span class="tip">% der Kaufzeitpunkte im Plus nach ${pct(ek)} Aufschlag + ${pct(lk)} p. a. ${tt("ⓘ",["Für jeden Kaufzeitpunkt der verfügbaren Historie geprüft: Wann lag der Wert inkl. Ausschüttungen erstmals über Einsatz + Ausgabeaufschlag + angefallenen laufenden Kosten?","Note: A = nach 6 Monaten mind. 80 % im Plus · B = nach 1 Jahr · C = nach 2 Jahren · D = nach 3 Jahren mind. 60 % · E = darunter.",nf(b.never,0)+" % der Kaufzeitpunkte bis heute nicht im Plus."])}</span>`}})()],["Wertentw. 1J",sp(f.r1)],["3J p. a.",sp(f.r3)],["5J p. a.",sp(f.r5)],["Fondsvolumen",f.fv!=null?nf(f.fv,0)+" Mio. €":null],["Ertragsverwendung",f.ev],["Benchmark/Index",f.ix||f.bm],["Aufgelegt",f.au],["Mindestanlage",f.ma],["Ausschüttungstermine",/thes/i.test(f.ev||"")?"keine (thesaurierend)":divMonths((x&&x.o.div)||[])],["Letzte Ausschüttung",f.la],["Morningstar",f.ms?f.ms+" von 5":null]].filter(v=>v[1]&&v[1]!=="–").map(([l,v])=>`<span>${l}</span><span>${v&&v.raw?v.raw:esc(v)}</span>`).join("")}</div>`}</div>`;
h+=klasse;
h+=f.src?`<p class="note" style="grid-column:1/-1">Kein Deka-Fonds: Kurse und Ausschüttungen von Yahoo Finance (Xetra, VGWD), Stand ${esc(STAND)}. Wertentwicklung 3 und 5 Jahre p. a. inkl. Ausschüttungen, selbst berechnet. Stammdaten, Top-10-Positionen, Branchen und Länder: justETF (Stand 30.09.2026). Verbindlich sind Basisinformationsblatt und Verkaufsprospekt.</p>`:`<p class="note" style="grid-column:1/-1">Fondsdaten: deka.de, abgerufen am ${esc(STAND)}. <a href="https://www.deka.de/privatkunden/fondsprofil?id=${esc(f.i)}">Fondsprofil bei Deka</a>. Verbindlich sind Basisinformationsblatt und Verkaufsprospekt.</p>`;
root.innerHTML=`<div class="g">${h}</div>`;brandHead(root.querySelector(".head"),fundCol(p.row));$("pmeta").innerHTML=`<span>ISIN ${copyB(f.i)}</span>${f.w?`<span>WKN ${copyB(f.w)}</span>`:""}<span>${esc(f.s||"")}</span><span>${esc(f.gs||"")}</span>`}
else{const b=p.basis?ABY[p.basis]:null,cb=p.basis?CUR[p.basis]:null;
const klasse=tabsTile("s5","Anlageziel und Produktklasse",[["Kurz gesagt",`<p class="kurz">${hl(p.pts[0])}</p>`],["Was ist das?",`<p>${esc(c.was)}</p>`],["So funktioniert es",ul(c.wie)],["Für wen?",`<p>${esc(c.say)}</p>`]]);
h+=kpi("Zins / Kupon",esc(p.kp),p.ex?"jährlich bis zur Rückzahlung":p.k?"Laufzeit rund 1 Jahr":"",null,null,PK_STAND);
h+=kpi("Fälligkeit",esc(p.f),"Zeichnung bis "+esc(p.z),null);
h+=kpi("Emittentin",esc(p.em),"Schuldverschreibung, keine Einlagensicherung",null);
h+=kpi("WKN",esc(p.w),esc(p.dp),null);
if(ck&&ser(ck))h+=chartTile(ck,b?"Basiswert: "+b.n:p.chartLab||"Basiswert","s7",(p.chartLab&&!b?p.chartLab+". ":"")+"Das Produkt selbst ist noch in Zeichnung und hat keinen eigenen Kurs.");
else{const yrs=p.jahre||3;h+=`<div class="t s7"><h3>Zahlungsplan pro 10.000 € <span class="tip">vereinfacht</span></h3><div class="divb" style="height:220px">${Array.from({length:yrs},(_,j)=>{const last=j===yrs-1,v=10000*p.zins/100+(last?10000:0);return `<div><b>${eur(v)}</b><i style="height:${last?180:24}px;background:${last?"var(--cc)":"#f6c344"}"></i>Jahr ${j+1}</div>`}).join("")}</div><p class="note">Jährlich ${esc(p.kp)} Zins, am Ende 100 % Rückzahlung plus letzter Zins. Zinstermine laut Basisinformationsblatt.</p></div>`}
h+=klasse;
h+=wissen(p,null,c);
h+=`<div class="t s4"><h3>Besonderheiten</h3>${ul(p.pts)}</div>`;
h+=`<div class="t s4"><h3>Risiken</h3>${ul(["Emittentenrisiko: kein Sondervermögen, keine Einlagensicherung, Bail-in möglich","Kursrisiko bei Verkauf vor Fälligkeit",...(p.cls==="aa"?["Aktienlieferung, wenn der Kurs am Ende unter dem Basispreis liegt"]:p.cls==="express"?["Verlust wie der Index, wenn die Barriere am Ende unterschritten ist"]:[])])}</div>`;
h+=b?`<div class="t s4"><h3>Basiswert ${esc(b.n)} <a class="btn" href="#a-${b.id}">Aktienseite →</a></h3><p>${esc(cb?cb.kurz:b.ind||"")}</p><p class="tip">${esc(cb?cb.branche+" · "+cb.sitz:b.sec)}</p></div>`:`<div class="t s4"><h3>Zeichnungsdaten ${stp(PK_STAND)}</h3><div class="kv"><span>WKN</span><span>${esc(p.w)}</span><span>ISIN</span><span>${esc(p.i)}</span><span>Zeichnung</span><span>${esc(p.z)}</span><span>Depot</span><span>${esc(p.dp)}</span></div><p class="note">Daten aus deinen Screenshots. Verbindlich: Basisinformationsblatt.</p></div>`;
root.innerHTML=`<div class="g">${h}</div>`;brandHead(root.querySelector(".head"),BRAND[p.em]||"#e60000");$("pmeta").innerHTML=`<span>ISIN ${copyB(p.i)}</span><span>WKN ${copyB(p.w)}</span><span>Emittentin ${esc(p.em)}</span>`;
}
mountCharts(root);mountTabs(root);mountCopy(root);mountKosten(root)}

/* Aktienseite */
const divStats=x=>{if(!x||!x.d.length)return {years:[],avg:null,yld:null,ttm:0};const L=x.d[x.d.length-1][0],Y=new Date(L).getFullYear(),by={},dv=x.o.div||[];
for(const [d,a] of dv){const y=new Date(d*864e5).getFullYear();by[y]=(by[y]||0)+a}
const years=[];for(let y=Y-5;y<=Y;y++)years.push([y,by[y]||0]);const full=years.slice(0,5).filter(v=>v[1]>0);
const ttm=dv.filter(([d])=>d*864e5>L-365*864e5).reduce((s,[,a])=>s+a,0),px=x.d[x.d.length-1][1];
return {years,avg:full.length?full.reduce((s,v)=>s+v[1],0)/full.length:null,yld:ttm&&px?ttm/px*100:null,ttm}};
const signals=(a,x,dv)=>{const pro=[],con=[],px=x&&x.d.length?x.d[x.d.length-1][1]:a.px,hi=x&&x.o.hi;
if(a.yl>=3)pro.push(`Überdurchschnittliche Dividendenrendite von ${pct(a.yl)}`);
const ys=dv.years.slice(0,5).map(v=>v[1]).filter(v=>v>0);if(ys.length>=3&&ys.slice(-3).every((v,i,s)=>!i||v>=s[i-1]))pro.push("Dividende in den letzten Jahren stabil oder gesteigert");
if(a.y5>=50)pro.push(`Starker 5-Jahres-Verlauf: ${sp(a.y5,0)}`);if(a.y1>=20)pro.push(`Kräftiges Plus in 12 Monaten: ${sp(a.y1,0)}`);
if(a.vol&&a.vol<22)pro.push(`Vergleichsweise ruhige Aktie (Schwankung ${pct(a.vol,0)} p. a.)`);if(a.rk<=40)pro.push(`Sehr hoher Börsenumsatz (Rang ${a.rk} in der Datenbank)`);
if(!a.yl)con.push("Zahlt keine Dividende");if(a.vol&&a.vol>40)con.push(`Starke Kursschwankung (${pct(a.vol,0)} p. a.)`);if(a.y1<=-15)con.push(`Schwache 12 Monate: ${sp(a.y1,0)}`);
if(hi&&px<hi*.8)con.push(`${pct((1-px/hi)*100,0)} unter dem 52-Wochen-Hoch`);if(a.y5<0)con.push("Kurs unter dem Niveau von vor 5 Jahren");if(a.cur&&a.cur!=="EUR")con.push(`Währungsrisiko (${a.cur})`);
return [pro.slice(0,3),con.slice(0,3)]};
async function aktiePage(a){const my=++tok,root=$("v-aktie");loading(root);visit("a:"+a.n);await det("a:"+a.n);if(my!==tok)return;
const x=ser("a:"+a.n),cu=CUR[a.n],mm=M.stk[a.n],i=IDX.A.indexOf(a),prev=IDX.A[(i-1+IDX.A.length)%IDX.A.length],next=IDX.A[(i+1)%IDX.A.length],dv=divStats(x),cur=a.cur;
root.style.setProperty("--cc",SECC[a.sec]||STKC);
const px=x&&x.d.length?x.d[x.d.length-1][1]:a.px,d1=x?chg(x,"1T"):null,y1=x?chg(x,"1J"):null,hi=x&&x.o.hi,lo=x&&x.o.lo,pos52=hi&&lo&&px&&hi>lo?(px-lo)/(hi-lo)*100:null;
const ld=x&&x.d.length?fmtD(x.d[x.d.length-1][0]):STAND,lastDiv=x&&x.o.div&&x.o.div.length?fmtD(x.o.div[x.o.div.length-1][0]*864e5):null;
const [pro,con]=mm?[mm[2],mm[3]]:signals(a,x,dv);
let h=`<div class="t s12 head"><a class="btn" href="#recherche">← Recherche</a><span class="pill">${esc(a.g)}</span><h2>${esc(a.n)}</h2><span class="tip">Rang ${a.rk} nach Börsenumsatz</span>${starBtn("a:"+a.n)}<a class="btn" href="#a-${prev.id}" aria-label="Vorherige Aktie">‹</a><a class="btn" href="#a-${next.id}" aria-label="Nächste Aktie">›</a><div class="meta"><span>${esc(cu?cu.branche:a.ind||"")}</span><span>${esc(cu?cu.sitz:REGN[a.reg]||"")}</span><span>Sektor ${esc(a.sec)}</span><span>ISIN ${copyB(a.isin)}</span>${a.wkn?`<span>WKN ${copyB(a.wkn)}</span>`:""}<span>Kürzel ${copyB(a.sym)}</span></div></div>`;
const fx2=v=>(+v).toLocaleString("de-DE",{minimumFractionDigits:2,maximumFractionDigits:2}),cs2=cs(cur);
{const s=x?slice(x,"1M"):[],up=d1==null||d1>=0,sv=s.length>1?(()=>{const ys=s.map(q=>q[1]),mn=Math.min(...ys),mx=Math.max(...ys),W=120,H=34;return `<svg class="pxs" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><path d="${s.map((q,k)=>(k?"L":"M")+(k/(s.length-1)*W).toFixed(1)+","+(H-2-(q[1]-mn)/((mx-mn)||1)*(H-4)).toFixed(1)).join("")}" fill="none" stroke="${s[s.length-1][1]>=s[0][1]?"#0e9f6e":"#e0443a"}" stroke-width="1.8" vector-effect="non-scaling-stroke"/></svg>`})():"";
h+=`<div class="t s3 kpi pxt k-kurs"><div class="lab">Kurs ${stp(ld)}</div><div class="pxv"><b>${fx2(px)}<small> ${esc(cs2)}</small></b>${d1!=null?`<span class="pxc ${up?"pos":"neg"}">${up?"▲":"▼"} ${sp(d1)}</span>`:""}</div><div class="pxr">${sv}<span>1 Monat</span></div><div class="pxa"><span>1 Jahr</span><b class="${y1<0?"neg":"pos"}">${sp(y1)}</b></div></div>`}
{const pe=a.pe,lv=pe==null?["Verlust","#c9302c"]:pe<12?["günstig","#1f9d6b"]:pe<20?["moderat","#a6c23a"]:pe<30?["hoch","#e8902f"]:["sehr hoch","#c9302c"];
h+=`<div class="t s3 kpi volt k-kgv"><div class="lab">KGV ${stp(a.ped?dd(a.ped):STAND)}</div><div class="rkv">${pe!=null?`<b>${nf(pe,1)}</b><small>fach</small>`:`<b>–</b><small>negativ</small>`}<span style="color:${lv[1]}">${lv[0]}</span></div><div class="vsc"><i style="left:${pe==null?100:Math.min(100,pe/50*100)}%"></i></div><div class="rkl"><span>0</span><span>25</span><span>50+</span></div><p class="kgn">${pe!=null?`Kurs ÷ Gewinn je Aktie (12 Monate): Anleger zahlen das ${nf(pe,0)}-Fache des Jahresgewinns.`:"Verlust in den letzten 12 Monaten, daher kein sinnvolles KGV."}</p></div>`}
{const v=a.vol,lv=v==null?null:v<20?["niedrig","#1f9d6b"]:v<30?["mittel","#e0b100"]:v<45?["erhöht","#e8902f"]:["hoch","#c9302c"];
h+=`<div class="t s3 kpi volt k-vol"><div class="lab">Schwankung ${stp(ld)}</div>${v!=null?`<div class="rkv"><b>${nf(v,1)}<small style="font-size:14px"> %</small></b><small>Volatilität 1 J.</small><span style="color:${lv[1]}">${lv[0]}</span></div><div class="vsc"><i style="left:${Math.min(100,v/60*100)}%"></i></div><div class="rkl"><span>0 %</span><span>30 %</span><span>60 %+</span></div>`:`<div class="val">–</div>`}</div>`}
{const dm=dv.ttm?divMonths(x&&x.o.div):null,yy=(()=>{if(!x||!x.d.length)return null;const ys=dv.years.slice(0,5).filter(v=>v[1]>0).map(([y,v])=>{const pr=x.d.filter(q=>new Date(q[0]).getFullYear()===y).map(q=>q[1]);return pr.length?v/(pr.reduce((s,q)=>s+q,0)/pr.length)*100:null}).filter(v=>v!=null);return ys.length?ys.reduce((s,q)=>s+q,0)/ys.length:null})();h+=`<div class="t s3 kpi pxt k-div"><div class="lab">Dividende ${stp(ld)}</div><div class="pxv"><b>${dv.yld?nf(dv.yld,2):"0"}<small> %</small></b><span class="tip">Rendite</span>${x&&x.o.div&&x.o.div.length?divTri(x.o.div,x.d[x.d.length-1][0]/864e5,x.d[0][0]/864e5):""}</div>${dv.ttm?`<div class="pxa"><span>Letzte 12 Monate</span><b>${money(dv.ttm,cur)} <small>(${pct(dv.yld)})</small></b></div>`:`<div class="pxa"><span>Aktuell keine Dividende</span><b></b></div>`}${dv.avg?`<div class="pxa"><span>Ø je Jahr (5 J.)</span><b>${money(dv.avg,cur)}${yy!=null?` <small>(${pct(yy)})</small>`:""}</b></div>`:""}${dm?`<div class="pxa"><span>Zahltermine</span><b style="font-family:Inter,sans-serif;font-size:12px;text-align:right;margin-left:10px">${esc(dm)}</b></div>`:""}</div>`}
h+=chartTile("a:"+a.n,"Kursverlauf","s12","Schlusskurse (Yahoo Finance) in "+cur+". Keine Echtzeitkurse.");
{h+=`<div class="t s7 sb up"><h3><span>Unternehmensprofil</span><span class="pill">${esc(cu?cu.branche:a.sec)}</span></h3>${(window.FIRMENTXT||{})[a.n]?`<p class="kurz upt">${hl(window.FIRMENTXT[a.n])}</p>`:`<p>${esc((DET["a:"+a.n]||{}).ln||a.n)}</p>`}</div>`}
h+=`<div class="t s5"><h3><span>${mm?"Für und gegen die Aktie":"Kennzahlen-Signale"} ${stp(mm?"11/2026":ld)}</span></h3><div class="pc"><div class="p"><div class="tip">Dafür</div>${ul(pro)}</div><div class="c"><div class="tip">Dagegen</div>${ul(con)}</div></div><p class="note">${mm?"Einschätzung zur Gesprächsvorbereitung, keine Anlageempfehlung.":"Automatisch aus Kurs- und Dividendendaten abgeleitet, keine Anlageempfehlung."}</p></div>`;
const mxd=Math.max(...dv.years.map(v=>v[1]),.0001);
h+=`<div class="t s6"><h3><span>Dividende je Aktie ${stp(ld)}</span><span class="tip">${esc(cur)}</span></h3>${dv.years.some(v=>v[1]>0)?`<div class="divb">${dv.years.map(([y,v],j)=>`<div><b>${v?nf(v,2):"–"}</b><i style="height:${v/mxd*90}px;${j===5?"opacity:.5":""}"></i>${y}${j===5?"*":""}</div>`).join("")}</div><p class="note">* laufendes Jahr. Summe der Zahlungen je Kalenderjahr.</p>`:`<p class="tip">Zahlt keine Dividende.</p>`}</div>`;
const fs=(a.f||[]).map(([i2,w])=>[FBY[i2],w]).filter(q=>q[0]);
h+=`<div class="t s6"><h3><span>In Deka-Fonds (Top-10) ${stp((DET[(fs[0]||[{}])[0].i]||{}).d?.td||"30.10.2026")}</span><span class="tip">${fs.length} Fonds</span></h3>${fs.length?`<div style="max-height:200px;overflow-y:auto">${hbarsH(fs.slice(0,25).map(([f,w])=>[`<a href="#p-${f.i}">${esc(short(f.n))}</a>`,w,BRAND[a.n]]))}</div>`:`<p class="tip">In keinem Top-10 der erfassten Deka-Fonds.</p>`}</div>`;

root.innerHTML=`<div class="g">${h}</div>`;brandHead(root.querySelector(".head"),BRAND[a.n]||"#e60000");root.style.setProperty("--hb",BRAND[a.n]||"#e60000");mountCharts(root);mountCopy(root);newsFill(a)}

/* Recherche */
let rTab="f",rF="",rQ="",rS="fv",rD=-1;
const RCOL={f:[["#",null],["Fonds","n"],["Klasse","c"],["Volumen","fv",1],["lfd. Kosten","lk",1],["3 Monate",null],["1 Jahr","r1",1],["5 J. p. a.","r5",1],["Risiko","rk",1]],a:[["Rang","rk",1,1],["Unternehmen","n"],["Sektor","sec"],["Region","reg"],["Kurs","px",1],["1 Tag","d1",1],["3 Monate",null],["1 Jahr","y1",1],["Div.-Rendite","yl",1],["Umsatz/Tag","tv",1]]};
const rSortL=(L,isF)=>{const col=RCOL[isF?"f":"a"].find(c=>c[1]===rS)||RCOL[isF?"f":"a"][isF?3:0],k=col[1],v=x=>k==="px"?(x.px!=null?x.px/(IDX.fx[x.cur]||1):null):k==="c"?(CM[x.c]||CM.sonst).s:k==="reg"?REGN[x.reg]||"":x[k];
return L.sort((a,b)=>{const x=v(a),y=v(b);if(x==null||x==="")return 1;if(y==null||y==="")return -1;return (typeof x==="string"?x.localeCompare(y,"de"):x-y)*rD})};
const rTh=isF=>`<tr>${RCOL[isF?"f":"a"].map(([l,k,n])=>k?`<th class="so${n?" n":""}${rS===k?" on":""}" data-s="${k}" aria-sort="${rS===k?(rD>0?"ascending":"descending"):"none"}" title="Sortieren">${l}<i>${rS===k?(rD>0?"▲":"▼"):"↕"}</i></th>`:`<th>${l}</th>`).join("")}</tr>`;
function recherche(){const isF=rTab==="f";
$("rtab").innerHTML=`<button data-t="f" aria-pressed="${isF}">Fonds & ETFs (${IDX.F.length})</button><button data-t="a" aria-pressed="${!isF}">Aktien (${IDX.A.length})</button>`;
const chips=isF?[["","Alle"],...CL.filter(c=>IDX.F.some(f=>f.c===c.id)).map(c=>[c.id,c.n])]:[["","Alle"],["DAX 40","DAX 40"],["Magnificent 7","Magnificent 7"],["Weltkonzerne","Weltkonzerne"],["Bekannte Einzelwerte","Bekannte Einzelwerte"],["Deutschland","Deutschland"],["USA","USA"],["Europa","Europa"],["Asien & Welt","Asien & Welt"]];
$("rchips").innerHTML=chips.map(([k,l])=>`<button class="chip" data-k="${esc(k)}" aria-pressed="${rF===k}">${esc(l)}</button>`).join("");
$("rsort").innerHTML=RCOL[isF?"f":"a"].filter(c=>c[1]).map(([l,k])=>`<option value="${k}" ${rS===k?"selected":""}>Sortieren: ${l}</option>`).join("");$("rdir").textContent=rD<0?"▼ Groß → klein":"▲ Klein → groß";
const q=rQ.toLowerCase();let L;
if(isF){L=IDX.F.filter(f=>(!rF||(rF==="mine"?f.m:f.c===rF))&&(!q||(f.n+" "+f.i+" "+(f.s||"")+" "+(f.g||"")).toLowerCase().includes(q)));
rSortL(L,true);const LIM=matchMedia("(max-width:640px)").matches?(recherche.lim||25):1e9,LA=L;L=L.slice(0,LIM);
$("rhead").innerHTML=rTh(true);
$("rbody").innerHTML=L.map((f,k)=>`<tr data-h="p-${f.i}"><td class="tip">${k+1}</td><td><a href="#p-${f.i}" style="text-decoration:none;font-weight:600">${esc(f.n)}</a><br><span class="ids">${idsB(f.i,f.w)}</span> <span class="tip">${esc(f.s||"")}</span></td><td><span style="color:${(CM[f.c]||CM.sonst).c}">●</span> ${esc((CM[f.c]||CM.sonst).s)}</td><td class="n">${f.fv!=null?nf(f.fv,0)+" Mio. €":"–"}</td><td class="n">${pct(f.lk)}</td><td>${spk(f.sp,(f.r1||0)>=0)}</td><td class="n"><span class="pp ${f.r1<0?"neg":"pos"}">${sp(f.r1,1)}</span></td><td class="n"><span class="pp ${f.r5<0?"neg":"pos"}">${sp(f.r5,1)}</span></td><td class="n">${f.rk||"–"}</td></tr>`).join("")}
else{L=IDX.A.filter(a=>(!rF||a.g===rF)&&(!q||(a.n+" "+a.sym+" "+a.sec+" "+(a.ind||"")).toLowerCase().includes(q)));
rSortL(L,false);const LIM=matchMedia("(max-width:640px)").matches?(recherche.lim||25):1e9,LA=L;L=L.slice(0,LIM);
$("rhead").innerHTML=rTh(false);
$("rbody").innerHTML=L.map(a=>`<tr data-h="a-${a.id}"><td class="tip">${a.rk}</td><td><a href="#a-${a.id}" style="text-decoration:none;font-weight:600">${esc(a.n)}</a><br><span class="ids">${idsB(a.isin,a.wkn)}<button class="cp" data-c="${esc(a.sym)}" title="Kürzel kopieren">${esc(a.sym)}</button></span> <span class="tip">${esc(a.g)}</span></td><td><span style="color:${SECC[a.sec]||"#8d9cc4"}">●</span> ${esc(a.sec)}</td><td>${esc(REGN[a.reg]||"")}</td><td class="n">${money(a.px,a.cur)}</td><td class="n"><span class="pp ${a.d1<0?"neg":"pos"}">${sp(a.d1)}</span></td><td>${spk(a.sp,(a.y1||0)>=0)}</td><td class="n"><span class="pp ${a.y1<0?"neg":"pos"}">${sp(a.y1,1)}</span></td><td class="n">${a.yl?pct(a.yl):"–"}</td><td class="n">${a.tv?nf(a.tv/1e6,0)+" Mio. €":"–"}</td></tr>`).join("")}
{const LIM=matchMedia("(max-width:640px)").matches?(recherche.lim||25):1e9;const tot=(isF?IDX.F.filter(f=>(!rF||(rF==="mine"?f.m:f.c===rF))&&(!q||(f.n+" "+f.i+" "+(f.s||"")+" "+(f.g||"")).toLowerCase().includes(q))):IDX.A.filter(a=>(!rF||a.g===rF)&&(!q||(a.n+" "+a.sym+" "+a.sec+" "+(a.ind||"")).toLowerCase().includes(q)))).length;if(tot>LIM){$("rbody").insertAdjacentHTML("beforeend",`<tr class="rmore"><td colspan="20"><button class="btn" id="rmore">Weitere ${Math.min(25,tot-LIM)} anzeigen <small>(${tot-LIM} übrig)</small></button></td></tr>`);$("rmore").onclick=()=>{recherche.lim=LIM+25;recherche()}}$("rcnt").textContent=`${tot} Treffer`}$("rstamp").textContent="Stand "+STAND;mountCopy($("rbody"))}
$("rtab").onclick=e=>{const b=e.target.closest("[data-t]");if(b){recherche.lim=0;rTab=b.dataset.t;rF="";rS=rTab==="f"?"fv":"rk";rD=rTab==="f"?-1:1;recherche()}};
$("rchips").onclick=e=>{const b=e.target.closest("[data-k]");if(b){recherche.lim=0;rF=b.dataset.k;recherche()}};
$("rq").oninput=e=>{rQ=e.target.value;recherche.lim=0;recherche()};$("rsort").onchange=e=>{rS=e.target.value;const c=RCOL[rTab].find(x=>x[1]===rS);rD=c&&c[2]&&!c[3]?-1:1;recherche()};
$("rdir").onclick=()=>{rD=-rD;recherche()};
$("rhead").onclick=e=>{const t=e.target.closest("th[data-s]");if(!t)return;const k=t.dataset.s,c=RCOL[rTab].find(x=>x[1]===k);if(rS===k)rD=-rD;else{rS=k;rD=c&&c[2]&&!c[3]?-1:1}recherche()};
$("rbody").onclick=e=>{const r=e.target.closest("tr[data-h]");if(r&&!e.target.closest("a,button"))location.hash=r.dataset.h};


const refName=r=>r.startsWith("a:")?r.slice(2):(pObj(r.slice(2))||{n:r.slice(2)}).n;
const refCol=r=>r.startsWith("a:")?STKC:pObj(r.slice(2))?(CM[pObj(r.slice(2)).cls]||CM.sonst).c:"#8d9cc4";
const holdName=(f,k)=>{const sl=(f.tk||[])[k];return sl&&ASL[sl]?ASL[sl].n:String(f.t[k][0]).replace(/\s+(Inc\.?|Corp\.?|Corporation|Registered Shares.*|Reg\. ?Shs.*|Namens-Aktien.*|Inhaber-Aktien.*|Aandelen.*|Actions.*|Bearer Shares.*|vink\..*|Shares.*|N\.V\..*|S\.A\..*|SE$|AG$|plc.*|Ltd\.?.*)$/i,"").trim()};
const broad=r=>r&&((r.np||0)>=100||(r.t10!=null&&r.t10<35&&["aktien","etf","renten","misch","vv"].includes(r.c)));
const xray=ref=>{const out={cls:"Sonstige",sec:{},reg:{},hold:{},eq:0,lk:null,rk:null,iss:null,broad:false};
if(ref.startsWith("a:")){const a=ABY[ref.slice(2)];if(!a)return out;out.cls="Einzelaktien";out.sec[a.sec]=1;out.reg[a.reg]=1;out.hold[a.n]=1;out.eq=1;return out}
const p=pObj(ref.slice(2));if(!p)return out;out.cls=(CM[p.cls]||CM.sonst).n;
const fromFund=(f,row)=>{const sw=f.sw||[];let tot=0;for(const [n,v] of sw){const k=SECMAP[n]||"Sonstige";out.sec[k]=(out.sec[k]||0)+(v||0)/100;tot+=(v||0)/100}const rest=sw.length?"Sonstige":"Keine Angabe";if(tot<1)out.sec[rest]=(out.sec[rest]||0)+1-tot;
(f.t||[]).forEach(([,v],k)=>{const c=holdName(f,k);out.hold[c]=(out.hold[c]||0)+(v||0)/100});Object.assign(out.reg,M.reg[f.i]||row.reg||{SO:1})};
if(p.kind==="fund"){const D0=DET[p.id];const f=D0?D0.d:{};out.lk=p.row.lk;out.rk=p.row.rk;out.broad=broad(p.row);
if(p.cls==="renten"){out.sec.Anleihen=1;Object.assign(out.reg,M.reg[p.id]||p.row.reg||{EU:1})}else if(p.cls==="immo"){out.sec.Immobilienfonds=1;Object.assign(out.reg,M.reg[p.id]||p.row.reg||{EU:1})}else{fromFund(f,p.row);out.eq=p.cls==="misch"||p.cls==="vv"?.5:p.cls==="sonst"?.2:1}return out}
out.iss=p.em;
if(p.cls==="festzins"){out.sec.Anleihen=1;Object.assign(out.reg,p.reg||{EU:1});return out}
if(p.cls==="aa"){const a=ABY[p.basis];if(a){out.sec[a.sec]=1;out.reg[a.reg]=1;out.hold[a.n]=1}out.eq=1;return out}
if(p.cls==="express"){const D0=DET[p.look];if(D0)fromFund(D0.d,FBY[p.look]);out.eq=1;out.broad=true}return out};
const fillCol=pr=>pr>=75?"#16a34a":pr>=50?"#eab308":"#dc2626";
const isoD=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
/* Profi-Features: Sparkline, Ticker, Heatmap, Movers, Schnellsuche, Merkliste, Verlauf, Vergleich */
const spk=(arr,up,w=72,h=24)=>{if(!arr||arr.length<2)return `<svg class="spk" viewBox="0 0 ${w} ${h}"></svg>`;up=arr[arr.length-1]>=arr[0];const st=w/(arr.length-1),pts=arr.map((v,i)=>`${(i*st).toFixed(1)},${(h-2-(v/100)*(h-4)).toFixed(1)}`).join(" ");const c=up?"var(--grn)":"var(--red)";return `<svg class="spk" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true"><polyline points="${pts}" fill="none" stroke="${c}" stroke-width="1.6" stroke-linejoin="round"/></svg>`};
const heat=(v,sc)=>{let t=Math.max(-1,Math.min(1,(v||0)/sc));const t2=Math.sign(t)*Math.pow(Math.abs(t),.7);t=t2;const g=[22,163,74],r=[239,68,68],n=[148,163,184];const c=t>=0?n.map((x,i)=>Math.round(x+(g[i]-x)*t)):n.map((x,i)=>Math.round(x+(r[i]-x)*-t));return `rgb(${c})`};
function ticker(){const L=[...IDX.A].sort((a,b)=>a.rk-b.rk).slice(0,30);const one=L.map(a=>`<a href="#a-${a.id}"><b>${esc(a.n)}</b><span>${nf(a.px,2)}</span><span class="${a.d1<0?"neg":"pos"}">${sp(a.d1)}</span></a>`).join("");$("ticker").innerHTML=one+one}
let hmM="d1",hmX="dax",HEAT=null,hmRO=null;
const sq=(vals,x,y,w,h)=>{const out=[],tot=vals.reduce((p,q)=>p+q,0)||1,A=vals.map(v=>v*w*h/tot);let i=0;
while(i<A.length){const side=Math.min(w,h)||1,worst=r=>{const s=r.reduce((p,q)=>p+q,0),mx=Math.max(...r),mn=Math.min(...r);return Math.max(side*side*mx/(s*s),s*s/(side*side*mn))};
const row=[A[i]];let j=i+1;while(j<A.length&&worst([...row,A[j]])<=worst(row)){row.push(A[j]);j++}const s=row.reduce((p,q)=>p+q,0);
if(w>=h){const rw=s/(h||1);let yy=y;for(const v of row){const rh=v/(rw||1);out.push([x,yy,rw,rh]);yy+=rh}x+=rw;w-=rw}else{const rh=s/(w||1);let xx=x;for(const v of row){const cw=v/(rh||1);out.push([xx,y,cw,rh]);xx+=cw}y+=rh;h-=rh}i=j}return out};
const HMN={dax:["DAX 40","Kachelgröße = Börsenwert. Börsenwerte und Kurse: Yahoo Finance."],dj:["Dow Jones 30","Kachelgröße = Aktienkurs: Der Dow Jones ist [[preisgewichtet]], teure Aktien haben mehr Gewicht als große Unternehmen. Zusammensetzung nach letztem bekannten Stand."],sp:["S&P 500","Die [[60 größten Werte]] plus die [[5 größten Gewinner und Verlierer]] der nächsten 140 im gewählten Zeitraum. Kachelgröße = Börsenwert, gruppiert nach Branchen. Mitgliederliste: S&P-500-Datensatz (GitHub/datasets), Kurse und Börsenwerte: Yahoo Finance."],w:["MSCI World","Die [[60 größten Werte]] aus 23 Industrieländern plus die [[5 größten Gewinner und Verlierer]] der nächsten 140 nach Börsenwert. Annäherung: Der echte Index hat rund 1.300 Werte und gewichtet nach Streubesitz. Schwellenländer wie China, Taiwan oder Korea sind nicht enthalten."]};
async function heatmap(){if(!HEAT){try{HEAT=await (await fetch("heat.json")).json()}catch(e){HEAT={}}}
let L=(HEAT[hmX]||[]).filter(r=>(hmX==="dj"?r.px:r.mc)>0);if(hmX==="sp"||hmX==="w"){const S=[...L].sort((x,y)=>y.mc-x.mc),top=S.slice(0,60),pool=S.slice(60,200).filter(r=>r[hmM]!=null).sort((x,y)=>y[hmM]-x[hmM]),mv=[...pool.slice(0,5),...pool.slice(-5)];L=[...top,...mv.filter(r=>!top.includes(r))]}
const sc=hmM==="d1"?3:40,el=$("hm");$("hmtit").textContent=HMN[hmX][0];$("hmnote").innerHTML=hl(HMN[hmX][1]);
document.querySelector(".hmlg").innerHTML=hmM==="d1"?"−3 %<i></i>+3 %":"−40 %<i></i>+40 %";$("hmst").textContent="Stand "+(HEAT.stand||STAND);
const draw=()=>{const W=el.clientWidth,H=el.clientHeight;if(!W||!L.length){el.innerHTML=L.length?"":`<p class="tip" style="padding:12px">Keine Heatmap-Daten.</p>`;return}
const val=r=>hmX==="dj"?r.px:r.mc,by={};for(const r of L)(by[r.sec]=by[r.sec]||[]).push(r);
const secs=Object.entries(by).map(([k,v])=>[k,v.sort((a,b)=>val(b)-val(a)),v.reduce((s,r)=>s+val(r),0)]).sort((a,b)=>b[2]-a[2]);
const SR=sq(secs.map(s=>s[2]),0,0,W,H);let h="";
secs.forEach(([name,rows],k)=>{const [x,y,w,hh]=SR[k],head=w>70&&hh>50?14:0;h+=`<div class="ts" style="left:${x}px;top:${y}px;width:${w}px;height:${hh}px">${head?`<em>${esc(name)}</em>`:""}</div>`;
const R=sq(rows.map(val),x,y+head,w,hh-head);rows.forEach((r,i)=>{const [rx,ry,rw,rh]=R[i],big=Math.min(rw,rh),fs=Math.max(9,Math.min(22,big/4.2)),v=r[hmM];
const lab=rw>34&&rh>18?`<b style="font-size:${fs}px">${esc(r.n)}</b>${rh>fs*2.4?`<span style="font-size:${Math.max(9,fs*.8)}px">${sp(v,1)}</span>`:""}`:"";
const tip=`${r.n} · ${r.sec}${r.mc?" · Börsenwert "+nf(r.mc,0)+" Mrd. $":""}${hmX==="dj"&&r.px?" · Kurs "+nf(r.px,2)+" $":""} · 1 Tag ${sp(r.d1)} · 1 Jahr ${sp(r.y1,1)}`;
const st=`left:${rx}px;top:${ry}px;width:${rw}px;height:${rh}px;background:${heat(v,sc)}${rw<7||rh<7?";border-width:"+(rw<4||rh<4?0:.5)+"px":""}`;
h+=r.id?`<a href="#a-${r.id}" style="${st}" title="${esc(tip)}">${lab}</a>`:`<div class="tq" style="${st}" title="${esc(tip)}">${lab}</div>`})});
el.innerHTML=h};draw();if(!hmRO){hmRO=new ResizeObserver(()=>hmRO.draw&&hmRO.draw());hmRO.observe(el)}hmRO.draw=draw}
$("hmix").onclick=e=>{const b=e.target.closest("button");if(!b)return;hmX=b.dataset.x;for(const q of $("hmix").children)q.setAttribute("aria-pressed",q===b);heatmap()};
$("hmmode").onclick=e=>{const b=e.target.closest("button");if(!b)return;hmM=b.dataset.m;for(const q of $("hmmode").children)q.setAttribute("aria-pressed",q===b);heatmap()};
function movers(){const L=[...IDX.A].filter(a=>a.d1!=null).sort((a,b)=>b.d1-a.d1);const row=a=>`<a class="mv" href="#a-${a.id}"><span><b>${esc(a.n)}</b><small>${esc(a.sym)} · ${money(a.px,a.cur)}</small></span>${spk(a.sp,a.y1>=0)}<span class="n" style="text-align:right"><span class="pp ${a.d1<0?"neg":"pos"}">${sp(a.d1)}</span></span></a>`;
$("movers").innerHTML=`<div class="mvh">Gewinner</div>${L.slice(0,4).map(row).join("")}<div class="mvh">Verlierer</div>${L.slice(-4).reverse().map(row).join("")}`}
/* Merkliste & Verlauf */
const WK="kbl-watch",RK="kbl-recent";let WL=store.get(WK,[]),RL=store.get(RK,[]);
const keyRow=k=>k.startsWith("a:")?ABY[k.slice(2)]:FBY[k.slice(2)]||ZBY[k.slice(2)];
const keyHref=k=>k.startsWith("a:")?"#a-"+(ABY[k.slice(2)]||{}).id:"#p-"+k.slice(2);
const keyName=k=>{const r=keyRow(k);return r?(r.sn||r.n):k.slice(2)};
const miniRow=k=>{const r=keyRow(k);if(!r)return "";const isA=k.startsWith("a:"),c=isA?STKC:(CM[r.c||r.cls]||CM.sonst).c;return `<a class="mv" href="${keyHref(k)}"><span><b><span style="display:inline-block;width:7px;height:7px;border-radius:2px;background:${c};margin-right:7px"></span>${esc(short(keyName(k)))}</b><small>${isA?esc(r.sym):esc(r.i||"")}${r.px?" · "+money(r.px,r.cur):""}</small></span>${spk(r.sp,(r.y1??r.r1??0)>=0)}<span class="n" style="text-align:right">${r.d1!=null?`<span class="pp ${r.d1<0?"neg":"pos"}">${sp(r.d1)}</span>`:`<span class="tip">${esc(r.f?"fällig "+r.f:"")}</span>`}</span></a>`};
function lists(){$("watch").innerHTML=WL.length?WL.map(miniRow).join(""):`<p class="tip">Noch leer. Öffne ein Produkt oder eine Aktie und tippe auf ★ Merken.</p>`;$("recent").innerHTML=RL.length?RL.map(miniRow).join(""):`<p class="tip">Hier erscheinen die zuletzt geöffneten Seiten.</p>`}
const visit=k=>{RL=[k,...RL.filter(x=>x!==k)].slice(0,6);store.set(RK,RL)};
const starBtn=k=>`<button class="btn" data-star="${esc(k)}" aria-pressed="${WL.includes(k)}">${WL.includes(k)?"★ Gemerkt":"☆ Merken"}</button><button class="btn" data-cmp="${esc(k)}">⇄ Vergleichen</button>`;
document.addEventListener("click",e=>{const s=e.target.closest("[data-star]");if(s){const k=s.dataset.star;WL=WL.includes(k)?WL.filter(x=>x!==k):[k,...WL];store.set(WK,WL);s.textContent=WL.includes(k)?"★ Gemerkt":"☆ Merken";return}
const c=e.target.closest("[data-cmp]");if(c){const k=c.dataset.cmp;if(!CMP.includes(k))CMP=[...CMP,k].slice(-4);store.set("kbl-cmp",CMP);location.hash="vergleich"}});
/* Schnellsuche */
let CK=[],CI=0;
const cmdItems=()=>[...IDX.F.map(f=>({k:"p:"+f.i,h:"#p-"+f.i,n:f.n,s:f.i+" · "+(f.w||""),c:(CM[f.c]||CM.sonst).c,q:(f.n+" "+f.i+" "+(f.w||"")+" "+(f.s||"")).toLowerCase()})),...ZP.map(z=>({k:"p:"+z.i,h:"#p-"+z.i,n:z.n,s:z.i+" · "+z.w,c:CM[z.cls].c,q:(z.n+" "+z.i+" "+z.w).toLowerCase()})),...IDX.A.map(a=>({k:"a:"+a.n,h:"#a-"+a.id,n:a.n,s:(a.isin||a.sym)+" · "+a.g,c:STKC,q:(a.n+" "+a.sym+" "+(a.isin||"")+" "+(a.wkn||"")+" "+a.sec+" "+(a.ind||"")).toLowerCase()})),...[["#start","Marktlage"],["#recherche","Recherche"],["#vergleich","Vergleich"],["#konditionen","Konditionen"],["#news","News"]].map(([h,n])=>({h,n,s:"Bereich",c:"var(--mute)",q:n.toLowerCase()}))];
function cmdRender(){const q=$("cmdq").value.toLowerCase().trim();const all=cmdItems();CK=(q?all.filter(x=>q.split(/\s+/).every(w=>x.q.includes(w))):all.filter(x=>x.s==="Bereich").concat(RL.map(k=>all.find(x=>x.k===k)).filter(Boolean))).slice(0,40);CI=Math.min(CI,Math.max(0,CK.length-1));
$("cmdl").innerHTML=CK.length?CK.map((x,i)=>`<li role="option" aria-selected="${i===CI}"><a href="${x.h}"><i style="background:${x.c}"></i><span>${esc(x.n)}</span><small>${esc(x.s)}</small></a></li>`).join(""):`<li class="tip" style="padding:14px">Keine Treffer.</li>`;
const sel=$("cmdl").children[CI];if(sel&&sel.scrollIntoView)sel.scrollIntoView({block:"nearest"})}
const cmdOpen=()=>{$("cmdk").classList.add("on");$("cmdq").value="";CI=0;cmdRender();setTimeout(()=>$("cmdq").focus(),20)};
const cmdClose=()=>$("cmdk").classList.remove("on");
$("kbtn").onclick=cmdOpen;$("cmdq").oninput=()=>{CI=0;cmdRender()};
$("cmdk").onclick=e=>{if(e.target===$("cmdk"))cmdClose();if(e.target.closest("a"))cmdClose()};
document.addEventListener("keydown",e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();cmdOpen();return}
if(e.key==="/"&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){e.preventDefault();cmdOpen();return}
if(!$("cmdk").classList.contains("on"))return;if(e.key==="Escape")cmdClose();if(e.key==="ArrowDown"){e.preventDefault();CI=Math.min(CK.length-1,CI+1);cmdRender()}if(e.key==="ArrowUp"){e.preventDefault();CI=Math.max(0,CI-1);cmdRender()}if(e.key==="Enter"&&CK[CI]){e.preventDefault();location.hash=CK[CI].h.slice(1);cmdClose()}});
/* Vergleich */
let CMP=store.get("kbl-cmp",["p:DE000ETFL508","p:DE000ETFL011","a:SAP"]),cmpR="1J";
let CMPC=["#4f46e5","#0ea5a4","#d97706","#db2777"];
const fundCol=r=>/vanguard/i.test((r&&r.g)||"")?BRAND.Vanguard:"#e60000";
const keyCol=k=>k.startsWith("a:")?BRAND[k.slice(2)]||STKC:fundCol(FBY[k.slice(2)]);
const cdist=(p,q)=>{const f=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));const A=f(p),B=f(q);return Math.hypot(A[0]-B[0],A[1]-B[1],A[2]-B[2])};
const cmpCols=()=>{const alt=["#0ea5a4","#d97706","#7c3aed","#2563eb","#db2777","#65a30d"],used=[];return CMP.map(k=>{let c=keyCol(k);if(used.some(u=>cdist(u,c)<90))c=alt.find(x=>!used.some(u=>cdist(u,x)<90));used.push(c);return c})};
const cmpKey=k=>k.startsWith("a:")?k:k.slice(2);
async function vergleich(){CMPC=cmpCols();$("cmpdl").innerHTML=[...IDX.F.map(f=>short(f.n)+" · "+f.i),...IDX.A.map(a=>a.n+" · Aktie")].map(l=>`<option value="${esc(l)}"></option>`).join("");
CMP=CMP.filter(k=>keyRow(k)&&!ZBY[k.slice(2)]);await Promise.all(CMP.map(k=>det(cmpKey(k))));
$("cmpchips").innerHTML=CMP.map((k,i)=>`<button class="chip" data-rm="${esc(k)}" title="Entfernen"><i style="background:${CMPC[i]}"></i>${esc(short(keyName(k)))} ×</button>`).join("");
const S=CMP.map(k=>ser(cmpKey(k)));const anyX=S.find(Boolean);$("cmpst").textContent=anyX?"Stand "+fmtD(anyX.d[anyX.d.length-1][0]):"";
$("cmpchart").innerHTML=`<h3><span>Wertentwicklung normiert <span class="tip" id="cmpdt"></span></span><span class="rng" id="cmprng">${RANGES.map(r=>`<button data-r="${r}" aria-pressed="${r===cmpR}">${r}</button>`).join("")}</span></h3><div class="tm-lg" style="display:flex;gap:14px;flex-wrap:wrap;font-size:12.5px;color:var(--mute);min-height:20px" id="cmplg"></div><div class="chart" style="height:340px"><svg id="cmpsvg"></svg></div><p class="note" style="margin-top:4px">Über den Chart fahren oder tippen: Werte aller Linien am gewählten Tag. 1T und 1W nutzen Intraday-Kurse; Fonds ohne Börsenkurs haben dort keine Linie.</p>`;
$("cmprng").onclick=e=>{const b=e.target.closest("button");if(b){cmpR=b.dataset.r;vergleich()}};
const svg=$("cmpsvg");const draw=()=>{const W=svg.clientWidth,H=svg.clientHeight;if(!W)return;const intra=cmpR==="1T"||cmpR==="1W";const ser2=S.map(x=>!x?[]:intra&&!((cmpR==="1T"?x.i1:x.i5)||[]).length?[]:slice(x,cmpR));const ok=ser2.filter(s=>s.length>1);
if(!ok.length){svg.innerHTML=`<text x="${W/2}" y="${H/2}" text-anchor="middle">Keine Daten für diesen Zeitraum</text>`;$("cmplg").innerHTML="";return}
const t0=(intra?Math.min:Math.max)(...ok.map(s=>s[0][0])),t1=(intra?Math.max:Math.min)(...ok.map(s=>s[s.length-1][0]));
const N=ser2.map(s=>{const a=s.filter(p=>p[0]>=t0&&p[0]<=t1);return a.length>1?a.map(p=>[p[0],p[1]/a[0][1]*100]):[]});const all=N.flat().map(p=>p[1]);if(!all.length){svg.innerHTML=`<text x="${W/2}" y="${H/2}" text-anchor="middle">Keine gemeinsamen Daten für diesen Zeitraum</text>`;return}
const lo=Math.min(...all)*.98,hi=Math.max(...all)*1.02,m={l:8,r:52,t:10,b:22},X=t=>m.l+(W-m.l-m.r)*(t-t0)/((t1-t0)||1),Y=v=>m.t+(H-m.t-m.b)*(1-(v-lo)/(hi-lo)),Tx=px=>t0+(px-m.l)/((W-m.l-m.r)||1)*(t1-t0);
let h="";for(let q=0;q<5;q++){const v=lo+(hi-lo)*q/4;h+=`<line x1="${m.l}" x2="${W-m.r}" y1="${Y(v)}" y2="${Y(v)}" style="stroke:var(--grid)"/><text x="${W-m.r+6}" y="${Y(v)+4}">${nf(v,0)}</text>`}
h+=`<line x1="${m.l}" x2="${W-m.r}" y1="${Y(100)}" y2="${Y(100)}" style="stroke:var(--mute)" stroke-dasharray="3 4"/>`;
N.forEach((s,i)=>{if(s.length)h+=`<path d="${s.map((p,j)=>(j?"L":"M")+X(p[0]).toFixed(1)+","+Y(p[1]).toFixed(1)).join("")}" fill="none" stroke="${CMPC[i]}" stroke-width="2.2" stroke-linejoin="round"/>`});
h+=`<text x="${m.l}" y="${H-5}">${fmtD(t0,intra)}</text><text x="${W-m.r}" y="${H-5}" text-anchor="end">${fmtD(t1,intra)}</text>`;
h+=`<g class="hv" style="display:none"><line y1="${m.t}" y2="${H-m.b}" stroke="#8d9cc4" stroke-dasharray="3 3"/>${N.map((s,i)=>s.length?`<circle r="4.5" fill="${CMPC[i]}" stroke="var(--t1)" stroke-width="2" data-i="${i}"/>`:"").join("")}</g>`;svg.innerHTML=h;
const leg=vals=>$("cmplg").innerHTML=N.map((s,i)=>s.length?`<span><i style="display:inline-block;width:14px;height:3px;border-radius:2px;vertical-align:middle;margin-right:6px;background:${CMPC[i]}"></i>${esc(short(keyName(CMP[i])))} <b class="${vals[i]<100?"neg":"pos"} num">${sp(vals[i]-100,1)}</b></span>`:"").join("");
const endV=N.map(s=>s.length?s[s.length-1][1]:null);leg(endV);$("cmpdt").textContent="";
const hv=svg.querySelector(".hv"),ln=hv.querySelector("line");
const near=(s,t)=>{let lo2=0,hi2=s.length-1;while(hi2-lo2>1){const md=(lo2+hi2)>>1;if(s[md][0]<=t)lo2=md;else hi2=md}return Math.abs(s[lo2][0]-t)<=Math.abs(s[hi2][0]-t)?s[lo2]:s[hi2]};
svg.onpointermove=e=>{const b=svg.getBoundingClientRect(),px=Math.max(m.l,Math.min(W-m.r,e.clientX-b.left)),t=Tx(px);hv.style.display="";ln.setAttribute("x1",px);ln.setAttribute("x2",px);
const vals=N.map(s=>s.length?near(s,t):null);hv.querySelectorAll("circle").forEach(c=>{const p=vals[+c.dataset.i];c.setAttribute("cx",X(p[0]));c.setAttribute("cy",Y(p[1]))});
leg(vals.map(p=>p?p[1]:null));$("cmpdt").textContent="· "+fmtD(t,intra)};
svg.onpointerleave=()=>{hv.style.display="none";leg(endV);$("cmpdt").textContent=""}};
draw();new ResizeObserver(draw).observe(svg);
cmpOverlap();
$("cmptb").innerHTML=CMP.map((k,i)=>{const r=keyRow(k),isA=k.startsWith("a:"),f=!isA&&DET[k.slice(2)]?DET[k.slice(2)].d:null,W=f&&f.we||{};return `<tr data-h="${keyHref(k).slice(1)}"><td><span style="display:inline-block;width:8px;height:8px;border-radius:2px;background:${CMPC[i]};margin-right:8px"></span><b>${esc(short(keyName(k)))}</b></td><td>${isA?esc(r.sec):esc((CM[r.c]||CM.sonst).n)}</td><td class="n">${money(r.px,r.cur)}</td><td class="n"><span class="pp ${r.d1<0?"neg":"pos"}">${sp(r.d1)}</span></td><td class="n"><span class="pp ${(r.y1??r.r1)<0?"neg":"pos"}">${sp(r.y1??r.r1,1)}</span></td><td class="n">${isA?sp(r.y5,0):sp(r.r5,1)}</td><td class="n">${isA?(r.yl?pct(r.yl)+" Div.":"–"):pct(r.lk)+" lfd."}</td><td class="n">${isA?(r.vol?pct(r.vol,0)+" Vola":"–"):(r.rk||"–")+" · "+(W.v1?pct(num(W.v1))+" Vola":"–")}</td></tr>`}).join("")||`<tr><td colspan="8" class="tip">Füge oben Werte hinzu.</td></tr>`}
$("cmpq").onchange=e=>{const l=e.target.value;let k=null;const f=IDX.F.find(x=>short(x.n)+" · "+x.i===l);if(f)k="p:"+f.i;const a=IDX.A.find(x=>x.n+" · Aktie"===l);if(a)k="a:"+a.n;if(k&&!CMP.includes(k)){CMP=[...CMP,k].slice(-4);store.set("kbl-cmp",CMP);e.target.value="";vergleich()}};
$("cmpchips").onclick=e=>{const b=e.target.closest("[data-rm]");if(b){CMP=CMP.filter(k=>k!==b.dataset.rm);store.set("kbl-cmp",CMP);vergleich()}};
$("cmptb").onclick=e=>{const r=e.target.closest("tr[data-h]");if(r)location.hash=r.dataset.h};

/* Überschneidungen im Vergleich */
const OVX=new Set(["Sonstige","Keine Angabe","NA"]);
function cmpOverlap(){const el=$("cmpov");if(!el)return;
if(CMP.length<2){el.innerHTML=CMP.length?`<div class="t s12"><h3>Überschneidungen</h3><p class="tip" style="margin:0">Füge mindestens einen zweiten Fonds, ETF oder eine Aktie hinzu: Dann erscheinen gemeinsame Einzelwerte, Branchen und Länder.</p></div>`:"";return}
const X=CMP.map(k=>xray(k)),names=CMP.map(k=>short(keyName(k)));
const dims=[["Einzelwerte","hold","#4f46e5",x=>x],["Branchen","sec","#0ea5a4",x=>x],["Regionen","reg","#d97706",x=>REGN[x]||x]];
const ov=(maps)=>{const ks=new Set(maps.flatMap(m=>Object.keys(m)));let s=0;for(const k of ks){if(OVX.has(k))continue;s+=Math.min(...maps.map(m=>m[k]||0))}return s*100};
const verdict=v=>v>=60?"hoch: kaum zusätzliche Streuung":v>=30?"mittel":v>0?"gering: gute Ergänzung":"keine";
let h=`<div class="t s12"><h3><span>Überschneidungen</span><span class="tip">Anteil, den je zwei Werte gemeinsam haben (Summe der kleineren Gewichte)</span></h3><div class="ovs">`;
for(const [lab,key,col] of dims){const maps=X.map(x=>x[key]||{});
const pairs=[];for(let i=0;i<CMP.length;i++)for(let j=i+1;j<CMP.length;j++)pairs.push({i,j,v:ov([maps[i],maps[j]])});pairs.sort((p,q)=>q.v-p.v);const top=pairs[0],v=top.v;
const nShared=Object.keys(Object.assign({},...maps)).filter(k=>!OVX.has(k)&&maps.filter(m=>(m[k]||0)>0).length>=2).length;
h+=`<div class="ovk" style="--oc:${col}"><span>${lab}${CMP.length>2?" · größte Überschneidung":""}</span><b>${key==="hold"&&v>0&&!X.some((x,i)=>CMP[i].startsWith("a:"))?"≥ ":""}${nf(v,1)} %</b><p>${CMP.length>2?`<i style="display:inline-block;width:8px;height:8px;border-radius:2px;background:${CMPC[top.i]}"></i> ${esc(names[top.i])} × <i style="display:inline-block;width:8px;height:8px;border-radius:2px;background:${CMPC[top.j]}"></i> ${esc(names[top.j])}<br>`:""}${nShared} ${key==="hold"?"gemeinsame Top-Position"+(nShared===1?"":"en"):"gemeinsam"} · ${key==="hold"?(v>=15?"hoch: viele gleiche Top-Titel":v>=5?"mittel":v>0?"gering":"keine"):verdict(v)}</p><div class="gb"><i style="width:${Math.min(100,v)}%"></i></div>${pairs.length>1?`<div class="ovp">${pairs.map(p=>`<span title="${esc(names[p.i])} × ${esc(names[p.j])}"><i style="background:${CMPC[p.i]}"></i><i style="background:${CMPC[p.j]}"></i> ${nf(p.v,0)} %</span>`).join("")}</div>`:""}</div>`}
h+=`</div><p class="note">Einzelwerte auf Basis der veröffentlichten Top-10-Positionen je Fonds (Deka, Stand ${esc(STAND)}); eine Einzelaktie zählt als 100 %. Regionen teils geschätzt. ${CMP.length>2?"Farbpaare: Überschneidung je zwei Werte. Spalte Gemeinsam: kleinstes Gewicht unter den Werten, die die Position halten (x/"+CMP.length+" = in so vielen Werten enthalten).":""}</p></div>`;
for(const [lab,key,col,nm] of dims){const maps=X.map(x=>x[key]||{});const ks=[...new Set(maps.flatMap(m=>Object.keys(m)))];
const rows=ks.map(k=>{const w=maps.map(m=>(m[k]||0)*100),n=w.filter(v=>v>0).length;return {k,w,n,mn:OVX.has(k)||n<2?0:Math.min(...w.filter(v=>v>0)),sum:w.reduce((a,b)=>a+b,0)}}).filter(r=>key!=="hold"||r.n>=2).sort((a,b)=>(OVX.has(a.k)-OVX.has(b.k))||(b.n-a.n)||(b.mn-a.mn)||(b.sum-a.sum));
const mx=Math.max(1,...rows.flatMap(r=>r.w));
h+=`<div class="t ${CMP.length>2?(key==="reg"?"s12":"s6"):"s4"}" style="--oc:${col}"><h3><span>${key==="hold"?"Gemeinsame Einzelwerte":lab+" im Vergleich"}</span><span class="tip">in %</span></h3>${rows.length?`<div class="scroll"><table class="ovt"><thead><tr><th>${key==="hold"?"Position":key==="sec"?"Branche":"Region"}</th>${CMP.map((k,i)=>`<th title="${esc(names[i])}"><i title="${esc(names[i])}" style="display:inline-block;width:9px;height:9px;border-radius:2px;background:${CMPC[i]}"></i></th>`).join("")}<th title="kleinstes Gewicht = gemeinsamer Anteil">Gemeinsam</th></tr></thead><tbody>${rows.slice(0,key==="hold"?14:10).map(r=>{const sl=key==="hold"&&ABY[r.k]?ABY[r.k].id:null;return `<tr class="${r.n>=2&&!OVX.has(r.k)?"sh":""}"><td>${sl?`<a href="#a-${sl}">${esc(nm(r.k))}</a>`:esc(nm(r.k))}</td>${r.w.map((v,i)=>`<td class="${v?"":"o"}">${v?nf(v,1):"–"}${CMP.length===2?`<span class="cb" style="width:${(v/mx*28).toFixed(0)}px;background:${CMPC[i]}"></span>`:""}</td>`).join("")}<td class="mn">${r.mn>0?nf(r.mn,1)+(CMP.length>2?`<span class="tip"> ${r.n}/${CMP.length}</span>`:""):"–"}</td></tr>`}).join("")}</tbody></table></div>`:`<p class="tip">Keine gemeinsamen Top-Positionen: Die Werte ergänzen sich bei den Einzeltiteln.</p>`}</div>`}
el.innerHTML=h}

/* News */
let NEWS=null;
async function newsFill(a){const el=$("nwl");if(!el)return;if(!NEWS){try{NEWS=await (await fetch("news.json",{cache:"no-store"})).json()}catch(e){NEWS={n:{}}}}
if(!$("nwl"))return;$("nwst").textContent=NEWS.stand?"Stand "+NEWS.stand:"";const L=(NEWS.n||{})[a.id]||[];
const ago=ts=>{const m=(Date.now()/1e3-ts)/60;return m<60?`vor ${Math.max(1,Math.round(m))} Min.`:m<1440?`vor ${Math.round(m/60)} Std.`:new Date(ts*1e3).toLocaleDateString("de-DE")};
el.innerHTML=L.length?`<ul class="nwu">${L.map(n=>`<li>${/^https:\/\//.test(n.u||"")?`<a href="${esc(n.u)}" target="_blank" rel="noopener noreferrer">${esc(n.t)}</a>`:esc(n.t)}<small>${esc(n.p||"")}${n.ts?" · "+ago(n.ts):""}</small></li>`).join("")}</ul>`:`<p class="tip">Keine aktuellen Schlagzeilen gefunden.</p>`}

/* Aktualisieren-Knopf: Auftrag an Claude über die Kommentarfunktion */
async function askUpdate(btn){const msg=$("updmsg");const say=(t,c)=>{msg.textContent=t;msg.className="updmsg "+(c||"");msg.hidden=false;clearTimeout(say.t);say.t=setTimeout(()=>msg.hidden=true,12000)};
let cm=null;try{cm=window.claude&&await window.claude.use("comments")}catch(e){}
if(!cm){say("Aktualisieren geht hier nicht direkt. Schreib im Chat mit Claude einfach „aktualisiere“.","warn");return}
let st="off";try{st=await cm.canSendToClaude()}catch(e){}
if(st!=="available"){say(st==="no_session"?"Gerade ist keine Claude-Sitzung erreichbar. Schreib im Chat „aktualisiere“, sobald die Sitzung offen ist.":st==="writers_only"?"Nur die Besitzerin bzw. der Besitzer der Seite kann die Aktualisierung anstoßen.":"Aktualisieren ist in dieser Ansicht nicht verfügbar. Schreib im Chat „aktualisiere“.","warn");return}
btn.disabled=true;try{const anchor=await cm.anchorFor(btn);await cm.sendToClaude({anchor,text:"aktualisiere: bitte Kurse, Deka-Fondsdaten und Heatmaps neu laden und das Cockpit neu veröffentlichen."});
say("Auftrag an Claude gesendet. Die neuen Daten sind in etwa 1–2 Minuten veröffentlicht, dann die Seite neu laden.","ok")}
catch(e){say(e&&e.code==="consent_required"?"Bitte erst erlauben, dass die Seite in deinem Namen kommentieren darf, dann erneut tippen.":"Senden hat nicht geklappt. Schreib im Chat „aktualisiere“.","warn")}finally{btn.disabled=false}}
$("updbtn").onclick=()=>{location.reload()};

/* Konditionen: Depotpreise der Stadtsparkasse München und des DekaBank Depots (Quelle: Preisverzeichnisse, siehe KQ) */
const KQ={plv:["Preis- und Leistungsverzeichnis Stadtsparkasse München","Fassung 20. November 2026","https://www.sskm.de/content/dam/myif/sskm/work/dokumente/pdf/preise-leistungen/preis-leistungsverzeichnis.pdf"],
 wpi:["Kundeninformation zu Geschäften in Wertpapieren (Kostenbeispiele)","Stand 11. Mai 2026","https://www.sskm.de/content/dam/myif/sskm/work/dokumente/pdf/sskm/wertpapier-information.pdf"],
 deka:["Preis- und Leistungsverzeichnis DekaBank Depot","Fassung Januar 2026","https://mmscache.deka.de/DekaBank_Depot_Preis_Leistungsverzeichnis.pdf"],
 web:["Depot-Seiten sskm.de","abgerufen 06.12.2026","https://www.sskm.de/de/home/privatkunden/wertpapiere-und-boerse/depots.html"]};
const KDEP=[
 {id:"klassik",n:"Klassik-Depot",c:"#6366f1",ic:"🏦",tag:"Alle Anlageklassen, Beratung in der Filiale",big:"9 € pro Quartal",bigs:"Grundpreis, entfällt bei Aktivität",
  rows:[["Grundpreis","9,00 € pro Quartal. Entfällt fürs Folgequartal bei mind. 1 Kauf/Verkauf oder ab 300 € Sparplanvolumen im Quartal (Minderjährige: ab 75 €)"],["Verwahrung","0,045 % pro Quartal vom Kurswert (Girosammelverwahrung), mind. 1,25 €"],["Order online","0,50 % vom Kurswert, mind. 15 €, max. 160 € (Inland); Ausland mind. 35 €"],["Order Filiale/Telefon","1,00 % vom Kurswert, mind. 25 € (Inland) bzw. 35 € (Ausland), kein Höchstbetrag"],["Sparplan Aktien/ETFs/Zertifikate","1,00 % vom Kurswert + 1,00 € je Ausführung"],["Fonds über die Fondsgesellschaft","Filiale: voller Ausgabeaufschlag · online: halbe Mandantenprovisionierung"],["Limit","2,50 € je Erteilung/Änderung, wenn nicht am selben Tag ausgeführt"]],src:"plv"},
 {id:"sneo",n:"S-Neo-Depot",c:"#0ea5a4",ic:"📱",tag:"Selbstentscheider, nur in der App Sparkasse",big:"1 € pro Order",bigs:"Depotführung bis 24.999,99 € kostenlos",
  rows:[["Depotführung","0 € bis 24.999,99 € Depotwert; ab 25.000 € 0,0625 % pro Quartal auf das gesamte Depot"],["Order (S-App)","1,00 € je Order, Handel über Tradegate Exchange (Zertifikate: Börse Stuttgart cats-Direct)"],["Sparplan","0,00 € (Aktien, ETFs, Fonds, Zertifikate)"],["Limit","0,00 €"],["Kapitalmaßnahmen","0,00 €"],["Fonds ohne Tradegate-Notiz","außerbörslich zum Nettoinventarwert"]],src:"plv"},
 {id:"deka",n:"DekaBank Depot",c:"#e03131",ic:"📈",tag:"Deka-Fonds, Partnerfonds, ausgewählte Zertifikate",big:"12,50 € pro Jahr",bigs:"mit Online-Nutzung bzw. elektronischem Postfach",
  rows:[["Depotpreis","19,50 € pro Jahr (16,39 € netto); mit Online-Nutzung über Sparkasse/deka.de: 12,50 € (10,50 € netto)"],["Kostenfrei","Minderjährige · Depots nur für Deka-AS-Sparpläne · nur Altersvorsorge (BonusRente, ZukunftsPlan, BasisRente)"],["VL-Depot","12,50 € pro Jahr"],["Kauf / Verkauf","Kauf zum Ausgabepreis (inkl. Ausgabeaufschlag), Verkauf zum Anteilwert ohne Transaktionsgebühr"],["Sparplan","Einrichtung, Änderung, Dynamisierung ab 25 € inklusive"],["Inklusive","Wiederanlage der Ausschüttung zum Anteilwert, Überträge, Jahresdepotauszug, Steuerbescheinigung"],["Abrechnung","fällig am 30. November, Einzug am ersten Freitag im Dezember"]],src:"deka"},
 {id:"starter",n:"Starter-Depot",c:"#f59e0b",ic:"🚀",tag:"Depot-Neukunden von 0 bis 29 Jahren",big:"0 € für 2 Jahre",bigs:"danach wie Klassik-Depot",
  rows:[["Depotführung","24 Monate ohne Grundpreis und Verwahrentgelt, danach wie Klassik-Depot"],["Order","wie Klassik-Depot, online bis zu 50 % günstiger als in der Filiale"],["Voraussetzung","noch kein Sparkassen-Depot bei der SSKM, Girokonto auf den eigenen Namen; nur einmal pro Person, keine Umwandlung bestehender Depots"],["Eröffnung","papierlos im Online-Banking ab 18, darunter mit Zustimmung der Eltern"]],src:"web"},
 {id:"kind",n:"Kinderdepot",c:"#22c55e",ic:"🧸",tag:"Vermögensaufbau für Kinder",big:"0 € Depotführung",bigs:"50 € Startbonus für den ersten Sparplan",
  rows:[["Depotführung","kostenlos"],["Aktion","50 € Startbonus für Neusparer mit erstem Sparplan (steuerpflichtig, wird in Wertpapiere investiert)"],["Grundpreis-Regel","Bei Minderjährigen entfällt der Grundpreis im Klassik-Depot schon ab 75 € Sparplanvolumen im Quartal"],["Hinweis","gute Basis für staatlich geförderte Programme, z. B. Frühstart-Rente"]],src:"web"}];
const KMORE=[["Ausübung Kapitalmaßnahmen (Bezug junger Aktien, Verwertung, Optionsscheine)","1,00 % vom Kurswert, mind. 25 €","0 €"],["Bezugs-/Teilrechte bis 5 € · bis 50 € · ab 50 €","0 € · 3 € · 1,00 %, mind. 25 €","0 €"],["Wandelanleihen bei Wandel, Optionsausübung","1,00 % vom Kurswert, mind. 25 €","0 €"],["Jährlicher Depotauszug","0 €","0 €"],["Unterjährige Erträgnisaufstellung, Zweitschriften","50 € pro Stunde, mind. 15 € je Posten","50 € pro Stunde, mind. 15 € je Posten"],["Quellensteuer-Rückerstattung je Antrag","75 € (BE, FR) · 390 € (z. B. CA, ES, SE) · 490 € (z. B. AT, DK, IE, IT)","gleich"],["Verpfändung / Sperre auf Kundenwunsch","8,90 €","8,90 €"],["Vorzeitige Verfügung Belegschaftsaktien","29,65 €","29,65 €"],["Übertrag im Haus · an Finanzagentur","0 €","0 €"],["Übertrag an andere Bank","fremde Entgelte","fremde Entgelte"],["Ein-/Auslieferung effektiver Stücke","190 € zzgl. Aufwand","190 € zzgl. Aufwand"],["Einlösung Zins-/Dividendenscheine (Eigenverwahrung)","1,00 % vom Kurswert, mind. 25 €","0 €"]];
const KTIPS=[["Kunde möchte Beratung, Einzelwerte, Anleihen oder Auslandsbörsen","Klassik-Depot (bei aktivem Sparplan ab 100 € im Monat entfällt der Grundpreis)","#6366f1"],["Selbstentscheider mit App, ETF- oder Aktiensparplan, Depot unter 25.000 €","S-Neo-Depot","#0ea5a4"],["Fondssparer mit Deka-Fonds, VL-Verträge, Riester/Rürup","DekaBank Depot","#e03131"],["Unter 30 und noch kein Depot bei der SSKM","Starter-Depot: zwei Jahre ohne Depotkosten","#f59e0b"],["Eltern/Großeltern wollen für ein Kind sparen","Kinderdepot mit 50 € Startbonus","#22c55e"]];
function kondView(){const root=$("kdg");if(!root)return;const st=kondView.s||(kondView.s={v:15000,n:4,ov:2500,ch:"on",sp:100,aa:3.75,ab:10000});
 const e2=v=>(+v||0).toLocaleString("de-DE",{style:"currency",currency:"EUR",minimumFractionDigits:2,maximumFractionDigits:2});
 const q=(k)=>`<a class="kq" href="${KQ[k][2]}" target="_blank" rel="noopener noreferrer" title="${esc(KQ[k][0])}">${esc(KQ[k][1])}</a>`;
 let h=`<div class="t s12 khero"><div><span class="kpill">Stadtsparkasse München · DekaBank</span><h2>Depotpreise &amp; Konditionen</h2><p>Alle Entgelte für Depotführung, Orders und Sparpläne auf einen Blick, mit Kostenrechner für das Kundengespräch. Alle Preise zzgl. fremder Entgelte (Börsen- und Handelsplatzentgelte).</p></div><div class="ksrc">${Object.keys(KQ).map(k=>`<a href="${KQ[k][2]}" target="_blank" rel="noopener noreferrer"><b>${esc(KQ[k][0])}</b><span>${esc(KQ[k][1])}</span></a>`).join("")}</div></div>`;
 h+=`<div class="t s12 kdeps"><h3><span>Depotmodelle</span><span class="tip">Tippen für alle Details</span></h3><div class="kdg">${KDEP.map(d=>`<details class="kdep" style="--kc:${d.c}" ${kondView.open===d.id?"open":""} data-kd="${d.id}"><summary><span class="kic">${d.ic}</span><span class="kn"><b>${esc(d.n)}</b><small>${esc(d.tag)}</small></span><span class="kbig"><b>${esc(d.big)}</b><small>${esc(d.bigs)}</small></span></summary><dl>${d.rows.map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl><p class="note">Quelle: ${esc(KQ[d.src][0])}, ${q(d.src)}</p></details>`).join("")}</div></div>`;
 /* Kostenrechner Klassik vs. S-Neo vs. Starter */
 const V=Math.max(0,+st.v||0),N=Math.max(0,Math.round(+st.n||0)),OV=Math.max(0,+st.ov||0),SP=Math.max(0,+st.sp||0),on=st.ch==="on";
 const ord=on?Math.min(160,Math.max(15,OV*0.005)):Math.max(25,OV*0.01),aq=Math.max(Math.min(N,4),SP*3>=300?4:0);
 const kl={g:9*(4-aq),v:4*Math.max(1.25,V*0.00045),o:N*(OV?ord:0),s:SP?12*(SP*0.01+1):0},sn={g:0,v:V>=25000?4*V*0.000625:0,o:N*(OV?1:0),s:0},stt={g:0,v:0,o:kl.o,s:kl.s};
 const tot=o=>o.g+o.v+o.o+o.s,R=[["Klassik-Depot "+(on?"(online)":"(Filiale)"),kl,"#6366f1"],["S-Neo-Depot",sn,"#0ea5a4"],["Starter-Depot (Jahr 1–2)",stt,"#f59e0b"]],mx=Math.max(...R.map(r=>tot(r[1])),1),best=Math.min(...R.slice(0,2).map(r=>tot(r[1])));
 const inp=(k,l,u,step)=>`<label class="kin"><span>${l}</span><div class="pamt"><input type="number" min="0" step="${step}" inputmode="decimal" data-ks="${k}" value="${st[k]}"><span>${u}</span></div></label>`;
 h+=`<div class="t s7 kcalc"><h3><span>Kostenrechner pro Jahr</span><span class="tip">Aktien &amp; ETFs, Inlandsbörse</span></h3><div class="kins">${inp("v","Depotwert","€",1000)}${inp("n","Einzelorders pro Jahr","×",1)}${inp("ov","Ø Ordervolumen","€",500)}${inp("sp","Sparplan pro Monat","€",25)}<label class="kin"><span>Ordererteilung Klassik</span><span class="seg2" id="kch"><button data-v="on" aria-pressed="${on}">Online</button><button data-v="fi" aria-pressed="${!on}">Filiale</button></span></label></div>
 <div class="kres">${R.map(([n,o,c])=>{const t=tot(o);return `<div class="kr${R.indexOf(R.find(r=>r[1]===o))<2&&Math.abs(t-best)<0.005?" best":""}" style="--kc:${c}"><div class="krh"><b>${esc(n)}</b><span>${e2(t)}</span></div><i class="krb"><u style="width:${t/mx*100}%"></u></i><small>${[["Grundpreis",o.g],["Verwahrung",o.v],["Orders",o.o],["Sparplan",o.s]].filter(x=>x[1]>0.004).map(([k,v])=>`${k} ${e2(v)}`).join(" · ")||"keine Kosten"}</small></div>`}).join("")}</div>
 <p class="note">Vereinfachte Rechnung nach dem Preisverzeichnis (${q("plv")}): Grundpreis entfällt in so vielen Quartalen, wie Orders anfallen (max. 4), bzw. ganz ab 100 € Sparplan im Monat. Verwahrung auf den aktuellen Depotwert, Mindestentgelt 1,25 € pro Quartal. Ohne fremde Entgelte, Ausland und Fondskäufe über die Fondsgesellschaft.</p></div>`;
 const AA=Math.max(0,+st.aa||0),AB=Math.max(0,+st.ab||0),aaE=AB*AA/(100+AA);
 h+=`<div class="t s5 kaa"><h3><span>Ausgabeaufschlag</span><span class="tip">Fondskauf zum Ausgabepreis</span></h3><div class="kins two">${inp("ab","Anlagebetrag","€",1000)}${inp("aa","Ausgabeaufschlag","%",0.25)}</div>
 <div class="kaar"><div><span>Kosten</span><b>${e2(aaE)}</b><small>${(AB?aaE/AB*100:0).toLocaleString("de-DE",{maximumFractionDigits:3})} % vom Anlagebetrag</small></div><div><span>Tatsächlich angelegt</span><b>${e2(AB-aaE)}</b><small>zum Anteilwert</small></div></div>
 <p class="note">Der Ausgabeaufschlag wird auf den Anteilwert gerechnet: 3,75 % Aufschlag sind 3,614 % vom Anlagebetrag. Beispiel aus der Kundeninformation: 10.000 € → 361,40 € Einstiegskosten, die als Zuwendung an die Sparkasse gehen (${q("wpi")}). Im DekaBank Depot gilt der volle Aufschlag, beim Online-Kauf im Klassik-Depot die halbe Mandantenprovisionierung.</p></div>`;
 h+=`<div class="t s7 kmore"><h3><span>Weitere Entgelte</span><span class="tip">Klassik-Depot · S-Neo-Depot</span></h3><div class="ktw"><table class="ktbl"><thead><tr><th>Leistung</th><th>Klassik</th><th>S-Neo</th></tr></thead><tbody>${KMORE.map(([a,b,c])=>`<tr><td>${esc(a)}</td><td data-l="Klassik">${esc(b)}</td><td data-l="S-Neo" class="${c==="0 €"?"z":""}">${esc(c)}</td></tr>`).join("")}</tbody></table></div>
 <p class="note">Teilausführungen am selben Tag: Orderentgelt nur einmal, fremde Entgelte je Teilausführung. Verkauf aus einer anderen Lagerstelle: zusätzliche Umlagegebühr. Quelle: ${q("plv")}, Kapitel 11.</p></div>`;
 h+=`<div class="t s5 ktips"><h3><span>Welches Depot passt?</span><span class="tip">Faustregeln</span></h3>${KTIPS.map(([w,d,c])=>`<div class="ktip" style="--kc:${c}"><small>${esc(w)}</small><b>${esc(d)}</b></div>`).join("")}<p class="note">Eigene Einordnung als Gesprächshilfe, keine offizielle Empfehlung. Maßgeblich sind Bedarf und Geeignetheit im Einzelfall.</p>
 <div class="kex"><h4>Kostenbeispiel aus der Kundeninformation</h4><p>Kauf Muster-Aktie, Kurswert 10.000 €, Kommission (Filiale): <b>100 €</b> Einstieg · <b>18 €</b> pro Jahr Depot · <b>100 €</b> Ausstieg. Bei 5 Jahren Haltedauer zusammen <b>290 €</b>, Renditeminderung 1,18 % im ersten Jahr, danach 0,18 % pro Jahr.</p></div></div>`;
 root.innerHTML=h;
 for(const i of root.querySelectorAll("[data-ks]"))i.onchange=()=>{st[i.dataset.ks]=Math.max(0,+String(i.value).replace(",",".")||0);const y=scrollY;kondView();scrollTo(0,y)};
 const ch=$("kch");if(ch)ch.onclick=e=>{const b=e.target.closest("button");if(b){st.ch=b.dataset.v;const y=scrollY;kondView();scrollTo(0,y)}};
 for(const d of root.querySelectorAll("details[data-kd]"))d.ontoggle=()=>{if(d.open){kondView.open=d.dataset.kd;for(const o of root.querySelectorAll("details[data-kd]"))if(o!==d)o.open=false}else if(kondView.open===d.dataset.kd)kondView.open=""}}

/* Routing */
const VIEWS=["start","news","produkte","prod","aktie","recherche","vergleich","konditionen"];
function route(){const h=decodeURIComponent(location.hash.slice(1));let v="start";
if(h.startsWith("p-")){const p=pObj(h.slice(2));if(p){v="prod";prodPage(p)}}
else if(h.startsWith("a-")){const a=ASL[h.slice(2)];if(a){v="aktie";aktiePage(a)}}
else if(h==="aktien"){v="recherche";rTab="a";rS="rk";rD=1}
else if(VIEWS.includes(h))v=h;
if(route.prev==="vergleich"&&v!=="vergleich"&&CMP.length){CMP=[];store.set("kbl-cmp",CMP)}if(route.prev&&route.prev!==v)window.scrollTo(0,0);route.prev=v;
for(const n of VIEWS)$("v-"+n).classList.toggle("on",n===v);document.body.dataset.v=v;
const nav=v==="prod"?(h.startsWith("p-")&&FBY[h.slice(2)]&&!FBY[h.slice(2)].m?"recherche":"produkte"):v==="aktie"?"recherche":v;for(const a of $("tabs").children)a.setAttribute("aria-current",a.getAttribute("href")==="#"+nav?"page":"false");
if(v==="start")requestAnimationFrame(()=>{heatmap();movers();lists()});if(v==="produkte")requestAnimationFrame(()=>{drawRing();listR();const s=$("pkst");if(s)s.textContent=PK_STAND?"Stand "+PK_STAND:""});if(v==="vergleich")vergleich();if(v==="news")newsView();if(v==="konditionen")kondView();if(v==="recherche")recherche();
if(v==="prod"||v==="aktie")scrollTo({top:0})}
addEventListener("hashchange",route);
const ro=new ResizeObserver(()=>{if($("v-produkte").classList.contains("on"))drawRing()});ro.observe(document.body);
fetch("idx.json").then(r=>r.json()).then(d=>{IDX=d;STAND=d.stand;for(const f of d.F)FBY[f.i]=f;for(const a of d.A){ABY[a.n]=a;ASL[a.id]=a}
if(PKB.fonds)for(const f of d.F)f.m=PKB.fonds.includes(f.i)?1:0;P=[...d.F.filter(f=>f.m).map(f=>fundObj(f.i)),...ZP.map(z=>({...z,id:z.i,kind:"zp"}))];P.sort((a,b)=>CL.findIndex(c=>c.id===a.cls)-CL.findIndex(c=>c.id===b.cls));
ticker();if($("heyebrow"))$("heyebrow").textContent="Datenstand "+STAND+" · deka.de · Yahoo Finance";if($("hstats"))$("hstats").innerHTML=`<div><b>${d.F.length}</b><span>Fonds & ETFs</span></div><div><b>${ZP.length}</b><span>Zeichnungsprodukte</span></div><div><b>${d.A.length}</b><span>Aktien</span></div><div><b>${IDX.A.filter(a=>a.g==="DAX 40"&&a.d1>0).length}/40</b><span>DAX-Werte im Plus</span></div>`;$("stand").textContent=`${d.F.length} Fonds/ETFs · ${d.A.length} Aktien · Daten: deka.de, Yahoo Finance · Stand ${STAND}`;route()}).catch(()=>{$("stand").textContent="Daten konnten nicht geladen werden"});
}

if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));

/* Handy: lange Bereiche einklappbar (Tipp auf die Überschrift) */
function mFold(){if(!matchMedia("(max-width:640px)").matches)return;mFold.open=mFold.open||new Set();
 const sel=["#v-prod .g>.t:not(.head):not(.kpi):not([data-chart])","#v-aktie .g>.t:not(.head):not(.kpi):not([data-chart])","#v-vergleich #cmpov>.t","#v-vergleich .g>.t:last-child"];
 for(const t of document.querySelectorAll(sel.join(","))){const h3=t.querySelector(":scope>h3")||t.querySelector("h3");if(!h3||t.dataset.fold)continue;t.dataset.fold="1";t.classList.add("fold");if(h3.parentElement!==t)t.classList.add("foldin");
  const key=(t.closest(".view")||{}).id+"|"+h3.textContent.trim().slice(0,40);if(mFold.open.has(key))t.classList.add("open");
  h3.addEventListener("click",e=>{if(e.target.closest("button,a,input,select,.seg2,.rng"))return;t.classList.toggle("open");if(t.classList.contains("open"))mFold.open.add(key);else mFold.open.delete(key)})}}
new MutationObserver(()=>{clearTimeout(mFold.t);mFold.t=setTimeout(mFold,60)}).observe(document.querySelector("main"),{childList:true,subtree:true});
window.addEventListener("resize",()=>{clearTimeout(mFold.t);mFold.t=setTimeout(mFold,200)});

/* News: Wirtschaftsnachrichten (news.json, alle 6 Stunden aktualisiert) */
var NWS=null;
async function newsView(){const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);const root=document.getElementById("nwg");if(!root)return;
 if(!NWS){try{NWS=await (await fetch("news.json",{cache:"no-store"})).json()}catch(e){NWS={items:[],top:[]}}}
 const I=(NWS.items||[]).filter(x=>/^https:\/\//.test(x.u||"")),CF=newsView.cat||"";
 const ago=ts=>{if(!ts)return "";const m=(Date.now()/1e3-ts)/60;return m<60?`vor ${Math.max(1,Math.round(m))} Min.`:m<1440?`vor ${Math.round(m/60)} Std.`:new Date(ts*1e3).toLocaleDateString("de-DE",{day:"2-digit",month:"2-digit"})};
 const CC={"Außenwirtschaft & Handel":"#0ea5e9","Geldpolitik & Zinsen":"#a78bfa","Börse & Finanzen":"#22c55e","Konjunktur & Arbeit":"#f59e0b","Energie & Rohstoffe":"#ef4444","Weltwirtschaft":"#06b6d4","Unternehmen":"#ec4899","Verbraucher":"#84cc16","Wirtschaft":"#94a3b8"};
 const col=c=>CC[c]||"#94a3b8";
 const row=x=>`<a class="nwi" href="${esc(x.u)}" target="_blank" rel="noopener noreferrer" style="--nc:${col(x.c)}"><span class="nwm"><em>${esc(x.c)}</em>${esc(x.s)} · ${ago(x.ts)}${x.n>1?` · <b>${x.n} Quellen</b>`:""}</span><strong>${esc(x.t)}</strong>${x.d?`<small>${esc(x.d)}</small>`:""}</a>`;
 if(!I.length){root.innerHTML=`<div class="t s12 nwh"><h3><span>News</span></h3><div class="pempty"><b>Noch keine Nachrichten</b><span>Die Schlagzeilen werden bei der nächsten automatischen Aktualisierung (alle 6 Stunden) geladen.</span></div></div>`;return}
 const top=(NWS.top||[]).map(i=>(NWS.items||[])[i]).filter(x=>x&&/^https:\/\//.test(x.u||""));
 const cats=[...new Set(I.map(x=>x.c))].sort((x,y)=>I.filter(z=>z.c===y).length-I.filter(z=>z.c===x).length);
 const L=I.filter(x=>!CF||x.c===CF).slice(0,newsView.lim||30);
 const st=NWS.stand?new Date(NWS.stand).toLocaleString("de-DE",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"}):"";
 root.innerHTML=`<div class="t s12 nwh"><div><h2>Wirtschaft aktuell</h2><span>Die wichtigsten Schlagzeilen aus ${NWS.quellen||""} Redaktionen · Stand ${esc(st)} · alle 6 Stunden neu</span></div></div>
 ${top.length?`<div class="t s12 nwtop"><h3><span>Top-Themen</span><span class="tip">worüber gerade die meisten berichten</span></h3><div class="nwtl">${top.map((x,k)=>`<a class="nwt${k===0?" big":""}" href="${esc(x.u)}" target="_blank" rel="noopener noreferrer" style="--nc:${col(x.c)}"><span class="nwm"><em>${esc(x.c)}</em>${esc(x.s)} · ${ago(x.ts)}</span><strong>${esc(x.t)}</strong>${k===0&&x.d?`<small>${esc(x.d)}</small>`:""}${x.n>1?`<span class="nwq">${x.n} Quellen</span>`:""}</a>`).join("")}</div></div>`:""}
 <div class="t s12 nwall"><h3><span>Alle Meldungen</span><span class="tip">${I.filter(x=>!CF||x.c===CF).length} Schlagzeilen</span></h3>
 <div class="flt nwf"><button class="chip" data-nc="" aria-pressed="${!CF}">Alle</button>${cats.map(c=>`<button class="chip" data-nc="${esc(c)}" aria-pressed="${CF===c}" style="--nc:${col(c)}"><i style="background:${col(c)}"></i>${esc(c)}</button>`).join("")}</div>
 <div class="nwl">${L.map(row).join("")}</div>${I.filter(x=>!CF||x.c===CF).length>L.length?`<button class="btn nwmore" id="nwmore">Weitere anzeigen</button>`:""}
 <p class="note">Schlagzeilen und Links der genannten Medien; Artikel öffnen sich auf deren Webseiten. Keine Anlageberatung.</p></div>`;
 for(const b of root.querySelectorAll("[data-nc]"))b.onclick=()=>{newsView.cat=b.dataset.nc;newsView.lim=30;newsView()};
 const mb=document.getElementById("nwmore");if(mb)mb.onclick=()=>{newsView.lim=(newsView.lim||30)+30;newsView()}}
