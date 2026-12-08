/* Content for the Scrum and Kanban guide. Speech bubbles disappear automatically after their step. */

const item = (x, y, w, h, cls, t, s = '') => ({ x, y, w, h, o:1, cls, t, s });
const person = (x, y, t, s = '', role = '') => item(x, y, 80, 110, 'person ' + role, t, s);
const say = (x, y, w, t, h = 50) => item(x, y, w, h, 'bubble', t);
const sticky = (x, y, w, h, t, s = '', tone = '') => item(x, y, w, h, 'sticky ' + tone, t, s);
const lane = (x, y, w, h, t) => item(x, y, w, h, 'lane', t);
const note = (x, y, w, t, tone = '') => item(x, y, w, 44, 'note ' + tone, t);

/* ============ SCRUM TEAM ============ */
const TEAM = {
  id: 'team', name: 'Teamet',
  blurb: '<b>Scrum-teamet:</b> ett litet lag med ett gemensamt mål. Tre ansvarsområden: Product Owner, Scrum Master och Developers.',
  elements: ['frame','goal','po','sm','sofie','kim','alex','boende','say'],
  steps: [
    { title: 'Ett lag, ett mål',
      text: '<p>Vårt exempel genom hela guiden: en app där de boende <b>bokar tvättstugan</b>.</p><p>Teamet har allt som krävs för att bygga den. Det finns inga chefer eller underteam inne i teamet.</p>',
      set: {
        frame: lane(20, 100, 600, 280, 'Scrum-teamet (oftast högst 10 personer)'),
        goal: item(150, 15, 340, 60, 'iface', 'Produktmål', 'alla får en tvättid utan bråk'),
        po: person(50, 220, 'Sara', 'Product Owner', 'po'),
        sm: person(165, 220, 'Omar', 'Scrum Master', 'sm'),
        sofie: person(300, 220, 'Sofie', 'Developer'),
        kim: person(400, 220, 'Kim', 'Developer'),
        alex: person(500, 220, 'Alex', 'Developer')
      }
    },
    { title: 'Product Owner: vad ger mest värde?',
      text: '<p>Sara ansvarar för att teamet bygger <b>rätt saker</b>, och bestämmer ordningen i Product Backlog.</p><p>PO är <i>en</i> person, inte en kommitté.</p>',
      set: { po: { cls:'person po talk' }, say: say(25, 150, 180, 'Bokningen först.\nUtan den finns ingen app.') }
    },
    { title: 'Developers: hur bygger vi det?',
      text: '<p>Alla som skapar produkten är <b>Developers</b>: kodare, testare, designer. De planerar själva hur jobbet görs och ansvarar för kvaliteten.</p>',
      set: {
        po: { cls:'person po' },
        sofie: { cls:'person talk' }, kim: { cls:'person talk' }, alex: { cls:'person talk' },
        say: say(310, 150, 260, 'Vi bestämmer hur, och säger\nhur mycket vi tror att vi hinner.')
      }
    },
    { title: 'Scrum Master: får laget att fungera',
      text: '<p>Omar hjälper teamet att använda Scrum, och ser till att <b>hinder</b> röjs undan.</p><p>Scrum Master är inte en projektledare som delar ut uppgifter.</p>',
      set: {
        sofie: { cls:'person' }, kim: { cls:'person' }, alex: { cls:'person' },
        sm: { cls:'person sm talk' }, say: say(110, 150, 190, 'Vad bromsar er?\nDet tar jag tag i.')
      }
    },
    { title: 'Intressenter står utanför',
      text: '<p>De boende, styrelsen och vaktmästaren är <b>intressenter</b>. De ger önskemål och återkoppling men ingår inte i teamet.</p>',
      set: {
        sm: { cls:'person sm' },
        boende: person(545, 0, 'Boende', 'intressent', 'guest'),
        say: say(492, 115, 142, 'Jag vill kunna\nboka från soffan!')
      },
      arrows: [ { a:'boende', b:'goal', color:'warn' } ]
    },
    { title: 'Det här löste vi',
      text: '<p><b>PO</b>: vad och i vilken ordning. <b>Developers</b>: hur. <b>Scrum Master</b>: att samarbetet fungerar.</p>',
      tip: '<b>Proffsens tips:</b> Det här är ansvarsområden, inte rang. Målet ägs av hela teamet.'
    }
  ]
};

/* ============ PRODUCT BACKLOG ============ */
const slot = i => ({ x:200, y:30 + i * 60, r:0 });

const BACKLOG = {
  id: 'backlog', name: 'Backlog',
  blurb: '<b>Product Backlog:</b> en ordnad lista över allt som kan förbättra produkten. Överst ligger det viktigaste.',
  elements: ['book','cancel','sms','pay','dark','price','po','dev','say','info'],
  steps: [
    { title: 'En hög med idéer',
      text: '<p>Alla har önskemål. Just nu är det en <b>hög</b>, inte en backlog. Ingen vet vad som kommer först.</p>',
      set: {
        book: sticky(190, 70, 240, 50, 'Boka en tvättid'),
        cancel: sticky(150, 200, 240, 50, 'Avboka'),
        sms: sticky(250, 260, 240, 50, 'Påminnelse via SMS'),
        pay: sticky(220, 150, 240, 50, 'Betala extra tid'),
        dark: sticky(170, 310, 240, 50, 'Mörkt tema'),
        po: person(30, 220, 'Sara', 'Product Owner', 'po')
      }
    },
    { title: 'Ordna listan',
      text: '<p>Product Owner lägger det viktigaste överst. Det finns bara <b>en</b> ordning, så två saker kan inte båda vara viktigast.</p>',
      set: {
        book: slot(0), pay: slot(1), sms: slot(2), dark: slot(3), cancel: slot(4),
        po: { cls:'person po talk' }, say: say(15, 150, 150, 'En lista,\nen ordning.')
      }
    },
    { title: 'Uppskatta storleken',
      text: '<p>Developers uppskattar hur stort varje kort är, till exempel i <b>story points</b>. PO sätter ett ungefärligt värde.</p><p>Poängen mäter relativ storlek, inte timmar.</p>',
      set: {
        po: { cls:'person po' },
        dev: person(530, 220, 'Kim', 'Developer'),
        book: { s:'värde 8 · storlek 3' }, cancel: { s:'värde 5 · storlek 1' },
        sms: { s:'värde 6 · storlek 5' }, pay: { s:'värde 8 · storlek 8' }, dark: { s:'värde 1 · storlek 2' }
      }
    },
    { title: 'Optimera: värde per poäng',
      text: '<p>Dela värdet med storleken. Det visar vad du får <b>mest nytta av per arbetsinsats</b>.</p><p>Sortera sedan efter kvoten, störst först.</p>',
      set: {
        cancel: { ...slot(0), s:'5 / 1 = 5,0' }, book: { ...slot(1), s:'8 / 3 = 2,7' },
        sms: { ...slot(2), s:'6 / 5 = 1,2' }, pay: { ...slot(3), s:'8 / 8 = 1,0' }, dark: { ...slot(4), s:'1 / 2 = 0,5' },
        info: note(450, 40, 170, 'värde ÷ storlek')
      }
    },
    { title: 'Matten ger råd, PO bestämmer',
      text: '<p><i>Avboka</i> fick högst kvot, men man kan inte avboka något man inte kan boka.</p><p><b>Beroenden</b> går före kvoten. Därför hamnar bokningen överst.</p>',
      set: {
        book: { ...slot(0), cls:'sticky ok' }, cancel: slot(1),
        po: { cls:'person po talk' }, say: say(15, 150, 160, 'Boka först,\nsedan avboka.')
      }
    },
    { title: 'Refinement: dela det stora',
      text: '<p><i>Betala extra tid</i> är för stort och otydligt. Teamet bryter ner det till mindre kort som går att bli klar med.</p><p>Refinement pågår löpande. Det är ingen engångsgrej.</p>',
      set: {
        po: { cls:'person po' }, dev: { cls:'person talk' }, info: { o:0 },
        pay: { t:'Visa pris för extra tid', s:'storlek 3', cls:'sticky blue' },
        price: sticky(200, 270, 240, 50, 'Betala med Swish', 'storlek 5', 'blue'),
        dark: slot(5),
        say: say(470, 150, 160, 'Det där är två\nolika saker.')
      }
    },
    { title: 'Det här löste vi',
      text: '<p>En bra backlog är <b>ordnad</b>, tydligast i toppen, och ändras när ni lär er mer.</p>',
      tip: '<b>Proffsens tips:</b> Story points och värde ÷ storlek är vanliga tekniker, men de står inte i Scrum Guide. Använd dem om de hjälper er att prata om rätt saker.',
      set: { dev: { cls:'person' } }
    }
  ]
};

/* ============ SPRINT PLANNING ============ */
const left = i => ({ x:35, y:60 + i * 58 });

const PLANNING = {
  id: 'planning', name: 'Planering',
  blurb: '<b>Sprint Planning:</b> varje sprint börjar med att teamet svarar på tre frågor: varför, vad och hur.',
  elements: ['pb','sb','goal','login','book','cancel','sms','t1','t2','t3','t4','po','dev','say','info'],
  steps: [
    { title: 'Två listor',
      text: '<p>Till vänster hela <b>Product Backlog</b>. Till höger en tom <b>Sprint Backlog</b>: det teamet ska fokusera på nu.</p>',
      set: {
        pb: lane(20, 20, 230, 360, 'Product Backlog'),
        sb: lane(360, 20, 260, 360, 'Sprint Backlog'),
        login: sticky(35, 60, 200, 48, 'Logga in', '3 poäng'),
        book: sticky(35, 118, 200, 48, 'Boka en tvättid', '3 poäng'),
        cancel: sticky(35, 176, 200, 48, 'Avboka', '1 poäng'),
        sms: sticky(35, 234, 200, 48, 'Påminnelse via SMS', '5 poäng'),
        po: person(265, 60, 'Sara', 'PO', 'po'),
        dev: person(265, 250, 'Sofie', 'Developer')
      }
    },
    { title: '1. Varför? Sprintmålet',
      text: '<p>Först: varför är den här sprinten värdefull? Svaret blir <b>sprintmålet</b>, en mening som alla kan styra efter.</p>',
      set: {
        po: { cls:'person po talk' }, say: say(232, 4, 142, 'Boende ska kunna\nboka själva.'),
        goal: item(375, 50, 230, 56, 'iface', 'Sprintmål', 'boende bokar och avbokar')
      }
    },
    { title: '2. Vad? Välj så mycket ni hinner',
      text: '<p>Developers brukar klara runt <b>8 poäng</b> per sprint. 3 + 3 + 1 = 7 får plats.</p><p>SMS (5) skulle ge 12, så det får vänta.</p>',
      set: {
        po: { cls:'person po' }, dev: { cls:'person talk' },
        login: { x:375, y:116, w:230, cls:'sticky blue' },
        book: { x:375, y:170, w:230, cls:'sticky blue' },
        cancel: { x:375, y:224, w:230, cls:'sticky blue' },
        sms: left(0),
        info: note(35, 320, 200, '7 av 8 poäng'),
        say: say(190, 190, 150, 'Sju poäng\nklarar vi.')
      }
    },
    { title: '3. Hur? Bryt ner i uppgifter',
      text: '<p>Developers delar upp arbetet i små uppgifter, gärna så små att de blir klara på en dag.</p>',
      set: {
        t1: sticky(373, 290, 55, 40, 'DB', '', 'tiny'),
        t2: sticky(433, 290, 55, 40, 'API', '', 'tiny'),
        t3: sticky(493, 290, 55, 40, 'Skärm', '', 'tiny'),
        t4: sticky(553, 290, 55, 40, 'Test', '', 'tiny')
      }
    },
    { title: 'Det här löste vi',
      text: '<p>Sprint Backlog = <b>sprintmål</b> (varför) + <b>valda kort</b> (vad) + <b>plan</b> (hur).</p>',
      tip: '<b>Proffsens tips:</b> Mötet får ta högst 8 timmar för en månadslång sprint, och är oftast kortare för kortare sprintar. Välj hellre lite för lite och hämta mer.',
      set: { dev: { cls:'person' } }
    }
  ]
};

/* ============ SPRINT ============ */
const SPRINT = {
  id: 'sprint', name: 'Sprint',
  blurb: '<b>Sprinten:</b> en fast tidsperiod, högst en månad, där idéer blir till något som fungerar. Allt annat i Scrum händer inuti den.',
  elements: ['frame','plan','work','review','retro','walker','inc','boende','po','say','info'],
  steps: [
    { title: 'Fast längd',
      text: '<p>Vårt team kör <b>två veckor</b>. Längden ändras inte för att jobbet inte blev klart. Det som inte hinns med går tillbaka till backloggen.</p>',
      set: {
        frame: lane(15, 80, 610, 130, 'Sprint 1 (2 veckor)'),
        plan: item(20, 120, 112, 66, 'iface', 'Planering', 'dag 1'),
        work: item(142, 120, 254, 66, 'box', 'Bygga + Daily', 'varje dag'),
        review: item(408, 120, 96, 66, 'box', 'Review', 'sista dagen'),
        retro: item(516, 120, 96, 66, 'box', 'Retro', 'sist av allt'),
        walker: person(36, 220, 'Teamet')
      }
    },
    { title: 'Planering',
      text: '<p>Sprinten börjar direkt med planeringen: sprintmål, valda kort och en plan.</p>',
      set: { plan: { cls:'hero' }, walker: { cls:'person talk' } }
    },
    { title: 'Bygga, en dag i taget',
      text: '<p>Teamet bygger, testar och synkar i en kort <b>Daily Scrum</b> varje dag. Produkten växer bit för bit.</p>',
      set: {
        plan: { cls:'iface' }, work: { cls:'hero' }, walker: { x:225 },
        inc: item(160, 340, 140, 44, 'note', 'Inkrement')
      },
      after: { inc: { w:260 } },
      msg: { a:'work', b:'inc', out:'+ Boka' }
    },
    { title: 'Någon vill lägga till något',
      text: '<p>Nya idéer är välkomna, men de får inte <b>äventyra sprintmålet</b>. De hamnar i Product Backlog.</p><p>Omfånget kan förhandlas med PO när ni lär er mer.</p>',
      set: {
        boende: person(535, 255, 'Boende', 'intressent', 'guest'),
        po: person(435, 255, 'Sara', 'PO', 'po'),
        say: say(455, 200, 175, 'Kan ni slänga in\nen chatt också?'),
        inc: { w:260 }
      },
      msg: { a:'boende', b:'po', out:'chatt', delay:900 },
      after: { info: note(180, 20, 280, 'Chatten → Product Backlog') }
    },
    { title: 'Review',
      text: '<p>Teamet visar det som blivit klart och pratar med intressenterna om vad som ska hända härnäst.</p>',
      set: { boende: { o:0 }, po: { o:0 }, info: { o:0 }, work: { cls:'box' }, review: { cls:'hero' }, walker: { x:416 }, inc: { w:340 } }
    },
    { title: 'Retro',
      text: '<p>Sist tittar teamet på <b>sig själva</b>: vad ska vi göra bättre nästa sprint?</p>',
      set: { review: { cls:'box' }, retro: { cls:'hero' }, walker: { x:524 } }
    },
    { title: 'Nästa sprint börjar direkt',
      text: '<p>Det finns inget mellanrum. Sprint 2 startar när sprint 1 slutar, och tar med sig lärdomarna.</p>',
      set: { frame: { t:'Sprint 2 (2 veckor)' }, retro: { cls:'box' }, plan: { cls:'hero' }, walker: { x:36 } },
      msg: { a:'retro', b:'plan', out:'lärdomar', dur:1600 }
    },
    { title: 'Det här löste vi',
      text: '<p>Korta, jämna varv ger <b>återkoppling ofta</b>. Har ni byggt fel märks det efter två veckor, inte efter ett halvår.</p>',
      tip: '<b>Proffsens tips:</b> Bara Product Owner kan avbryta en sprint, och bara om sprintmålet blivit meningslöst.',
      set: { walker: { cls:'person' } }
    }
  ]
};

/* ============ DAILY SCRUM (STANDUP) ============ */
const DAILY = {
  id: 'daily', name: 'Daily',
  blurb: '<b>Daily Scrum (standup):</b> 15 minuter varje dag där Developers kollar läget mot sprintmålet och planerar dagen.',
  elements: ['todo','doing','done','c1','c2','c3','sm','sofie','kim','alex','say','info'],
  steps: [
    { title: 'Samma tid, samma plats',
      text: '<p>Developers samlas vid tavlan. Många står upp, därav namnet <i>standup</i>, och det hjälper till att hålla det kort.</p>',
      set: {
        todo: lane(110, 10, 135, 155, 'Att göra'),
        doing: lane(255, 10, 135, 155, 'Pågår'),
        done: lane(400, 10, 135, 155, 'Klart'),
        c1: sticky(265, 45, 115, 34, 'Boka-skärm', '', 'blue'),
        c2: sticky(265, 85, 115, 34, 'Inloggning', '', 'blue'),
        c3: sticky(120, 45, 115, 34, 'Avboka', '', 'blue'),
        sm: person(30, 270, 'Omar', 'Scrum Master', 'sm'),
        sofie: person(180, 270, 'Sofie', 'Developer'),
        kim: person(320, 270, 'Kim', 'Developer'),
        alex: person(460, 270, 'Alex', 'Developer')
      }
    },
    { title: 'Sofie: snart klar',
      text: '<p>Sofie berättar vad som händer med målet. Kortet flyttas när det faktiskt är klart.</p>',
      set: { sofie: { cls:'person talk' }, say: say(130, 205, 190, 'Boka-skärmen är testad.\nDen är klar.') },
      after: { c1: { x:410, cls:'sticky ok' } },
      msg: { a:'sofie', b:'done', out:'klar ✓' }
    },
    { title: 'Kim: sitter fast',
      text: '<p>Det viktigaste som kan sägas på en Daily: <b>jag sitter fast</b>. Det är ingen skam, det är information teamet behöver.</p>',
      set: { sofie: { cls:'person' }, kim: { cls:'person talk' }, c2: { cls:'sticky bad' }, say: say(270, 205, 190, 'Inloggningen strular.\nJag kommer inte vidare.') }
    },
    { title: 'Alex: jag hjälper till',
      text: '<p>Teamet <b>planerar om</b>. Det är poängen med mötet, inte att rapportera.</p>',
      set: { kim: { cls:'person' }, alex: { cls:'person talk' }, say: say(420, 205, 190, 'Jag har gjort det förut.\nVi tar det efteråt!') },
      arrows: [ { a:'alex', b:'kim', color:'ok' } ]
    },
    { title: 'Inte en rapport till chefen',
      text: '<p>Om alla vänder sig till Scrum Master blir det statusmöte. Developers pratar med <b>varandra</b>.</p>',
      set: { alex: { cls:'person' }, sm: { cls:'person sm talk' }, say: say(10, 205, 160, 'Prata med varandra,\ninte med mig.') }
    },
    { title: 'Efter mötet löser de problemet',
      text: '<p>Långa diskussioner tas <b>efter</b> Dailyn, bara med dem som behövs.</p>',
      set: { sm: { cls:'person sm' }, alex: { x:400 }, kim: { cls:'person talk' }, c2: { cls:'sticky blue' }, info: note(250, 205, 200, 'Parprogrammering') }
    },
    { title: 'Det här löste vi',
      text: '<p>15 minuter per dag gör att ingen sitter ensam med ett problem i en vecka.</p>',
      tip: '<b>Proffsens tips:</b> De klassiska frågorna <i>vad gjorde jag igår, vad gör jag idag, vad hindrar mig</i> är en hjälp, inget krav. De togs bort ur Scrum Guide 2020.',
      set: { kim: { cls:'person' }, info: { o:0 } }
    }
  ]
};

/* ============ SPRINT REVIEW ============ */
const REVIEW = {
  id: 'review', name: 'Review',
  blurb: '<b>Sprint Review:</b> teamet och intressenterna tittar på det som blivit klart och bestämmer tillsammans vad som är klokt härnäst.',
  elements: ['screen','sofie','po','boende','vakt','backlog','f1','f2','sms','say'],
  steps: [
    { title: 'Visa något som fungerar',
      text: '<p>Sofie visar bokningen på riktigt, i appen. Inte en presentation <i>om</i> bokningen.</p>',
      set: {
        screen: item(200, 20, 240, 130, 'hero', 'Demo', '✓ Logga in\n✓ Boka tid\n✓ Avboka'),
        sofie: person(110, 60, 'Sofie', 'Developer'),
        po: person(15, 60, 'Sara', 'PO', 'po'),
        boende: person(455, 60, 'Boende', 'intressent', 'guest'),
        vakt: person(545, 60, 'Vaktis', 'intressent', 'guest'),
        backlog: lane(160, 270, 320, 120, 'Product Backlog')
      }
    },
    { title: 'Intressenterna provar',
      text: '<p>När någon får klicka själv kommer frågor som ingen tänkt på.</p>',
      set: { boende: { cls:'person guest talk' }, say: say(400, 170, 200, 'Kan man se vem som\nhar tiden efter mig?') },
      msg: { a:'boende', b:'backlog', out:'idé', delay:600 },
      after: { f1: sticky(175, 300, 140, 40, 'Visa nästa bokare') }
    },
    { title: 'Mer återkoppling',
      text: '<p>Vaktmästaren ser ett behov som teamet helt har missat.</p>',
      set: {
        boende: { cls:'person guest' }, vakt: { cls:'person guest talk' },
        f1: sticky(175, 300, 140, 40, 'Visa nästa bokare'),
        say: say(420, 170, 200, 'Jag måste kunna spärra\ntider vid service.')
      },
      msg: { a:'vakt', b:'backlog', out:'behov', delay:600 },
      after: { f2: sticky(325, 300, 140, 40, 'Spärra tider') }
    },
    { title: 'Inte klart visas inte som klart',
      text: '<p>SMS-påminnelsen blev inte färdig. Den räknas inte som levererad, utan går <b>tillbaka till backloggen</b>.</p>',
      set: {
        vakt: { cls:'person guest' }, po: { cls:'person po talk' },
        f2: sticky(325, 300, 140, 40, 'Spärra tider'),
        say: say(10, 5, 180, 'SMS är inte klart.\nVi tar det senare.'),
        sms: sticky(250, 345, 140, 36, 'SMS-påminnelse', '', 'bad')
      }
    },
    { title: 'Det här löste vi',
      text: '<p>Review ger <b>ny kunskap</b>, och Product Backlog anpassas efter den.</p>',
      tip: '<b>Proffsens tips:</b> Review är ett arbetsmöte, inte en uppvisning eller en godkännandestämpel. Högst 4 timmar för en månadslång sprint.',
      set: { po: { cls:'person po' } }
    }
  ]
};

/* ============ RETROSPECTIVE ============ */
const RETRO = {
  id: 'retro', name: 'Retro',
  blurb: '<b>Sprint Retrospective:</b> teamet tittar på hur sprinten gick och väljer en förbättring att göra på riktigt.',
  elements: ['keep','stop','tryit','s1','s2','s3','s4','sm','sofie','kim','alex','say','info'],
  steps: [
    { title: 'Hur jobbade vi?',
      text: '<p>Review handlade om <b>produkten</b>. Retron handlar om <b>samarbetet</b>.</p>',
      set: {
        keep: lane(20, 15, 195, 170, 'Behåll'),
        stop: lane(222, 15, 195, 170, 'Sluta med'),
        tryit: lane(424, 15, 195, 170, 'Testa'),
        sm: person(30, 270, 'Omar', 'Scrum Master', 'sm'),
        sofie: person(180, 270, 'Sofie', 'Developer'),
        kim: person(320, 270, 'Kim', 'Developer'),
        alex: person(470, 270, 'Alex', 'Developer')
      }
    },
    { title: 'Behåll det som fungerar',
      text: '<p>Börja med det som gick bra, så det inte försvinner av misstag.</p>',
      set: {
        sofie: { cls:'person talk' }, say: say(140, 215, 170, 'Parprogrammeringen\nvar guld!'),
        s1: sticky(35, 50, 165, 40, 'Parprogrammering', '', 'ok')
      }
    },
    { title: 'Sluta med det som skaver',
      text: '<p>Prata om <b>hur vi jobbar</b>, inte om vem som gjorde fel. Trygghet är det som får folk att säga som det är.</p>',
      set: {
        sofie: { cls:'person' }, kim: { cls:'person talk' }, say: say(280, 215, 170, 'Stora PR:ar som\ningen hinner granska.'),
        s2: sticky(237, 50, 165, 40, 'Jättestora PR:ar', '', 'bad')
      }
    },
    { title: 'Förslag att testa',
      text: '<p>Idéer är billiga här. Välj sedan en.</p>',
      set: {
        kim: { cls:'person' }, alex: { cls:'person talk' }, say: say(420, 215, 180, 'En PR per kort,\nmax en dags jobb.'),
        s3: sticky(439, 50, 165, 40, 'Små PR:ar'),
        s4: sticky(439, 100, 165, 40, 'Mob programming')
      }
    },
    { title: 'Välj EN sak',
      text: '<p>Tio förbättringar blir noll förbättringar. Teamet röstar och tar <b>en</b> in i nästa sprint.</p>',
      set: {
        alex: { cls:'person' }, sm: { cls:'person sm talk' }, say: say(10, 215, 160, 'Vilken gör störst\nskillnad?'),
        s3: { cls:'sticky ok', s:'3 röster' }, s4: { s:'1 röst' }
      },
      after: { info: note(220, 200, 220, 'Nästa sprint: små PR:ar ✓') },
      msg: { a:'s3', b:'kim', out:'vi kör!', delay:600 }
    },
    { title: 'Det här löste vi',
      text: '<p>Små förbättringar varje sprint ger stor skillnad över en termin.</p>',
      tip: '<b>Proffsens tips:</b> Börja nästa retro med att följa upp förra förbättringen. Annars slutar folk föreslå saker.',
      set: { sm: { cls:'person sm' }, info: note(220, 200, 220, 'Nästa sprint: små PR:ar ✓') }
    }
  ]
};

/* ============ DEFINITION OF DONE ============ */
const check = (i, t) => item(200, 30 + i * 62, 230, 48, 'box', t);

const DONE = {
  id: 'done', name: 'Definition of Done',
  blurb: '<b>Definition of Done:</b> teamets gemensamma checklista för vad ”klart” betyder. Det som klarar den blir en del av inkrementet.',
  elements: ['d1','d2','d3','d4','card','sms','inc','sofie','say','info'],
  steps: [
    { title: '”Klar” enligt vem?',
      text: '<p>”Den funkar på min dator” kan betyda nästan vad som helst. Utan gemensam definition bråkar man om det i efterhand.</p>',
      set: {
        card: sticky(20, 60, 140, 48, 'Boka tvättid', '', 'blue'),
        sofie: person(50, 195, 'Sofie', 'Developer'),
        say: say(15, 135, 170, 'Klar! Den funkar\npå min dator.')
      }
    },
    { title: 'Skriv ner vad klart betyder',
      text: '<p>Teamet bestämmer en checklista som gäller <b>alla</b> kort.</p>',
      set: {
        d1: check(0, '☐ Kodgranskad'), d2: check(1, '☐ Tester gröna'),
        d3: check(2, '☐ Dokumenterad'), d4: check(3, '☐ Körs i testmiljö'),
        inc: lane(470, 30, 150, 240, 'Inkrement')
      }
    },
    { title: 'Granskning och tester',
      text: '<p>Kortet går igenom punkterna. En kollega granskar och testerna körs.</p>',
      set: { d1: { cls:'ok', t:'☑ Kodgranskad' }, d2: { cls:'ok', t:'☑ Tester gröna' } },
      msg: { a:'card', b:'d2', out:'kontroll' }
    },
    { title: 'Alla bockar: in i inkrementet',
      text: '<p>Nu är den <b>klar på riktigt</b> och kan levereras. Inkrementet är allt fungerande som byggts hittills.</p>',
      set: {
        d3: { cls:'ok', t:'☑ Dokumenterad' }, d4: { cls:'ok', t:'☑ Körs i testmiljö' },
        card: { x:480, y:70, w:130, cls:'sticky ok' }
      }
    },
    { title: 'Nästan klar är inte klar',
      text: '<p>SMS-påminnelsen har röda tester. Den får <b>inte</b> in i inkrementet, och går tillbaka till Product Backlog.</p>',
      set: {
        sms: sticky(20, 60, 140, 48, 'SMS-påminnelse', '', 'bad'),
        d2: { cls:'bad', t:'☒ Tester röda' }, d3: { cls:'box', t:'☐ Dokumenterad' }, d4: { cls:'box', t:'☐ Körs i testmiljö' }
      },
      msg: { a:'sms', b:'d2', out:'kontroll' },
      after: { sms: { y:320 }, info: note(180, 322, 250, 'Tillbaka till backloggen', 'bad') }
    },
    { title: 'Det här löste vi',
      text: '<p>Definition of Done skyddar kvaliteten även när det är bråttom.</p>',
      tip: '<b>Proffsens tips:</b> Börja med en kort lista ni faktiskt följer. Skärp den i retron när ni blivit bättre.',
      set: { sms: { y:320 } }
    }
  ]
};

/* ============ KANBAN ============ */
const col = i => 15 + i * 156;
const row = j => 46 + j * 38;
const card = (c, r, t, tone = 'blue') => sticky(col(c) + 8, row(r), 124, 32, t, '', tone);
const to = (c, r) => ({ x:col(c) + 8, y:row(r), r:0 });

const KANBAN = {
  id: 'kanban', name: 'Kanban', prompt: '# Littles lag',
  blurb: '<b>Kanban:</b> gör arbetet synligt, begränsa hur mycket som pågår samtidigt och få saker att flyta till klart.',
  elements: ['todo','doing','test','done','a','b','c','d','e','f','sofie','kim','alex','say','info'],
  steps: [
    { title: 'Tavlan gör arbetet synligt',
      text: '<p>Varje kort är en uppgift, varje kolumn ett steg. Korten rör sig från vänster till höger.</p>',
      set: {
        todo: lane(col(0), 15, 140, 222, 'Att göra'), doing: lane(col(1), 15, 140, 222, 'Pågår'),
        test: lane(col(2), 15, 140, 222, 'Test'), done: lane(col(3), 15, 140, 222, 'Klart'),
        a: card(0, 0, 'Logga in'), b: card(0, 1, 'Boka'), c: card(0, 2, 'Avboka'),
        d: card(0, 3, 'SMS'), e: card(0, 4, 'Mörkt tema'),
        sofie: person(130, 290, 'Sofie'), kim: person(280, 290, 'Kim'), alex: person(430, 290, 'Alex')
      }
    },
    { title: 'Allt påbörjat, inget klart',
      text: '<p>Alla börjar på flera saker. Det <i>känns</i> produktivt, men inget når fram till Klart.</p>',
      set: {
        a: { ...to(1, 0), r:-3 }, b: { ...to(1, 1), r:2 }, c: { ...to(1, 2), r:-2 },
        d: { ...to(1, 3), r:3 }, e: { ...to(1, 4), r:-1 },
        doing: { cls:'lane bad' }, say: say(235, 238, 170, 'Jag har tre saker\nigång samtidigt …')
      }
    },
    { title: 'WIP-gräns: begränsa det pågående',
      text: '<p><b>WIP</b> betyder <i>work in progress</i>. Vi säger högst <b>2</b> kort i Pågår och <b>1</b> i Test.</p>',
      set: {
        doing: { cls:'lane', t:'Pågår (max 2)' }, test: { t:'Test (max 1)' },
        a: to(1, 0), b: to(1, 1), c: to(0, 0), d: to(0, 1), e: to(0, 2)
      }
    },
    { title: 'Dra, tryck inte',
      text: '<p>Ett nytt kort hämtas först när det finns <b>ledig plats</b>. Det kallas ett <i>pull-system</i>.</p>',
      set: { a: to(2, 0), kim: { cls:'person talk' }, say: say(235, 238, 170, 'Plats ledig!\nJag hämtar Avboka.') },
      after: { c: to(1, 0), d: to(0, 0), e: to(0, 1) },
      msg: { a:'kim', b:'doing', out:'drar' }
    },
    { title: 'Stopp i Test: hjälp till där',
      text: '<p>Test är full, så Boka kan inte flyttas dit. Starta inte något nytt, <b>hjälp till att få klart</b>.</p>',
      set: {
        c: to(1, 0), d: to(0, 0), e: to(0, 1), kim: { cls:'person' },
        test: { cls:'lane bad' }, sofie: { x:390, cls:'person talk' }, alex: { x:500 },
        say: say(345, 238, 170, 'Jag hjälper till\natt testa.')
      },
      after: { a: to(3, 0), test: { cls:'lane' } },
      msg: { a:'sofie', b:'test', out:'testar' }
    },
    { title: 'Matten: Littles lag',
      text: '<p><b>Ledtid = pågående arbete ÷ genomflöde.</b> Teamet får klart 2 kort per dag.</p><p>Halverar ni antalet pågående kort så halveras väntetiden, utan att någon jobbar snabbare.</p>',
      set: { a: to(3, 0), b: to(2, 0), sofie: { x:130, cls:'person' }, alex: { x:430 }, info: note(190, 240, 260, 'ledtid = WIP ÷ genomflöde') },
      lines: ['6 kort pågår / 2 kort per dag = 3 dagar', '3 kort pågår / 2 kort per dag = 1,5 dagar']
    },
    { title: 'Det här löste vi',
      text: '<p><b>Sluta starta, börja avsluta.</b> Kanban har inga sprintar eller bestämda roller, och kan användas ensamt eller tillsammans med Scrum.</p>',
      tip: '<b>Proffsens tips:</b> Börja med hur ni jobbar idag. Rita upp det, sätt en generös WIP-gräns och skruva ner den efterhand.',
      set: { info: { o:0 } },
      keepOut: true
    }
  ]
};

const PATTERNS = [TEAM, BACKLOG, PLANNING, SPRINT, DAILY, REVIEW, RETRO, DONE, KANBAN];
