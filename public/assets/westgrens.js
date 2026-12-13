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
    <div class="wg-hero">
      <div class="wg-intro">
        <div class="wg-label">Verdieping bij hoofdstuk 2</div>
        <h2>Waar begint<br>de <em>Corantijn?</em></h2>
        <p>Volg de rivier stroomopwaarts en je komt bij een splitsing. Welke tak moet je volgen om de grens te bepalen?</p>
        <div class="wg-hint">Kies een riviertak om de argumenten van Suriname en Guyana te vergelijken.</div>
      </div>
      <div class="wg-map">
        <svg viewBox="0 0 400 320" aria-hidden="true">
          <defs>
            <pattern id="wg-grid" width="36" height="36" patternUnits="userSpaceOnUse"><path d="M36 0H0V36" fill="none" stroke="#efdfa5" opacity=".17"/></pattern>
            <path id="wg-wave" d="M-50 38 Q13 87 57 45 T143 32 T237 22 T334 47 T465 19" fill="none" stroke="#aac4a0" opacity=".14"/>
          </defs>
          <rect width="400" height="320" fill="url(#wg-grid)"/>
          <g transform="rotate(-25 200 160)">${Array.from({length:29},(_,i)=>'<use href="#wg-wave" y="'+(i*15-80)+'"/>').join('')}</g>
          <g fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path d="M236 -6 C204 17 251 27 214 48 S222 79 190 96 S218 116 197 147" stroke="#bce3d8" stroke-width="8"/>
            <path d="M197 147 Q179 133 156 163 T111 189 Q87 192 92 213 T55 259 T9 312" stroke="#ffce80" stroke-width="6"/>
            <path d="M197 147 C219 172 214 140 242 169 S289 172 280 201 S318 224 305 244 T359 317" stroke="#bce3d8" stroke-width="5"/>
          </g>
          <circle class="wg-pulse" cx="197" cy="147" r="13" fill="none" stroke="#fff4d9"/>
          <circle cx="197" cy="147" r="13" fill="#204340" stroke="#fff4d9" stroke-width="2"/><circle cx="197" cy="147" r="5" fill="#fff4d9"/>
          <text x="238" y="71">Corantijn</text>
          <text x="41" y="49" text-anchor="middle" class="wg-n">N</text>
          <path fill="#f3e5c7" d="M41 56l-7 32 7-8 7 8Z"/>
        </svg>
        <button data-branch="0">New River ↗</button><button data-branch="1">Koeroeni ↗</button>
        <small>Schematisch · niet op schaal</small>
      </div>
    </div>
    <div class="wg-nav" role="group" aria-label="Kies een leeswijze">
      <button class="wa-tab">Kaart</button><button>Tijdlijn</button><button>Standpunten</button><button class="wg-start">Leesvragen</button>
    </div>
    <div class="wg-panel"></div>
    <dialog aria-labelledby="wg-title">
      <div class="wg-top"><span class="wg-label"></span><button aria-label="Sluiten">×</button></div>
      <div class="wg-scroll" tabindex="0"><h2 id="wg-title" tabindex="-1"></h2><div class="wg-copy"></div></div>
      <div class="wg-actions"></div>
    </dialog>`;
  const q = s => root.querySelector(s);
  const panel = q('.wg-panel'), modal = q('dialog'), copy = q('.wg-copy'), actions = q('.wg-actions');
  const nav = [q('.wg-nav button:nth-child(2)'),q('.wg-nav button:nth-child(3)'),q('.wa-tab')];
  const diagram=q('.wg-hero');
  diagram.remove();
  const book = document.createElement('aside');
  book.className = 'wg-book';
  book.innerHTML = '<div><div class="wg-label">Het proefschrift van Lachman Soedamah</div><h2>Suriname compleet?</h2><p>Welke rol kan het volkenrecht spelen bij het oplossen van Surinames grensgeschillen? Lees het onderzoek achter dit fragment.</p><a href="https://publicaties.soedamah.nl/boek/suriname-compleet">Bekijk het volledige proefschrift →</a></div>';
  const cover = article.querySelector('.article-hero');
  if (cover) book.prepend(cover.cloneNode());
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
  diagram.querySelectorAll('[data-branch]').forEach((b,i)=>b.onclick=()=>country(i,0));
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
    'De New River is bijna twee keer zo breed als de Coeroeni. Toch geldt op de kaart die Brown bij zich heeft de smallere rivier als hoofdloop.',
    'Een uitspraak over de grens met Venezuela verwijst ook naar de oorsprong van de Koetari.',
    'Suriname beroept zich op een uitgifte van twee hectare in erfpacht aan de rechteroever. Het perceel is hier niet exact gelokaliseerd.',
    'Een voorstel over de westoever raakt ook de richting van de zeegrens. Het ontwerp blijft ongetekend.',
    'Drie grenscommissies plaatsen in 1936 een steen bij de bron van de Koetari. Hoe zwaar weegt die handeling?',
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
  // rechtstreeks bereikbaar in de lijst en bij de gekozen passage.
  const primary=[[0,36,14,16,13,15,18,28,22],[24,36,7,9,9,31,29,31,31]];
  let view=0;
  const atlas=el('section','','wa-atlas');
  atlas.id='wg-kaart';
  atlas.tabIndex=-1;
  atlas.setAttribute('aria-label','Interactieve kaart van het grensgeschil');
  const controls=el('div','','wa-views');
  const surface=el('div','','wa-surface');
  const map=el('div','','wa-map');
  const preview=el('div','','wa-preview');
  const details=el('details','','wa-key');
  const sheet=el('dialog','','wa-sheet');
  sheet.setAttribute('aria-label','Kaart op volledig scherm');
  const toolbar=el('div','','wa-toolbar');
  const canvas=el('div','','wa-canvas');
  const hint=el('span','','wa-hint');
  const description=el('div','','wa-description');
  const summary=el('div','','wa-summary');
  const message=el('span','','wa-announcement');
  message.setAttribute('role','status');
  message.setAttribute('aria-atomic','true');
  const passage=el('div','','wa-passage');
  passage.id='wg-kaarttekst';
  passage.hidden=true;
  const more=button('Lees verder',()=>{
    if(!passage.hidden){fold();return;}
    const sourceText=el('div','','wa-excerpt');
    source(events[chosen].parts,sourceText);
    const again=button('Tekst inklappen',()=>{
      fold();
      more.focus({preventScroll:true});
      more.scrollIntoView({block:'center',behavior:'instant'});
    });
    passage.replaceChildren(sourceText,again);
    passage.hidden=false;
    more.textContent='Tekst inklappen';
    more.setAttribute('aria-expanded','true');
    // Maak alleen de eerste regels zichtbaar als ze buiten beeld vallen.
    const below=passage.getBoundingClientRect().top+Math.min(170,innerHeight/2)-innerHeight;
    if(below>0) window.scrollBy({top:below,behavior:'instant'});
  });
  more.setAttribute('aria-controls',passage.id);
  more.setAttribute('aria-expanded','false');
  const jumpText=button('Bekijk in hoofdstuk',()=>goToText(chosen,chosenSite));
  const options=el('div','','wa-options');
  options.append(more,jumpText);
  preview.append(summary,options,passage,message);
  let chosen=18,chosenSite=placeFor(18);
  function fold(){
    passage.hidden=true;
    passage.replaceChildren();
    more.textContent='Lees verder';
    more.setAttribute('aria-expanded','false');
  }
  const station=el('div','','wa-station');
  station.tabIndex=-1;
  const lines=document.createElementNS('http://www.w3.org/2000/svg','svg');
  lines.setAttribute('viewBox','0 0 600 600');
  lines.setAttribute('aria-hidden','true');
  map.append(lines);
  surface.append(map);
  canvas.append(surface);
  const large=button('Vergroot',expand);
  large.setAttribute('aria-label','Vergroot kaart tot volledig scherm');
  const register=button('Zoeken',showList);
  register.setAttribute('aria-label','Zoeken in gebeurtenissen');
  const switcher=el('div','','wa-switch');
  ['Regio','Overleg'].forEach((name,i)=>switcher.append(button(name,()=>{
    if(view!==i) draw(i,i?24:18);
  })));
  controls.append(switcher,register,large);
  atlas.append(canvas);
  const minus=button('−',()=>scale(zoom/1.45));
  const plus=button('+',()=>scale(zoom*1.45));
  minus.setAttribute('aria-label','Uitzoomen');
  plus.setAttribute('aria-label','Inzoomen');
  const reset=button('Hele kaart',()=>scale(1));
  const dismiss=button('Sluiten ×',()=>collapse());
  const meter=el('output','100%');
  meter.setAttribute('aria-label','Zoomniveau');
  toolbar.append(minus,meter,plus,reset,dismiss);
  const fullCopy=el('div','','wa-full-copy');
  fullCopy.setAttribute('role','status');
  const fullRead=button('Bekijk in hoofdstuk',()=>goToText(chosen,chosenSite));
  description.append(fullCopy,fullRead);
  sheet.append(toolbar,description);
  const viewport=el('div','','wa-viewport');
  viewport.tabIndex=0;
  viewport.setAttribute('role','region');
  viewport.setAttribute('aria-label','Kaart. Verschuif met de pijltjestoetsen.');
  description.before(viewport);
  let zoom=1, saved=null;
  function scale(value,x=viewport.clientWidth/2,y=viewport.clientHeight/2) {
    const dx=(viewport.scrollLeft+x-surface.offsetLeft)/surface.offsetWidth;
    const dy=(viewport.scrollTop+y-surface.offsetTop)/surface.offsetHeight;
    zoom=Math.min(5,Math.max(1,value));
    surface.style.width=Math.round(Math.min(viewport.clientWidth,viewport.clientHeight)*zoom)+'px';
    viewport.scrollLeft=surface.offsetLeft+dx*surface.offsetWidth-x;
    viewport.scrollTop=surface.offsetTop+dy*surface.offsetHeight-y;
    meter.textContent=Math.round(zoom*100)+'%';
    minus.disabled=zoom===1;
    plus.disabled=zoom===5;
  }
  function expand() {
    fullSummary();
    viewport.append(surface);
    sheet.showModal();
    scale(zoom);
    if(saved) {
      viewport.scrollLeft=saved[0];
      viewport.scrollTop=saved[1];
    }
    dismiss.focus({preventScroll:true});
  }
  function collapse() {
    if(!sheet.open) return;
    saved=[viewport.scrollLeft,viewport.scrollTop];
    touches.clear();
    dragged=false;
    sheet.close();
    surface.style.removeProperty('width');
    canvas.append(surface);
    restoreCard();
  }
  sheet.oncancel=e=>{ e.preventDefault(); collapse(); };
  window.addEventListener('resize',()=>{ if(sheet.open) scale(zoom); });
  viewport.onkeydown=e=>{
    if(e.key==='+' || e.key==='=') plus.click();
    if(e.key==='-') minus.click();
    if(e.key==='0') reset.click();
  };
  // De kaart in de pagina laat scrollen en browserzoom ongemoeid.
  const touches=new Map();
  let dragged=false;
  const distance=()=>{
    const [a,b]=touches.values();
    return Math.hypot(a.x-b.x,a.y-b.y);
  };
  viewport.onpointerdown=e=>{
    if(e.button!==0) return;
    if(!touches.size) dragged=false;
    touches.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(touches.size>1) dragged=true;
  };
  viewport.onpointermove=e=>{
    const point=touches.get(e.pointerId);
    if(!point) return;
    const dx=e.clientX-point.x, dy=e.clientY-point.y;
    if(!dragged && Math.hypot(dx,dy)<6) return;
    dragged=true;
    viewport.setPointerCapture(e.pointerId);
    const before=touches.size===2 && distance();
    point.x=e.clientX;
    point.y=e.clientY;
    if(before){
      const [a,b]=touches.values(), r=viewport.getBoundingClientRect();
      scale(zoom*distance()/before,(a.x+b.x)/2-r.left,(a.y+b.y)/2-r.top);
    }else{
      viewport.scrollLeft-=dx;
      viewport.scrollTop-=dy;
    }
  };
  viewport.onpointerup=viewport.onpointercancel=e=>touches.delete(e.pointerId);
  viewport.addEventListener('click',e=>{
    if(dragged && e.detail){e.preventDefault();e.stopPropagation();}
  },true);
  function card(id,site) {
    const item=events[id];
    summary.replaceChildren(el('span',site[0]+'  ·  '+item.date),el('h2',item.title),el('p',blurbs[id]));
  }
  function fullSummary() {
    const item=events[chosen];
    fullCopy.replaceChildren(el('strong',chosenSite[0]+' · '+item.date+' — '+item.title),el('span',blurbs[chosen]));
  }
  function restoreCard(){
    const active=places[view].indexOf(chosenSite);
    map.querySelectorAll('.wa-tag').forEach((tag,i)=>{
      tag.classList.remove('wa-peek');
      if(i===active) tag.setAttribute('aria-current','location');
      else tag.removeAttribute('aria-current');
      lines.children[i].classList.toggle('is-current',i===active);
    });
    card(chosen,chosenSite);
  }
  // Bij toetsenbordbediening horen de leesknoppen altijd bij de vastgelegde keuze.
  options.addEventListener('focusin',restoreCard);
  function selectPlace(id,site,announce=true){
    if(chosen!==id || chosenSite!==site) fold();
    chosen=id;
    chosenSite=site;
    restoreCard();
    if(sheet.open) fullSummary();
    else if(announce) message.textContent=site[0]+'. '+events[id].title+'. '+blurbs[id];
  }
  function draw(layer,id,place=placeFor(id,layer)) {
    if(view!==layer){saved=null;zoom=1;}
    view=layer;
    map.classList.toggle('wa-world',!!view);
    map.replaceChildren(lines);
    lines.replaceChildren();
    [...switcher.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===view)));
    hint.textContent=view?'Europa en de Caraïben op twee schalen':'Arcering geeft het betwiste gebied aan';
    places[view].forEach((site,i)=>{
      const [name,x,y,lx,ly]=site;
      const active=site===place;
      const dest=active?id:primary[view][i];
      const line=document.createElementNS(lines.namespaceURI,'g');
      line.innerHTML='<path d="M'+x+' '+y+' L'+lx+' '+ly+'"/><circle cx="'+x+'" cy="'+y+'" r="7"/>';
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
      const peek=()=>{
        for(const pin of map.querySelectorAll('.wa-tag')) pin.classList.toggle('wa-peek',pin===tag);
        for(const g of lines.children) g.classList.toggle('is-current',g===line);
        card(dest,site);
      };
      for(const b of [tag,dot]) {
        b.onpointerenter=e=>{
          if(e.pointerType==='mouse' && !sheet.open && passage.hidden &&
             !options.contains(document.activeElement) && matchMedia('(min-width:901px)').matches) peek();
        };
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
    map.onpointerleave=restoreCard;
    selectPlace(id,place,false);
  }
  function toMap(full=false) {
    if(modal.open) modal.close();
    if(full && !sheet.open) expand();
    const pin=map.querySelector('.wa-tag[aria-current]');
    if(!sheet.open) canvas.scrollIntoView({block:'center',behavior:'instant'});
    pin?.focus({preventScroll:true});
  }
  function locate(id,layer=0) {
    draw(layer,id);
    toMap();
  }
  function eventLink(id,site) {
    const link=button('',()=>{
      if(!modal.open){goToText(id,site);return;}
      modal.close();
      draw(view,id,site);
      more.focus({preventScroll:true});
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
    const fromFull=sheet.open || (station.isConnected && station.dataset.full==='true' && station.contains(document.activeElement));
    collapse();
    if(modal.open) modal.close();
    const layer=places[1].includes(site)?1:0;
    draw(layer,id,site);
    const target=starts[id];
    const back=button('← Terug naar de kaart',()=>{
      history.replaceState({atlas:true,full:fromFull},'','#wg-kaart');
      toMap(fromFull);
    });
    station.dataset.full=String(fromFull);
    station.replaceChildren(back,el('div',site[0]+'   /   '+shortId(id)+' · '+events[id].date,'wg-label'),el('h3',events[id].title));
    const links=el('details','');
    links.append(el('summary','Meer over '+site[0]),...site[5].filter(n=>n!==id).map(n=>eventLink(n,site)));
    const other=placeFor(id,1-layer);
    if(other) links.append(button('Op de kaart · '+other[0]+' →',()=>locate(id,1-layer)));
    const trail=trails.find(t=>t[1].includes(id));
    if(trail) links.append(button('Tijdlijn · '+trail[0]+' →',()=>{group=groups.findIndex(g=>g[0]===trail[0]);jump(0);}));
    if(links.childElementCount>1) station.append(links);
    target.before(station);
    if(write){
      const state={westgrens:id,layer,site:places[layer].indexOf(site)};
      if(!Number.isInteger(history.state?.westgrens)) history.replaceState({atlas:true,full:fromFull},'','#wg-kaart');
      history.pushState(state,'','#'+target.id);
    }
    station.focus({preventScroll:true});
    station.scrollIntoView({block:'start',behavior:'instant'});
  }
  window.addEventListener('popstate',e=>{
    const state=e.state;
    if(state?.atlas) requestAnimationFrame(()=>toMap(state.full));
    else if(Number.isInteger(state?.westgrens)) requestAnimationFrame(()=>goToText(state.westgrens,places[state.layer][state.site],false));
  });
  draw(0,18);

  details.innerHTML='<summary>Hoe lees je de kaart?</summary><p>Kies een plaats voor een korte uitleg. Met ‘Lees verder’ lees je de originele passage bij de kaart. Met ‘Bekijk in hoofdstuk’ ga je naar die plek in de tekst. Kies ‘Zoeken’ voor alle passages of ‘Vergroot’ om in te zoomen.</p><p>01–14 verwijzen in volgorde naar de historische achtergrond, A–W naar de passages over het geschil. De regiokaart groepeert gebeurtenissen naar het gebied waarover ze gaan. De stippen zijn oriëntatiepunten, geen exacte locaties van incidenten. De arcering geeft het betwiste gebied bij benadering weer en doet geen uitspraak over soevereiniteit.</p><p>De tweede kaart toont een selectie van plaatsen uit het hoofdstuk op twee verschillende schalen. Bij gebeurtenissen die meerdere plaatsen betreffen kan dezelfde passage vaker voorkomen. De kaartnamen dienen voor de oriëntatie van nu.</p><p>Geografie vereenvoudigd naar <a href="https://www.naturalearthdata.com/">Natural Earth</a> (1:10 miljoen). Gebeurtenissen en toelichtingen naar L. Soedamah, <em>Suriname compleet?</em>, hoofdstuk 2, p. 21–34.</p>';
  const groups = [
    ['6 kernmomenten',[15,16,18,22,29,36]],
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
    choices(groups.slice(0,3).map(x=>x[0]),group,i=>{group=i;mode(0,true);});
    const trail=el('select','','wa-trail');
    trail.setAttribute('aria-label','Volg een thema door de tijd');
    ['Volg een thema door de tijd…',...trails.map(t=>t[0])].forEach((name,i)=>{
      const option=el('option',name);
      option.value=i;
      trail.append(option);
    });
    trail.value=group>=3 ? group-2 : 0;
    trail.onchange=()=>{ group=trail.selectedIndex ? trail.selectedIndex+2 : 0; mode(0); q('.wa-trail').focus({preventScroll:true}); };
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
    panel.append(rows,button('Vergelijk de standpunten →',()=>jump(1)));
  }
  function compare() {
    panel.append(diagram,el('h2','Wat zeggen beide landen?'),el('p','De argumenten uit het proefschrift, per vraag samengevat.'));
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
  nav.forEach((b,i)=>b.onclick=i===2?()=>toMap():()=>mode(i));
  mode(0);

  // De atlas opent het hoofdstuk. De tijdlijn en leesvragen volgen op de tekst.
  const intro=el('div','','wg-abstract');
  intro.innerHTML=`<div class="wg-label">Inleiding</div>
    <p>In 1871 volgen de geologen Charles Barrington Brown en James Sawkins de Corantijn stroomopwaarts. Ten zuiden van de watervallen komen twee rivieren samen. Bij de monding meet Brown voor de New River een breedte van 272 yard, voor de Coeroeni 138 yard. Toch geldt op de kaart die ze bij zich hebben de smallere tak als de hoofdloop.</p>
    <p>Moet een grens de grootste rivierarm volgen? In <em>Suriname compleet?</em> onderzoekt Lachman Soedamah hoe metingen, kaarten, afspraken en het handelen van beide staten in die afweging samenkomen.</p>`;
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
  const explore=anchor(root,'verdieping','Tijdlijn');
  const mapLink=el('a','Kaart');
  mapLink.href='#wg-kaart';
  mapLink.onclick=e=>{e.preventDefault();menu.open=false;toMap();};
  const top=anchor(article.querySelector('h1'),'titel','↑ Begin');
  const progress=el('progress','','wg-progress');
  progress.max=100;
  progress.value=0;
  progress.setAttribute('aria-label','Leesvoortgang van de tekst');
  bar.append(menu,mapLink,explore,top,progress);
  menu.addEventListener('toggle',()=>{
    if(menu.open && bar.getBoundingClientRect().top>window.innerHeight*.25) {
      bar.scrollIntoView({block:'start',behavior:'instant'});
    }
  });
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
    caption.replaceWith(img,credit);
    originalParts.set(node,node.cloneNode(true));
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
  bookLink.textContent='Volledig proefschrift ↗';
  const sideMap=mapLink.cloneNode(true);
  sideMap.onclick=mapLink.onclick;
  rail.append(sideMap,atlasLink,bookLink);
  const reading=el('div','','wa-reading');
  const title=article.querySelector('h1');
  const opening=el('header','','wa-opening');
  const titlePage=el('div','','wa-titlepage');
  const [name,...subtitle]=title.textContent.split(': ');
  if(subtitle.length) title.replaceChildren(name,el('span',': '),el('em',subtitle.join(': ')));
  title.before(opening);
  const ctas=el('div','','wa-ctas');
  const readLink=el('a','Begin met lezen ↓');
  readLink.href='#wg-inleiding';
  intro.id='wg-inleiding';
  intro.tabIndex=-1;
  ctas.append(readLink);
  const prompt=el('p','Kies een plek voor een korte uitleg.','wa-prompt');
  titlePage.append(el('div','Lachman Soedamah   /   Hoofdstuk 2','wa-author'),title,ctas,prompt);
  const tools=el('div','','wa-tools');
  tools.append(controls,hint);
  opening.append(titlePage,atlas,preview,tools);
  opening.after(details,sheet);
  const date=article.querySelector('.article-meta');
  if(date) details.after(date);
  const header=document.querySelector('.site-header .header-inner');
  const siteNav=header?.querySelector('.site-nav');
  if(siteNav) {
    const toggle=button('Menu',()=>changeMenu(!header.classList.contains('wa-visible')));
    toggle.className='wa-menu';
    toggle.setAttribute('aria-expanded','false');
    function changeMenu(expanded) {
      header.classList.toggle('wa-visible',expanded);
      toggle.setAttribute('aria-expanded',String(expanded));
      toggle.textContent=expanded?'Sluit ×':'Menu';
    }
    header.addEventListener('keydown',e=>{
      if(e.key==='Escape'){changeMenu(false);toggle.focus();}
    });
    siteNav.before(toggle);
  }
  body.before(intro,bar,reading);
  reading.append(rail,body);
  reading.after(root,book);
  root.append(button('↑ Terug naar de tekst',()=>readAt(heads[0])));
  article.classList.add('wg-ready');
  // De voortgang geldt alleen voor de publicatie, tot aan de verdieping.
  const desktop=matchMedia('(min-width: 1180px)');
  const compact=matchMedia('(max-width: 720px)');
  let pending=false;
  function updateProgress() {
    if ((!compact.matches && !desktop.matches) || pending) return;
    pending=true;
    requestAnimationFrame(()=>{
      pending=false;
      if(desktop.matches){
        const index=Math.max(0,stops.filter(h=>h.getBoundingClientRect().top<=window.innerHeight*.26).length-1);
        entries.forEach((entry,i)=>{
          if(i===index) entry.setAttribute('aria-current','location');
          else entry.removeAttribute('aria-current');
        });
        return;
      }
      const rect=body.getBoundingClientRect();
      const current=Math.round(100*(window.innerHeight-rect.top)/rect.height);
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
