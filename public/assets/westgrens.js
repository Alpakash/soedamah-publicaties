// Lees rechtstreeks uit de geredigeerde publicatie. Zonder herkenbare structuur
// blijft het oorspronkelijke artikel zichtbaar, ook als JavaScript uitstaat.
(() => {
  const article = document.querySelector('.article-detail');
  const body = article?.querySelector('.article-body');
  if (!body || !window.HTMLDialogElement?.prototype.showModal) return;
  const blocks = [...body.children].filter(el => el.textContent.trim());
  const originalParts=new Map(blocks.map(node=>[node,node.cloneNode(true)]));
  const heads = blocks.filter(el => el.matches('h2,h3'));
  const starts = blocks.filter(el => el.firstElementChild?.matches('b,strong') && el.querySelector('br'));
  const labels = starts.map(el => el.firstElementChild.textContent.trim());
  if (heads.length !== 8 || heads[7].textContent.trim() !== 'Voetnoten' ||
      labels.length !== 37 || labels[0] !== '1499' || labels.slice(14).join('') !== 'ABCDEFGHIJKLMNOPQRSTUVW') return;

  const between = (from, to) => blocks.slice(blocks.indexOf(from), to ? blocks.indexOf(to) : undefined);
  const notes = between(heads[7]).slice(1);
  if (notes.length !== 28 || !notes.every((el,i) => el.textContent.startsWith((i+19)+'.'))) return;
  const captions = [
    'Hojeda en De La Cosa bereiken Guyana','Pinzón claimt Guyana voor Spanje','Europese machten strijden om Guyana',
    'Het verhaal van El Dorado','Raleigh zoekt naar goud','Hollandse handelaren vestigen zich in Suriname',
    'Een Engelse vestiging aan de Surinamerivier','De Vrede van Breda','De jaren van Brits bestuur',
    'De Vrede van Amiens','Waar eindigt Berbice?','De Corantijn wordt grensrivier',
    'Guyana wordt onafhankelijk','Suriname wordt onafhankelijk',
    'De grens bij de Berbice','Een vergeten kaart van Sanders','Wat spraken de gouverneurs af?',
    'Schomburgk tekent de rivier','Brown meet de New River','Een uitspraak over de grens met Venezuela',
    'Een stuk grond aan de rivieroever','Een voorstel voor de westelijke oever','Een steen bij de bron van de Koetari',
    'Onderhandelingen over land en zee','Een gesprek in Londen','De New River krijgt een Nederlandse naam',
    'Twee landen eisen hetzelfde gebied op','Guyana publiceert een witboek','Een confrontatie bij het vliegveld',
    'De afspraken van Chaguaramas','Een onafhankelijke staat herhaalt zijn claim','Arron en Burnham overleggen',
    'Samenwerking op zee','Grenscommissies zoeken een oplossing','Het boorplatform van CGX',
    'Guyana vraagt om arbitrage','De uitspraak over de zeegrens'
  ];
  const years = ['1686','1720','1799','1835–1844','1870–1872','1899','1927','1930','1935–1938','1950–1962',
    '1964','1965','1966–1967','1968','1969','1971','1975','1979','1989','1994','2000','2004','2007'];
  const events = starts.map((el,i) => ({
    date: i === 2 ? '16e en 17e eeuw' : years[i-14] || labels[i],
    title: captions[i],
    parts: between(el, i===13 ? heads[2] : starts[i+1] || heads[3])
  }));
  const cases = [
    ['Welke tak is de bron?',
      'Suriname wijst op de lengte, breedte en diepte van de New River, ook Boven-Corantijn genoemd.',
      'Guyana verwijst naar kaarten en Nederlandse verklaringen die de Koeroeni-Koetari als grens aanwijzen.',18,17],
    ['Wat betekende de afspraak van 1799?',
      'Volgens Suriname legden de gouverneurs de grens vast langs de linkeroever. De rivier zou dus bij Suriname horen.',
      'Volgens Guyana ging het om de overdracht van grondgebied. De moederlanden zouden de grens later regelen.',16,16],
    ['Hoe zwaar weegt de kaart van Schomburgk?',
      'Suriname beschouwt de verkenning als een Britse onderneming die de Britse visie op de grens weergaf.',
      'Guyana voert aan dat ook Nederland de kaart gebruikte en was uitgenodigd om mee te werken aan de verkenning.',17,17],
    ['Wat betekent de aanwezigheid van militairen?',
      'Volgens Suriname is de Guyanese aanwezigheid in strijd met de afspraken van Chaguaramas.',
      'Guyana beschouwt die aanwezigheid als de uitoefening van zijn soevereiniteit binnen de eigen grenzen.',29,29]
  ];
  // Oorspronkelijke afbeeldingen van het hoofdstuk, ook in de bronvensters.
  const plates=['Duivelskreek op de historische kaart','Route van Schomburgk naar de Boven-Corantijn','Grenssteen bij het drielandenpunt'];
  const assetBase=document.currentScript?.src;
  const archiveMaps=[
    ['ottens-1767.jpg','R. en J. Ottens, 1767 · volledige kaart','https://commons.wikimedia.org/wiki/File:Landkaart_van_de_Volkplantingen_Suriname_en_Berbice_(1767).jpg'],
    ['schomburgk-1843.jpg','Expeditie van 1843 · Royal Geographical Society, 1845','https://archive.org/details/jstor-1797903/page/n2/mode/1up']
  ];
  function plate(i) {
    const img=el('img','');
    img.src=assetBase ? new URL('westgrens-2-'+i+'.png',assetBase).href : 'westgrens-2-'+i+'.png';
    img.width=[420,415,230][i-1];
    img.height=[388,440,246][i-1];
    img.alt=plates[i-1];
    return img;
  }
  const root = document.createElement('section');
  root.className = 'wg';
  root.setAttribute('aria-label','Interactieve leeswijzer');
  root.innerHTML = `
    <div class="wg-nav" role="group" aria-label="Kies een leeswijze">
      <button>Tijdlijn</button><button>Standpunten</button><button class="wg-start">Leesvragen</button>
    </div>
    <div class="wg-panel"></div>
    <dialog aria-labelledby="wg-title">
      <div class="wg-top"><span class="wg-label"></span><button aria-label="Sluiten">×</button></div>
      <div class="wg-scroll" tabindex="0"><h2 id="wg-title" tabindex="-1"></h2><div class="wg-copy"></div></div>
      <div class="wg-actions"></div>
    </dialog>`;
  const q = s => root.querySelector(s);
  const panel = q('.wg-panel'), modal = q('dialog'), copy = q('.wg-copy'), actions = q('.wg-actions');
  const nav = [...root.querySelectorAll('.wg-nav button:not(.wg-start)')];
  const book = document.createElement('aside');
  book.className = 'wg-book';
  book.innerHTML = '<div><div class="wg-label">Het proefschrift van Lachman Soedamah</div><h2>Suriname compleet?</h2><p>Hoe weeg je een meting uit 1871 tegen een grenssteen uit 1936? In zijn proefschrift onderzoekt Lachman Soedamah welke rol het volkenrecht kan spelen bij het oplossen van Surinames grensgeschillen.</p><a href="/boek/suriname-compleet">Bekijk de boekbeschrijving en prijs →</a></div>';
  const cover = article.querySelector('.article-hero');
  if (cover) {
    const jacket=cover.cloneNode();
    jacket.removeAttribute('id');
    book.prepend(jacket);
  }
  function el(tag, text, cls) {
    const node = document.createElement(tag);
    node.textContent = text;
    if (cls) node.className = cls;
    return node;
  }
  function button(text, fn) {
    const b = el('button',text);
    b.type = 'button';
    b.onclick = fn;
    return b;
  }
  function open(label, title) {
    q('.wg-top span').textContent = label;
    q('#wg-title').textContent = title;
    copy.replaceChildren();
    actions.replaceChildren();
    if (!modal.open) modal.showModal();
    q('.wg-scroll').scrollTop = 0;
    q('#wg-title').focus({preventScroll:true});
  }
  q('.wg-top button').onclick = () => modal.close();
  modal.onclick = e => {
    const r = modal.getBoundingClientRect();
    if (e.target===modal && (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom)) modal.close();
  };
  function source(parts, target=copy) {
    const numbers = new Set();
    for (const part of parts) {
      const excerpt = originalParts.get(part).cloneNode(true);
      excerpt.removeAttribute('id');
      target.append(excerpt);
      for (const n of part.textContent.match(/[⁰¹²³⁴⁵⁶⁷⁸⁹]{2}/g) || []) {
        numbers.add(Number([...n].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).join('')));
      }
    }
    const refs = [...numbers].map(n=>notes[n-19]).filter(Boolean);
    if (refs.length) {
      const d = el('details','');
      d.append(el('summary', 'Voetnoten ('+refs.length+')'), ...refs.map(n=>el('p',n.textContent)));
      target.append(d);
    }
  }
  function readAt(node) {
    if (modal.open) modal.close();
    node.tabIndex = -1;
    node.focus({preventScroll:true});
    node.scrollIntoView({block:'start'});
  }
  const context = {
    B: 'Sanders tekent de Boven-Corantijn als de brede voortzetting van de rivier. Zijn kaart duikt pas in de twintigste eeuw weer op. Welke kaarten kregen de grenscommissies intussen wél te zien?',
    C: 'De gouverneurs noemen de westoever en de Duivelskreek. Maar hoe volg je die oever stroomopwaarts als de rivier zich splitst?',
    E: 'Brown meet een opvallend verschil tussen de twee mondingen. Volstaat de breedte van een rivier om te bepalen waar een landsgrens loopt?',
    I: 'In 1936 zetten drie grenscommissies een steen bij de bron van de Koetari. Hoeveel gewicht heeft die keuze als het verdrag daarna uitblijft?',
    P: 'Beide landen spreken af hun legers terug te trekken. Soedamah laat zien waarom de precieze betekenis van één woord, “demilitariseren”, ertoe doet.',
    W: 'De uitspraak van 2007 trekt een lijn op zee. De vraag welke riviertak in het binnenland de grens bepaalt, blijft een afzonderlijk geschil.'
  };
  // De afwegingen zijn redactionele leesvragen. De bewijsstukken zelf komen
  // uit de ongewijzigde passages, met hun eigen voetnoten.
  const questions = [
    {
      title:'Hoeveel zegt een kaart uit 1720?',
      prompt:'Sanders tekent de Boven-Corantijn breder dan de andere tak. De kaart verdwijnt daarna lange tijd in een archief. Wat kun je er volgens jou uit afleiden?',
      choices:['Hoe Sanders de rivier zag','Waar beide landen de grens legden'],
      replies:['De lijn op de kaart vertelt inderdaad iets over de waarneming van Sanders.','Om instemming van beide landen aan te tonen heb je meer nodig dan de kaart van één reiziger.'],
      lesson:'Sanders zag de Boven-Corantijn als de voortzetting van de rivier. Wat gebeurt er als je de twee takken ook echt meet?',
      letter:'B'
    },
    {
      title:'Is de breedste tak doorslaggevend?',
      prompt:'Bijna anderhalve eeuw later meet Brown de twee mondingen. Aan welk bewijs zou jij het meeste gewicht geven?',
      choices:['De afmetingen van de rivier','Het gebruik van eerdere kaarten'],
      replies:['De metingen ondersteunen de Surinaamse redenering. De New River was bij de monding bijna twee keer zo breed.','Guyana wijst onder meer op het Nederlandse gebruik van de kaart van Schomburgk. Latere metingen roepen vragen op over de gekozen tak.'],
      lesson:'Soedamah onderzoekt ook hoe staten zich in de loop der tijd gedroegen. De omvang van de rivier is één deel van dat onderzoek.',
      letter:'E'
    },
    {
      title:'Wat besliste het tribunaal in 2007?',
      prompt:'De partijen laten een tribunaal naar hun geschil kijken. Hoe ver reikt de uitspraak die Soedamah hier bespreekt?',
      choices:['Tot de grens op zee','Ook tot de bron van de rivier'],
      replies:['De uitspraak verdeelde het zeegebied tot 200 zeemijlen uit de kust.','De uitspraak ging over de grens op zee. Ze wees geen van de twee riviertakken aan als bron.'],
      lesson:'Voor de grens in het binnenland kijkt Soedamah naar een ander geschil, tussen Argentinië en Chili. Welke aanwijzingen zou een rechter daaruit kunnen halen?',
      letter:'W'
    }
  ];
  function widths() {
    const chart=el('figure','','wg-widths');
    chart.innerHTML='<figcaption>Breedte bij de monding volgens Brown</figcaption><div>New River · 272 yard</div><div>Coeroeni · 138 yard</div>';
    return chart;
  }
  function solution() {
    open('Paragraaf 1.3.3','Mogelijke oplossing?');
    source(between(heads[6],heads[7]).slice(1));
    const link=book.querySelector('a').cloneNode(true);
    link.textContent='Naar het proefschrift →';
    actions.append(button('Vergelijk beide landen',()=>jump(1)),link);
  }
  function weigh(i) {
    const item=questions[i];
    open('Leesvraag   /   '+(i+1)+' van '+questions.length,item.title);
    const step=el('progress','','wg-step');
    step.max=questions.length;
    step.value=i+1;
    step.setAttribute('aria-label','Vraag');
    copy.append(step,el('p',item.prompt));
    if(item.letter==='E') copy.append(widths());
    const choices=el('div','','wg-options');
    item.choices.forEach((text,index)=>{
      const option=button(text,()=>{
        choices.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===option)));
        const explanation=el('section','','wg-explanation');
        explanation.tabIndex=-1;
        explanation.append(el('div','Bij je keuze','wg-label'),el('p',item.replies[index]),el('p',item.lesson));
        const original=el('details','');
        original.append(el('summary','Lees de bronpassage · '+item.letter));
        explanation.append(original);
        choices.nextElementSibling?.remove();
        copy.append(explanation);
        source(events[labels.indexOf(item.letter)].parts, original);
        const next=i+1<questions.length;
        actions.replaceChildren(button('Terug naar de vraag',()=>weigh(i)),
          button(next?'Volgende vraag →':'Lees de analyse →',next?()=>weigh(i+1):solution));
        explanation.focus({preventScroll:true});
        explanation.scrollIntoView({block:'nearest'});
      });
      choices.append(option);
    });
    copy.append(choices);
    if(i>0) actions.append(button('← Vorige vraag',()=>weigh(i-1)));
  }
  q('.wg-start').onclick=()=>weigh(0);
  const visited=new Set();
  function showEvent(id, list) {
    const item = events[id], index = list.indexOf(id);
    visited.add(id);
    const row=panel.querySelector('[data-event="'+id+'"]');
    if(row) markRead(row);
    open(item.date + (id>=14 ? '  ·  '+labels[id] : '')+'   /   '+(index+1)+' van '+list.length,item.title);
    if (context[labels[id]]) {
      copy.append(el('p',context[labels[id]],'wg-lead'));
      if (labels[id]==='E') copy.append(widths());
      copy.append(el('div','Uit het proefschrift','wg-label'));
    }
    const geo=button('Op de kaart · '+placeFor(id)[0]+' →',()=>locate(id));
    geo.className='wa-locate';
    copy.append(geo);
    source(item.parts);
    if (index>0) actions.append(button('← Vorige',()=>showEvent(list[index-1],list)));
    actions.append(button('In de tekst',()=>readAt(item.parts[0])));
    if (index+1<list.length) actions.append(button('Volgende →',()=>showEvent(list[index+1],list)));
    else actions.append(button('Standpunten',()=>jump(1)));
  }
  function country(side, issue) {
    const index = side ? 5 : 4;
    open('Standpunt van '+(side?'Guyana':'Suriname'),cases[issue][0]);
    copy.append(el('p',cases[issue][side+1],'wg-lead'),el('div','Uit het proefschrift','wg-label'));
    source(between(heads[index], heads[index+1]).slice(1));
    actions.append(button('Bekijk '+(side?'Suriname':'Guyana'),()=>country(1-side,issue)),button('Vergelijk beide →',()=>{topic=issue;jump(1);}));
  }
  // Voorkom dat een globaal beschreven gebeurtenis als een exact meetpunt
  // wordt gelezen. Op de regiokaart staan onderwerpen, op de tweede kaart plaatsen.
  const blurbs = [
    'Hojeda en De La Cosa bereiken Guyana. Soedamah plaatst hun reis in de Europese expansie.',
    'Pinzón neemt Guyana in naam van Spanje in bezit. Latere aanspraken volgen andere lijnen.',
    'Europese mogendheden vestigen zich op verschillende plaatsen langs de kust van de Guiana’s.',
    'De Spaanse kroon laat Guyana in bezit nemen. De zoektocht naar El Dorado voert de reizigers verder het binnenland in.',
    'Raleigh vindt geen goud. Zijn reisverslag vermengt eigen waarnemingen met verhalen over El Dorado.',
    'Hollandse handelaren vestigen zich in Suriname.',
    'Willoughby stuurt vanuit Barbados driehonderd mensen om aan de Surinamerivier een kolonie te stichten.',
    'Na de verovering van het fort bij Paramaribo krijgt de Republiek Suriname bij de Vrede van Breda.',
    'Soedamah beschrijft de opeenvolgende perioden van Brits bestuur in het gebied.',
    'De Vrede van Amiens brengt vier koloniën terug bij de Bataafse Republiek. Drie komen opnieuw in Britse handen.',
    'Suriname blijft onder Nederlands bestuur. Waar houdt de naburige kolonie Berbice op?',
    'Berbice, Demerary en Essequibo gaan op in Brits-Guyana. De Corantijn wordt grensrivier.',
    'Brits-Guyana wordt onafhankelijk. De nieuwe staat erft een onopgelost grensgeschil.',
    'Ook Suriname wordt onafhankelijk. De twee buurlanden moeten nu zelf een oplossing zoeken.',
    'Volgens het latere verslag van Van Sypesteyn lag de afpaling tussen de Berbice en de Corantijn.',
    'Sanders tekent de Boven-Corantijn als de brede voortzetting van de rivier. Zijn kaart raakt zoek.',
    'Twee gouverneurs leggen afspraken over de westoever vast. Wat betekenden die voor de hele rivier?',
    'Schomburgk tekent een zijtak die hij niet nader onderzoekt. Op latere kaarten geldt de Coeroeni als grens.',
    'Brown beschouwt de New River als de hoofdbron van de Corantijn. De Britten blijven uitgaan van de kaart van Schomburgk.',
    'Een uitspraak over de grens met Venezuela verwijst ook naar de oorsprong van de Koetari.',
    'Suriname beroept zich op een uitgifte van twee hectare in erfpacht aan de rechteroever. Het perceel is hier niet exact gelokaliseerd.',
    'Een voorstel over de westoever raakt ook de richting van de zeegrens. Het ontwerp blijft ongetekend.',
    'In 1936 plaatsen drie grenscommissies samen een drielandensteen. Het ontwerpverdrag blijft ongetekend.',
    'In de onderhandelingen komen het zuidelijke gebied, de rivier en de verdeling op zee samen.',
    'In Londen praten de delegaties over de grens tussen Suriname en Brits-Guyana. Een regeling blijft uit.',
    'De Surinaamse regering geeft de New River de officiële naam Boven-Corantijn.',
    'Guyana maakt bij de onafhankelijkheid aanspraak op de driehoek. Een jaar later wordt een kamp in het gebied bezet.',
    'De Guyanese regering zet haar visie op het grensgeschil uiteen in een witboek.',
    'Rond de aanleg van een vliegveld in het betwiste gebied komt het tot een confrontatie.',
    'In Chaguaramas spreken de landen over terugtrekking van hun legers. De uitleg van de afspraak blijft omstreden.',
    'Suriname herhaalt zijn aanspraak. Soedamah beschrijft incidenten in het binnenland en op zee.',
    'Arron en Burnham bespreken onder meer een veerverbinding over de rivier. Ze ontmoeten elkaar op drie plaatsen.',
    'De presidenten maken afspraken over gezamenlijke exploitatie zolang de zeegrens nog niet vaststaat.',
    'Bij een staatsbezoek komt overleg over de grens op gang. Later raken olieconcessies in het geding.',
    'Een boorplatform wordt uit het betwiste zeegebied verwijderd. De landen verschillen van mening over de bevoegdheid daartoe.',
    'Guyana vraagt arbitrage aan. In de onderhandelingen worden de zeegrens en de militaire aanwezigheid in het zuiden met elkaar verbonden.',
    'Het tribunaal bepaalt de grens op zee. De bronvraag in het binnenland valt buiten die beslissing.'
  ];
  // X en Y zijn posities op de kaart (600 × 600), gevolgd door de plaats
  // van het bijschrift. Cijfers verwijzen naar de 14 passages, letters naar A–W.
  const places = [
    [
      ['Guiana’s',143,116,102,50,[0,1,2,3,4,12]],
      ['Zeegebied',310,80,415,48,[32,33,34,35,36]],
      ['Berbice',218,179,93,158,[10,14]],
      ['Riviermonding',269,166,392,151,[11,16,21,23]],
      ['Suriname',436,192,495,247,[5,6,7,8,9,13]],
      ['Corantijn',211,283,95,258,[15,20,24,31]],
      ['Samenvloeiing',234,385,444,361,[17,18,25]],
      ['Tigri-gebied',245,451,105,427,[26,27,28,29,30]],
      ['Bron Koetari',327,504,466,509,[19,22]]
    ],[
      ['Londen',212,120,112,112,[24,9]],
      ['Den Haag',381,85,314,56,[36]],
      ['Breda',398,116,510,118,[7]],
      ['Amiens',304,216,138,219,[9]],
      ['Parijs',306,279,427,236,[9]],
      ['Barbados',277,335,401,352,[31,6]],
      ['Chaguaramas',210,413,116,409,[29]],
      ['Georgetown',319,531,209,538,[31]],
      ['Paramaribo',413,564,477,478,[31,7]]
    ]
  ];
  const trails = [
    ['Kaarten en metingen',[15,17,18,19,22,25]],
    ['Bestuur en gezag',[14,16,20,21,26,27,28,29,30]],
    ['Van rivier naar zee',[16,21,23,31,32,33,34,35,36]]
  ];
  const shortId = id => id<14 ? String(id+1).padStart(2,'0') : labels[id];
  const placeFor = (id,view=0) => places[view].find(place=>place[5].includes(id));
  // Een marker heeft één instappassage. De andere gebeurtenissen zijn ook
  // bereikbaar via de zoekfunctie en de tijdlijn.
  const primary=[[0,36,14,16,13,15,18,28,22],[24,36,7,9,9,31,29,31,31]];
  let view=0;
  const atlas=el('section','','wa-atlas');
  atlas.id='wg-kaart';
  atlas.tabIndex=-1;
  atlas.setAttribute('aria-label','Interactieve kaart van het grensgeschil');
  const controls=el('div','','wa-views');
  const map=el('div','','wa-map');
  const preview=el('div','','wa-preview');
  const morePlaces=el('details','','wa-more');
  const riverSites=new Set([3,6,7,8]);
  const details=el('details','','wa-key');
  const canvas=el('div','','wa-canvas');
  const hint=el('span','','wa-hint');
  const summary=el('div','','wa-summary');
  const message=el('span','','wa-announcement');
  message.setAttribute('role','status');
  message.setAttribute('aria-atomic','true');
  const heading=el('h2','');
  const jumpText=el('a','');
  const locationLine=el('span','');
  const blurb=el('p','');
  heading.append(jumpText);
  summary.append(locationLine,heading,blurb);
  preview.append(summary,message);
  let chosen=18,chosenSite=placeFor(18);
  jumpText.onclick=e=>{
    if(e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    goToText(chosen,chosenSite);
  };
  const station=el('div','','wa-station');
  station.tabIndex=-1;
  const lines=document.createElementNS('http://www.w3.org/2000/svg','svg');
  lines.setAttribute('viewBox','0 0 600 600');
  lines.setAttribute('aria-hidden','true');
  map.append(lines);
  canvas.append(map);
  const register=button('Zoeken',showList);
  register.setAttribute('aria-label','Zoeken in gebeurtenissen');
  const switcher=el('div','','wa-switch');
  ['Regio','Overlegplaatsen'].forEach((name,i)=>switcher.append(button(name,()=>{
    if(view!==i) draw(i,i?24:18);
  })));
  controls.append(switcher,register);
  atlas.append(el('p','Kies een plaats. De titel onder de kaart brengt je naar de passage.','wa-instruction'),canvas);
  function card(id,site) {
    const item=events[id];
    locationLine.textContent=site[0]+' · '+item.date;
    jumpText.textContent=item.title;
    jumpText.href='#'+starts[id].id;
    jumpText.setAttribute('aria-label',item.title+' — naar passage '+shortId(id)+' in het hoofdstuk');
    blurb.textContent=blurbs[id];
  }
  function restoreCard(){
    const active=places[view].indexOf(chosenSite);
    map.querySelectorAll('.wa-tag').forEach((tag,i)=>{
      if(i===active) tag.setAttribute('aria-current','location');
      else tag.removeAttribute('aria-current');
      lines.children[i].classList.toggle('is-current',i===active);
    });
    card(chosen,chosenSite);
  }
  function selectPlace(id,site,announce=true){
    chosen=id;
    chosenSite=site;
    restoreCard();
    if(announce) {
      message.textContent=site[0]+'. '+events[id].title+'. '+blurbs[id];
      const active=map.querySelector('.wa-tag[aria-current]');
      if(active && getComputedStyle(active).position==='static' && heading.getBoundingClientRect().bottom>innerHeight) {
        heading.scrollIntoView({block:'nearest',behavior:'instant'});
      }
    }
  }
  // De eerste weergave bevat alleen de vier plaatsen langs de rivier.
  function showPlaces() {
    const compact = !morePlaces.open && !view;
    map.classList.toggle('wa-river',compact);
    let next=0;
    map.querySelectorAll('.wa-tag').forEach((tag,i)=>{
      if (compact && !riverSites.has(i)) return;
      const number=String(++next);
      tag.dataset.number=number;
      lines.children[i].querySelector('text').textContent=number;
    });
  }
  morePlaces.addEventListener('toggle',()=>{
    if(!morePlaces.open && (view || !riverSites.has(places[0].indexOf(chosenSite)))) draw(0,18);
    showPlaces();
  });
  function draw(layer,id,place=placeFor(id,layer)) {
    if(layer || !riverSites.has(places[0].indexOf(place))) morePlaces.open=true;
    view=layer;
    map.classList.toggle('wa-world',!!view);
    map.replaceChildren(lines);
    lines.replaceChildren();
    [...switcher.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===view)));
    hint.textContent=view?'Europa en de Caraïben op twee schalen':'Beide landen maken aanspraak op het gearceerde gebied.';
    places[view].forEach((site,i)=>{
      const [name,x,y,lx,ly]=site;
      const active=site===place;
      const dest=active?id:primary[view][i];
      const line=document.createElementNS(lines.namespaceURI,'g');
      line.innerHTML='<path d="M'+x+' '+y+' L'+lx+' '+ly+'"/><circle cx="'+x+'" cy="'+y+'" r="7"/>';
      // Bij grote tekst worden de knoppen een genummerde lijst onder de kaart.
      const key = document.createElementNS(lines.namespaceURI,'text');
      key.setAttribute('x',lx);
      key.setAttribute('y',ly);
      line.append(key);
      line.classList.toggle('is-current',active);
      lines.append(line);
      const tag=button(name,()=>selectPlace(dest,site));
      tag.className='wa-tag';
      tag.style.left=lx/6+'%';
      tag.style.top=ly/6+'%';
      tag.setAttribute('aria-label',name+' · '+shortId(dest)+' · '+events[dest].title);
      if(active) tag.setAttribute('aria-current','location');
      const dot=el('span','');
      dot.onclick=()=>selectPlace(dest,site);
      dot.className='wa-target';
      dot.setAttribute('aria-hidden','true');
      dot.style.left=x/6+'%';
      dot.style.top=y/6+'%';
      // Aanwijzen geeft de titel. Alleen een klik wijzigt de gekozen passage.
      tag.title=dot.title=events[dest].date+' · '+events[dest].title;
      if(!riverSites.has(i)) {
        for(const node of [tag,dot,line]) node.classList.add('wa-extra');
      }
      map.append(dot,tag);
    });
    if(!view){
      // Ook het gearceerde vlak zelf kiest de passage over het Tigri-gebied.
      const area=el('span','','wa-tigri');
      area.setAttribute('aria-hidden','true');
      area.onclick=()=>selectPlace(place===places[0][7]?id:primary[0][7],places[0][7]);
      map.prepend(area);
    }
    showPlaces();
    selectPlace(id,place,false);
  }
  function toMap() {
    if(modal.open) modal.close();
    const pin=map.querySelector('.wa-tag[aria-current]');
    canvas.scrollIntoView({block:'center',behavior:'instant'});
    if (pin && getComputedStyle(pin).position === 'static') pin.scrollIntoView({block:'center',behavior:'instant'});
    pin?.focus({preventScroll:true});
  }
  function locate(id,layer=0) {
    draw(layer,id);
    toMap();
  }
  function eventLink(id,site) {
    const link=button('',()=>{
      modal.close();
      draw(view,id,site);
      jumpText.focus({preventScroll:true});
      summary.scrollIntoView({block:'nearest',behavior:'instant'});
    });
    link.append(el('span',shortId(id)+' · '+events[id].date),el('strong',events[id].title));
    return link;
  }
  function matchesYear(date,query) {
    const range=date.match(/^(\d{4})[–-](\d{4})$/);
    return range && Number(query)>=Number(range[1]) && Number(query)<=Number(range[2]);
  }
  function showList() {
    open(view?'Overleg en verdragen':'Regio','Zoek op de kaart');
    const input=el('input','','wg-search');
    input.type='search';
    input.placeholder='Plaats, jaar, letter of naam';
    input.setAttribute('aria-label',input.placeholder);
    const results=el('div','','wa-results');
    const found=el('span','','wg-status');
    found.setAttribute('role','status');
    copy.append(input,found,results);
    input.oninput=()=>{
      const term=input.value.trim().toLowerCase();
      results.replaceChildren();
      for(const site of places[view]){
        const rows=site[5].filter(id=>/^[a-w]$/.test(term)?shortId(id).toLowerCase()===term:
          matchesYear(events[id].date,term) || [site[0],events[id].date,shortId(id),events[id].title,blurbs[id],...events[id].parts.map(p=>p.textContent)].join(' ').toLowerCase().includes(term));
        if(rows.length) results.append(el('h3',site[0]),...rows.map(id=>eventLink(id,site)));
      }
      const n=results.querySelectorAll('button').length;
      found.textContent=n===1?'1 resultaat':n+' resultaten';
    };
    input.oninput();
    input.focus({preventScroll:true});
  }
  function goToText(id,site,write=true){
    if(modal.open) modal.close();
    const layer=places[1].includes(site)?1:0;
    draw(layer,id,site);
    const target=starts[id];
    const back=button('← Terug naar de kaart',()=>{
      history.replaceState({atlas:true},'','#wg-kaart');
      toMap();
    });
    station.replaceChildren(back);
    if(id<14) station.append(el('h3',events[id].title));
    target.before(station);
    if(write){
      const state={westgrens:id,layer,site:places[layer].indexOf(site)};
      if(!Number.isInteger(history.state?.westgrens)) history.replaceState({atlas:true},'','#wg-kaart');
      history.pushState(state,'','#'+target.id);
    }
    station.focus({preventScroll:true});
    station.scrollIntoView({block:'start',behavior:'instant'});
  }
  window.addEventListener('popstate',e=>{
    const state=e.state;
    if(state?.atlas) requestAnimationFrame(()=>toMap());
    else if(Number.isInteger(state?.westgrens)) requestAnimationFrame(()=>goToText(state.westgrens,places[state.layer][state.site],false));
  });

  details.innerHTML='<summary>Bronnen</summary><p>01–14 verwijzen in volgorde naar de historische achtergrond, A–W naar de passages over het geschil. De regiokaart groepeert gebeurtenissen naar het gebied waarover ze gaan. De stippen zijn oriëntatiepunten, geen exacte locaties van incidenten. De arcering geeft het betwiste gebied bij benadering weer en doet geen uitspraak over soevereiniteit.</p><p>De tweede kaart toont een selectie van plaatsen uit het hoofdstuk op twee verschillende schalen. Bij gebeurtenissen die meerdere plaatsen betreffen kan dezelfde passage vaker voorkomen. De kaartnamen dienen voor de oriëntatie van nu.</p><p>Geografie vereenvoudigd naar <a href="https://www.naturalearthdata.com/">Natural Earth</a> (1:10 miljoen). Gebeurtenissen en toelichtingen naar L. Soedamah, <em>Suriname compleet?</em>, hoofdstuk 2, p. 21–34.</p>';
  const groups = [
    ['Zes kernmomenten',[15,16,18,22,29,36]],
    ['Achtergrond',events.slice(0,14).map((_,i)=>i)],
    ['Geschil A–W',years.map((_,i)=>i+14)],
    ...trails
  ];
  let group=0, topic=0;
  function choices(titles,selected,change) {
    const bar = el('div','','wg-filters');
    titles.forEach((title,i)=>{
      const b=button(title,()=>change(i));
      b.setAttribute('aria-pressed',String(selected===i));
      bar.append(b);
    });
    panel.append(bar);
  }
  function markRead(row) {
    row.classList.add('wg-seen');
    row.querySelector('.wg-arrow').textContent='✓';
    row.setAttribute('aria-description','Al bekeken');
  }
  function timeline() {
    panel.append(el('h2','Hoe werd een rivier een grens?'));
    const trail=el('select','','wa-trail');
    trail.setAttribute('aria-label','Welke gebeurtenissen staan op de tijdlijn?');
    groups.forEach(([name],i)=>trail.append(new Option(name,String(i))));
    trail.value=String(group);
    trail.onchange=()=>{
      group=trail.selectedIndex;
      mode(0);
      q('.wa-trail').focus({preventScroll:true});
    };
    panel.append(trail);
    const rows = el('ol','','wg-rows');
    const list = groups[group][1];
    let active=list;
    if(group===1 || group===2) {
      const search=el('input','','wg-search');
      search.type='search';
      search.placeholder=group===2?'Zoek op letter, naam of jaar…':'Zoek op naam of jaar…';
      search.setAttribute('aria-label',search.placeholder);
      const status=el('div','','wg-status');
      status.setAttribute('role','status');
      search.oninput=()=>{
        const query=search.value.toLowerCase().trim();
        active=list.filter((id,i)=>{
          const item=events[id];
          const match=group===2 && /^[a-w]$/.test(query) ? labels[id].toLowerCase()===query :
            matchesYear(item.date,query) ||
            [item.title,item.date,blurbs[id],placeFor(id)[0],...item.parts.map(p=>p.textContent)].join(' ').toLowerCase().includes(query);
          rows.children[i].hidden=!match;
          return match;
        });
        status.textContent=query?(active.length ? active.length+' van '+list.length+' momenten' : 'Geen resultaten. Probeer een andere zoekterm.'):'';
      };
      panel.append(search,status);
    }
    list.forEach(id=>{
      const item=events[id], li=el('li',''), b=button('',()=>showEvent(id,active));
      b.dataset.event=id;
      const mark=el('span',id>=14?labels[id]:'','wg-dot');
      const arrow=el('span','↗','wg-arrow');
      arrow.setAttribute('aria-hidden','true');
      const title=el('span',item.title,'wa-row-title');
      title.append(el('span',blurbs[id],'wa-blurb'));
      b.append(mark,el('span',item.date,'wg-year'),title,arrow);
      if(visited.has(id)) markRead(b);
      li.append(b);
      rows.append(li);
    });
    panel.append(rows);
  }
  function compare() {
    panel.append(el('h2','Wat zeggen beide landen?'),el('p','De argumenten uit het proefschrift, per vraag samengevat.'));
    choices(['Bronrivier','Afspraak van 1799','Kaarten','Militairen'],topic,i=>{topic=i;mode(1,true);});
    const issue=cases[topic];
    panel.append(el('h3',issue[0]));
    const grid=el('div','','wg-grid');
    ['Suriname','Guyana'].forEach((name,i)=>{
      const card=el('section','');
      card.append(el('h3',name),el('p',issue[i+1]),button('Alle argumenten ↗',()=>country(i,topic)),
        button('Naar '+events[issue[i+3]].date+' ↗',()=>showEvent(issue[i+3],groups[2][1])));
      grid.append(card);
    });
    const questions=[
      ['Welke vraag beantwoordt een meting?', 'Vergelijk Browns metingen met de plaatsing van de grenssteen. Wat zeggen die bronnen over de loop van de rivier en wat zeggen ze over de erkenning van een grens?',18,22],
      ['Wat staat er over de oever?', 'Lees de afspraak van de gouverneurs naast het latere grensvoorstel. Waar gaat het over de overdracht van grond en waar over de grens in de rivier?',16,21],
      ['Wat kon de kaartenmaker weten?', 'Welke rivierarmen verkende Schomburgk zelf? Kijk daarna wat Brown ter plaatse mat. Welke aanname op de kaart komt daarmee ter discussie te staan?',17,18],
      ['Wat hield de afspraak in?', 'Lees de beschrijving van de confrontatie naast die van het overleg in Chaguaramas. Waarover waren de partijen het eens en waar lopen hun lezingen uiteen?',28,29]
    ];
    const [title,prompt,...pair]=questions[topic];
    const check=el('section','','wa-check');
    check.append(el('div','Vergelijk de bronnen','wg-label'),el('h3',title),el('p',prompt));
    for (const id of pair) check.append(button(labels[id]+' · '+events[id].date+' ↗',()=>showEvent(id,pair)));
    panel.append(grid,check,button('Welke oplossing ziet Soedamah? ↗',solution));
  }
  function mode(n,refocus=false) {
    nav.slice(0,2).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
    panel.replaceChildren();

    if (!n) timeline();
    if (n===1) compare();
    if (refocus) q('.wg-filters [aria-pressed=true]').focus({preventScroll:true});
  }
  function jump(n) {
    if (modal.open) modal.close();
    mode(n);
    nav[n].focus({preventScroll:true});
    q('.wg-nav').scrollIntoView({block:'start'});
  }
  nav.forEach((b,i)=>b.onclick=()=>mode(i));
  mode(0);

  // De redactionele opening blijft buiten de tekst van het proefschrift.
  const intro=el('div','','wa-lead');
  intro.id='wg-inleiding';
  intro.tabIndex=-1;
  intro.innerHTML=`<p class="wa-question">Welke rivier moet de grens volgen?</p>
    <p>In 1871 varen Charles Barrington Brown en James Sawkins de Corantijn op. Waar twee rivieren samenkomen, meet Brown hun breedte.</p>
    <figure class="wa-measures">
      <figcaption>Breedte bij de monding</figcaption>
      <div>New River <strong>272 yard</strong></div>
      <div>Coeroeni <strong>138 yard</strong></div>
    </figure>
    <p>De New River is bijna twee keer zo breed. Toch geldt op de kaart van de geologen de Coeroeni als hoofdloop.</p>`;
  const bar=el('nav','','wg-reader');
  bar.setAttribute('aria-label','Inhoud van dit artikel');
  const menu=el('details','');
  menu.append(el('summary','Inhoud'));
  const contents=el('div','');
  menu.append(contents);
  const anchor=(node,id,title)=>{
    node.id='wg-'+id;
    node.tabIndex=-1;
    const link=el('a',title);
    link.href='#'+node.id;
    link.onclick=()=>{menu.open=false;};
    return link;
  };
  const sections=['westgrens','achtergrond','geschil','standpunten','suriname','guyana','oplossing','noten'];
  heads.forEach((head,i)=>contents.append(anchor(head,sections[i],head.textContent)));
  const explore=anchor(root,'verdieping','Tijdlijn en standpunten');
  const mapLink=el('a','Kaart van het grensgebied');
  mapLink.href='#wg-kaart';
  mapLink.onclick=()=>{menu.open=false;};
  article.querySelector('h1').id='wg-titel';
  const progress=el('progress','','wg-progress');
  progress.max=100;
  progress.value=0;
  progress.setAttribute('aria-label','Leesvoortgang van de tekst');
  const sectionName=el('span','Hoofdstuk 2','wa-current');
  contents.prepend(mapLink);
  contents.append(explore);
  const readingContext=el('div','','wa-context');
  const placeName=el('span','','wa-place');
  const miniature=el('span','','wa-mini');
  miniature.setAttribute('aria-hidden','true');
  const readingMarker=el('span','');
  miniature.append(readingMarker);
  readingContext.append(sectionName,placeName,miniature);
  bar.append(menu,readingContext,progress);
  function fitContents(){
    if(!menu.open) return;
    const rect=bar.getBoundingClientRect();
    const below=innerHeight-rect.bottom;
    const above=rect.top>below && below<contents.scrollHeight;
    contents.classList.toggle('wa-above',above);
    contents.style.maxHeight=Math.min(innerHeight*.76,(above?rect.top:below)-8)+'px';
  }
  menu.addEventListener('toggle',fitContents);
  window.addEventListener('resize',fitContents);
  bar.addEventListener('keydown',e=>{
    if(e.key==='Escape'){menu.open=false;menu.querySelector('summary').focus();}
  });
  document.addEventListener('click',e=>{if(!menu.contains(e.target)) menu.open=false;});
  menu.addEventListener('focusout',e=>{if(e.relatedTarget && !menu.contains(e.relatedTarget)) menu.open=false;});
  starts.forEach((node,i)=>{
    node.classList.add(i<14?'wg-date':'wg-letter');
    node.id='wg-'+(i<14?'jaar-'+(i+1):labels[i]);
  });
  notes.forEach((note,i)=>{
    note.classList.add('wg-note');
    note.id='wg-noot-'+(19+i);
  });
  for(const node of blocks) {
    const caption=[...node.childNodes].find(n=>n.nodeType===3 && /^Zie afbeelding 2\.[123] /.test(n.textContent));
    if(!caption || node.querySelector('img')) continue;
    const i=Number(caption.textContent.match(/2\.(\d)/)[1]);
    const img=plate(i);
    img.loading='lazy';
    const credit=el('em',caption.textContent.replace('Zie afbeelding','Afbeelding'),'wa-caption');
    const map=archiveMaps[i-1];
    if(map && assetBase){
      const fallback=img.src;
      const link=el('a',map[1],'wa-credit');
      link.href=map[2];
      credit.append(link);
      img.addEventListener('error',()=>{
        img.removeAttribute('data-map');
        img.width=[420,415][i-1];
        img.height=[388,440][i-1];
        link.remove();
        img.src=fallback;
      },{once:true});
      img.dataset.map=String(i);
      img.width=560;
      img.height=i===1 ? 518 : 579;
      img.src=new URL(map[0],assetBase).href;
    }
    caption.replaceWith(img,credit);
    originalParts.set(node,node.cloneNode(true));
  }
  // Behoud de foto op haar oorspronkelijke plaats, met het bijschrift als één geheel.
  for(const node of events[22].parts) {
    const photo=node.querySelector('img');
    const caption=node.querySelector('em');
    if(!photo || !caption || !caption.textContent.startsWith('Afbeelding 2.3')) continue;
    const figure=el('figure','','wa-stone');
    figure.append(photo,el('figcaption',caption.textContent));
    caption.remove();
    node.after(figure);
    if(!node.textContent.trim()) node.remove();
    break;
  }
  // Alleen de drie afbeeldingen in de lopende tekst krijgen een vergrotingsvenster.
  const viewer=el('dialog','','wa-viewer');
  const controlsZoom=el('div','','wa-controls');
  const pan=el('div','','wa-pan');
  pan.tabIndex=0;
  pan.setAttribute('role','region');
  pan.setAttribute('aria-label','Afbeelding verschuiven');
  const large=el('img','');
  pan.append(large);
  let zoom=1;
  function fitZoom(factor){
    const x=(pan.scrollLeft+pan.clientWidth/2)/pan.scrollWidth;
    const y=(pan.scrollTop+pan.clientHeight/2)/pan.scrollHeight;
    zoom=factor;
    if(!large.naturalWidth) return;
    const ratio=large.naturalWidth/large.naturalHeight;
    large.style.width=Math.min(pan.clientWidth,pan.clientHeight*ratio)*zoom+'px';
    pan.scrollLeft=pan.scrollWidth*x-pan.clientWidth/2;
    pan.scrollTop=pan.scrollHeight*y-pan.clientHeight/2;
    smaller.disabled=zoom<=1;
    bigger.disabled=zoom>=limit();
    if(zoom===1){ pan.scrollTop=0; pan.scrollLeft=0; }
  }
  const limit=()=>large.dataset.map==='1' ? 16 : large.dataset.map==='2' ? 8 : 4;
  function showMap(){
    if(!viewer.open || !large.naturalWidth) return;
    fitZoom(1);
    if(large.dataset.map==='1'){
      fitZoom(2);
      pan.scrollLeft=pan.scrollWidth*.746-pan.clientWidth/2;
      pan.scrollTop=pan.scrollHeight*.756-pan.clientHeight/2;
    }
  }
  const smaller=button('−',()=>fitZoom(zoom/2));
  smaller.setAttribute('aria-label','Uitzoomen');
  const bigger=button('+',()=>fitZoom(Math.min(limit(),zoom*2)));
  bigger.setAttribute('aria-label','Inzoomen');
  const closeImage=button('Sluiten',()=>viewer.close());
  closeImage.autofocus=true;
  controlsZoom.append(smaller,bigger,button('Passend',()=>fitZoom(1)),closeImage);
  viewer.append(controlsZoom,pan);
  document.body.append(viewer);
  large.onload=showMap;
  window.addEventListener('resize',()=>{
    if(viewer.open && large.naturalWidth) fitZoom(zoom);
  });
  for(const image of body.querySelectorAll('img')){
    if(!plates.includes(image.alt)) continue;
    const trigger=button('',()=>{
      viewer.setAttribute('aria-label',image.alt);
      large.alt=image.alt;
      large.dataset.map=image.dataset.map || '';
      large.src=image.src;
      viewer.showModal();
      if(large.complete) showMap();
    });
    trigger.className='wa-enlarge';
    trigger.setAttribute('aria-label','Vergroot afbeelding van '+image.alt);
    trigger.setAttribute('aria-haspopup','dialog');
    image.before(trigger);
    if(image.dataset.map==='1'){
      const detail=el('span','','wa-detail');
      detail.append(image);
      trigger.append(detail);
    } else trigger.append(image);
  }
  // Pas de lopende tekst pas aan nadat alle losse bronpassages zijn opgebouwd.

  for(const node of between(heads[0],heads[7])){
    const walker=document.createTreeWalker(node,NodeFilter.SHOW_TEXT);
    const texts=[];
    while(walker.nextNode()) texts.push(walker.currentNode);
    for (const text of texts) {
      if(text.parentElement.closest('a,button')) continue;
      const pieces=text.data.split(/([⁰¹²³⁴⁵⁶⁷⁸⁹]{2})/g);
      if(pieces.length<2) continue;
      text.replaceWith(...pieces.map((piece,i)=>{
        if(i%2===0) return piece;
        const n=Number([...piece].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).join(''));
        const note=notes[n-19];
        if(!note) return piece;
        const ref=button(piece,()=>{
          open('Suriname compleet?','Voetnoot '+n);
          copy.append(el('p',note.textContent.replace(/^\d+\.\s*/,'')));
          actions.append(button('Alle voetnoten',()=>readAt(heads[7])),button('Terug naar de tekst',()=>modal.close()));
        });
        ref.className='wg-ref';
        ref.dataset.number=String(n);
        ref.setAttribute('aria-label','Voetnoot '+n);
        ref.setAttribute('aria-haspopup','dialog');
        return ref;
      }));
    }
  }
  // Laat wat witruimte bij een nieuwe gedachte in de langste alinea’s.
  // De brontekst, volgorde en verwijzingen blijven ongewijzigd.
  const breaks=[
    'De naar Engeland uitgeweken Stadhouder', 'Uit Schomburgks reisbeschrijving',
    'De expeditie had haast', 'Merkwaardig is dat Schomburgk',
    'Van de meeste mondingen', 'Zijn conclusie was dan ook',
    'Door de gemengde commissie van 1936', 'Van de andere kant worden tien',
    'Guyana reageert met de stelling', 'In zijn uitspraak heeft het Tribunaal',
    'Het probleem is echter niet zo simpel.'
  ];
  for(const node of between(heads[0],heads[7])){
    if(node.textContent.length<650) continue;
    for(const start of breaks){
      const part=[...node.childNodes].find(n=>n.nodeType===3 && n.data.includes(start));
      if(part) part.splitText(part.data.indexOf(start)).before(el('span','','wa-break'));
    }
  }
  // Nieuwe tussenkoppen zijn leessteun. In de bronweergave blijven de originele letters staan.
  heads[2].after(el('p','De letters A tot en met W volgen het proefschrift. Jaartallen en tussenkoppen zijn toegevoegd voor deze webversie.','wa-credit'));
  starts.slice(14).forEach((node,i)=>{
    const label=node.firstElementChild;
    const caption=el('span','','wa-event');
    caption.setAttribute('role','heading');
    caption.setAttribute('aria-level','3');
    caption.append(el('span',years[i]),el('span',events[i+14].title));
    label.after(caption);
  });
  // De link in de kaart verwijst naar de oorspronkelijke, inmiddels genummerde passage.
  draw(0,18);
  const rail=el('nav','','wa-rail');
  rail.setAttribute('aria-label','Op deze pagina');
  rail.append(el('div','Hoofdstuk 2','wg-label'));
  const stops=[heads[1],heads[2],heads[3],heads[4],heads[5],heads[6],heads[7]];
  const entries=['Achtergrond','Het geschil · A–W','Standpunten','Suriname','Guyana','Mogelijke oplossing','Voetnoten'].map((name,i)=>{
    const link=el('a',name);
    link.href='#'+stops[i].id;
    rail.append(link);
    return link;
  });
  const atlasLink=el('a','Tijdlijn en standpunten','wa-go');
  atlasLink.href=explore.href;

  const bookLink=book.querySelector('a').cloneNode();
  bookLink.textContent='Boek en prijs';
  contents.append(bookLink.cloneNode(true));
  const sideMap=mapLink.cloneNode(true);
  sideMap.textContent='Kaart';
  sideMap.onclick=mapLink.onclick;
  rail.append(sideMap,atlasLink,bookLink);
  const reading=el('div','','wa-reading');
  const title=article.querySelector('h1');
  const opening=el('header','','wa-opening');
  const titlePage=el('div','','wa-titlepage');
  const [name,...subtitle]=title.textContent.split(': ');
  if(subtitle.length) title.replaceChildren(name,el('span',': '),el('em',subtitle.join(': ')));
  title.before(opening);
  const byline=el('div','','wa-author');
  const sourceLink=book.querySelector('a').cloneNode();
  sourceLink.textContent='Suriname compleet?';
  sourceLink.setAttribute('aria-label','Suriname compleet? — boekbeschrijving en prijs');
  byline.append(sourceLink,el('span','Hoofdstuk 2'));
  const date=article.querySelector('.article-meta');
  if(date) byline.append(date);
  titlePage.append(title,byline,intro);
  const geography=el('div','','wa-geography');
  const tools=el('div','','wa-tools');
  tools.append(controls,details);
  morePlaces.append(el('summary','Meer plaatsen en bronnen'),tools);
  atlas.append(hint);
  geography.append(atlas,preview,morePlaces);
  opening.append(titlePage,geography);
  body.before(bar,reading);
  // Op brede schermen geeft de marge per passage het betrokken gebied aan.
  const locator=el('aside','','wa-locator');
  const areaLabel=el('strong','');
  const areaMap=el('div','','wa-inset');
  const point=el('span','');
  areaMap.append(point);
  areaMap.setAttribute('aria-hidden','true');
  locator.append(areaMap,areaLabel,el('span','De stip geeft het gebied bij benadering aan.'));
  // Alleen voor deze twee leeskaarten kan de lezer de systeemvoorkeur overschrijven.
  const motionKey='westgrens.animateMarker';
  const switches=[];
  function setMarkerMotion(enabled){
    article.classList.toggle('wa-animate-marker',enabled);
    switches.forEach(input=>{ input.checked=enabled; });
  }
  for(const container of [locator,contents]){
    const label=el('label','','wa-motion');
    const input=el('input','');
    input.type='checkbox';
    input.addEventListener('change',()=>{
      setMarkerMotion(input.checked);
      try {
        if(input.checked) localStorage.setItem(motionKey,'1');
        else localStorage.removeItem(motionKey);
      } catch { /* De keuze blijft op deze pagina werken zonder opslag. */ }
    });
    label.append(input,'Kaartstip animeren');
    switches.push(input);
    container.append(label);
  }
  try { setMarkerMotion(localStorage.getItem(motionKey)==='1'); } catch { /* Optioneel. */ }
  locator.hidden=true;
  reading.append(rail,locator,body);
  // De uitnodiging sluit aan op de conclusie, vóór het notenapparaat.
  heads[7].before(book);
  reading.after(root);
  article.classList.add('wg-ready');
  // De voortgang geldt alleen voor de publicatie, tot aan de verdieping.
  const desktop=matchMedia('(min-width: 1180px)');
  const letters=starts.slice(14);
  // Leespositie binnen A–W. De intervallen volgen passages, geen kalenderjaren.
  const milestones=[0,4,8,14,22];
  const dates=el('div','','wa-dates');
  const track=el('span','','wa-track');
  track.setAttribute('aria-hidden','true');
  dates.append(track);
  const links=milestones.map(i=>{
    const link=el('a',years[i]);
    link.href='#'+letters[i].id;
    link.setAttribute('aria-label',years[i]+' · '+events[i+14].title);
    link.title=events[i+14].title;
    dates.append(link);
    return link;
  });
  entries[1].after(dates);
  const mobileDates=el('details','','wa-years');
  mobileDates.append(el('summary','Jaartallen A–W'));
  for(const item of links){
    const link=item.cloneNode();
    link.textContent=item.getAttribute('aria-label');
    link.onclick=()=>{menu.open=false;};
    mobileDates.append(link);
  }
  contents.querySelector('a[href="#wg-geschil"]').after(mobileDates);
  const year=el('div','','wa-year');
  function comparison(inText){
    const figure=el('span','',inText?'wa-stats wa-inline':'wa-stats');
    figure.setAttribute('role','group');
    figure.setAttribute('aria-label','Metingen van Brown in 1871');
    function measure(name,value,from,to){
      const row=el('span',name,'wa-stat');
      row.append(el('strong',value));
      row.style.setProperty('--from',from*100+'%');
      row.style.setProperty('--to',to*100+'%');
      return row;
    }
    figure.append(el('span','Breedte in 1871'),
      measure('New River','272 yard',0,1),measure('Coeroeni','138 yard',0,138/272),
      el('span','Diepte in 1871'),measure('New River','6–30 voet',6/30,1),
      measure('Coeroeni','8–28 voet',8/30,28/30));
    return figure;
  }
  const riverComparison=comparison(false);
  const conclusion=[...letters[4].querySelectorAll('.wa-break')].find(
    item=>item.nextSibling?.textContent.startsWith('Zijn conclusie was dan ook'));
  if(conclusion) conclusion.before(comparison(true));
  locator.prepend(year);
  locator.append(riverComparison);
  let currentSite=null;
  let previous=-2;
  function followPassage(i) {
    if(i===previous) return;
    previous=i;
    dates.classList.toggle('is-reading',i>=0);
    if(i>=0) year.textContent=labels[i+14]+' · '+years[i];
    riverComparison.hidden=i!==4;
    const k=milestones.filter(n=>n<=i).length-1;
    links.forEach((a,n)=>{
      if(n===k) a.setAttribute('aria-current','step');
      else a.removeAttribute('aria-current');
    });
    track.style.setProperty('--read',Math.max(0,k)/(links.length-1)*100+'%');
  }
  function positionMarker(marker,x,y){
    marker.style.transform='translate3d('+x/6+'%,'+y/6+'%,0)';
  }
  function showRegion(site) {
    if(currentSite===site) return;
    currentSite=site;
    locator.hidden=!site;
    if(!site) return;
    const [name,x,y]=site;
    areaLabel.textContent=name;
    positionMarker(point,x,y);
  }
  let pending=false;
  function updateProgress() {
    if (pending) return;
    pending=true;
    requestAnimationFrame(()=>{
      pending=false;
      const mark=Math.max(100,innerHeight*.26);
      const positions=stops.map(h=>h.getBoundingClientRect().top);
      const index=positions.filter(y=>y<=mark).length-1;
      const tops=index===1 ? letters.map(node=>node.getBoundingClientRect().top) : [];
      const eventIndex=tops.filter(y=>y<=mark).length-1;
      if(desktop.matches) {
        followPassage(eventIndex);
        showRegion(eventIndex<0 ? null : placeFor(eventIndex+14));
        entries.forEach((entry,i)=>{
          if(i===index) entry.setAttribute('aria-current','location');
          else entry.removeAttribute('aria-current');
        });
        return;
      }
      showRegion(null);
      fitContents();
      // Eén vaste regel met twee tekstregels en een kaartje, zonder extra onderbalk.
      const site=eventIndex>=0 ? placeFor(eventIndex+14) : null;
      const place=site?.[0] || '';
      if(placeName.textContent!==place){
        placeName.textContent=place;
        readingContext.classList.toggle('has-place',!!site);
        if(site){
          positionMarker(readingMarker,site[1],site[2]);
        }
      }
      const currentTitle=root.getBoundingClientRect().top<innerHeight*.26?'Verdieping':
        eventIndex>=0 ? labels[eventIndex+14]+' · '+years[eventIndex] :
        entries[index]?.textContent || 'Hoofdstuk 2';
      if(sectionName.textContent!==currentTitle){
        readingContext.dataset.letter=eventIndex>=0 ? labels[eventIndex+14] : '';
        sectionName.textContent=currentTitle;
      }
      const rect=body.getBoundingClientRect();
      const current=Math.round(10000*(window.innerHeight-rect.top)/rect.height)/100;
      const value=Math.min(100,Math.max(0,current));
      if (value!==progress.value) progress.value=value;
    });
  }
  window.addEventListener('scroll',updateProgress,{passive:true});
  window.addEventListener('resize',updateProgress);
  updateProgress();
  function showTimeline() {
    mode(0);
    root.focus({preventScroll:true});
  }
  for(const link of [atlasLink,explore]) link.addEventListener('click',showTimeline);
  if(location.hash.startsWith('#wg-')){
    const target=document.getElementById(location.hash.slice(1));
    if(target && article.contains(target)) target.scrollIntoView({behavior:'instant'});
  }
})();
