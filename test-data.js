/* Content for the testing guide. Green/red outcomes were verified with real xUnit tests. */

const box = (x, y, w, h, cls, t, s = '') => ({ x, y, w, h, o:1, cls, t, s });

/* ============ [Theory] AND LISTS ============ */
const fact = (i, t) => box(20, 30 + i * 62, 230, 46, 'chunk', t);
const row = (i, t, cls = 'chunk') => box(20, 100 + i * 60, 230, 46, cls, t);

const THEORY = {
  id: 'theory', name: '[Theory] och listor', prompt: '$ dotnet test',
  blurb: '<b>[Theory]:</b> ett test, många värden. Testet skrivs en gång och körs en gång för varje rad <code>[InlineData]</code>.',
  elements: ['theory','r0','r1','r2','r3','code','note'],
  steps: [
    { title: 'Fyra tester som nästan är likadana',
      text: '<p>Vem får köra släden? Man måste ha fyllt 18. Här testas fyra åldrar med fyra nästan identiska tester.</p>',
      code: `[Fact]
void Age5_MayNotDrive()
    => Assert.False(MayDrive(5));

[Fact]
void Age17_MayNotDrive()
    => Assert.False(MayDrive(17));

[Fact]
void Age18_MayDrive()
    => Assert.True(MayDrive(18));

// ... och en till för 40`,
      set: {
        r0: fact(0, 'Age5_MayNotDrive'), r1: fact(1, 'Age17_MayNotDrive'),
        r2: fact(2, 'Age18_MayDrive'), r3: fact(3, 'Age40_MayDrive'),
        code: box(430, 140, 190, 90, 'hero', 'MayDrive', 'age >= 18')
      }
    },
    { title: 'Vad skiljer dem åt?',
      text: '<p>Bara två saker: <b>värdet in</b> och <b>svaret vi väntar</b>. Resten är kopierat.</p>',
      code: `Assert.False(MayDrive(5));
Assert.False(MayDrive(17));
Assert.True (MayDrive(18));
Assert.True (MayDrive(40));
//     ^ svaret        ^ värdet`,
      hl: [1, 4],
      set: { r0: { t:'5  → false' }, r1: { t:'17 → false' }, r2: { t:'18 → true' }, r3: { t:'40 → true' } }
    },
    { title: '[Theory] med parametrar',
      text: '<p>Skriv testet <b>en</b> gång och gör skillnaderna till parametrar.</p>',
      code: `[Theory]
void MayDrive_ChecksAge(int age, bool expected)
{
    var result = MayDrive(age);

    Assert.Equal(expected, result);
}`,
      hl: [1, 2],
      set: { theory: box(20, 20, 230, 58, 'iface', '[Theory]', 'age, expected'), r0: { y:100 }, r1: { y:160 }, r2: { y:220 }, r3: { y:280 } }
    },
    { title: '[InlineData]: en rad per fall',
      text: '<p>Varje rad skickar in sina värden i parametrarna, i samma ordning.</p><p>Ett nytt testfall är nu <b>en enda rad</b>.</p>',
      code: `[Theory]
[InlineData(5,  false)]
[InlineData(17, false)]
[InlineData(18, true)]
[InlineData(40, true)]
void MayDrive_ChecksAge(int age, bool expected)
{
    Assert.Equal(expected, MayDrive(age));
}`,
      hl: [2, 5],
      set: { r0: row(0, '(5,  false)'), r1: row(1, '(17, false)'), r2: row(2, '(18, true)'), r3: row(3, '(40, true)') }
    },
    { title: 'Raderna körs en och en',
      text: '<p>Testköraren räknar varje rad som ett <b>eget test</b>.</p>',
      code: `[Theory]
[InlineData(5,  false)]
[InlineData(17, false)]
[InlineData(18, true)]
[InlineData(40, true)]
void MayDrive_ChecksAge(int age, bool expected)`,
      covered: [2, 3, 4, 5],
      msgs: [
        { a:'r0', b:'code', out:'5', back:'false ✓' },
        { a:'r1', b:'code', out:'17', back:'false ✓', delay:900 },
        { a:'r2', b:'code', out:'18', back:'true ✓', delay:1800 },
        { a:'r3', b:'code', out:'40', back:'true ✓', delay:2700 }
      ],
      after: { r0: { cls:'note' }, r1: { cls:'note' }, r2: { cls:'note' }, r3: { cls:'note' } },
      lines: ['Passed: 4']
    },
    { title: 'En rad blir röd: du ser vilken',
      text: '<p>Någon skriver <code>&gt;</code> i stället för <code>&gt;=</code>. Bara raden med 18 faller, och utskriften visar exakt vilka värden det gällde.</p>',
      code: `// buggen
bool MayDrive(int age) => age > 18;`,
      missed: [2],
      set: { r0: { cls:'note' }, r1: { cls:'note' }, r2: { cls:'note bad' }, r3: { cls:'note' }, code: { cls:'bad', s:'age > 18' } },
      arrows: [ { a:'r2', b:'code', color:'bad' } ],
      lines: ['Failed: MayDrive_ChecksAge(age: 18, expected: True)', 'Failed: 1   Passed: 3']
    },
    { title: 'Listor går också bra',
      text: '<p>En array kan skickas med i <code>[InlineData]</code>. Ta alltid med <b>en tom</b> och <b>en med ett enda värde</b>.</p>',
      code: `[Theory]
[InlineData(new[] { 80, 90 }, 170)]
[InlineData(new[] { 100 },    100)]
[InlineData(new int[0],         0)]
void Total_SumsWeights(int[] weights, int expected)
{
    Assert.Equal(expected, Total(weights));
}`,
      hl: [2, 4],
      set: {
        theory: { s:'weights, expected' },
        r0: row(0, '{ 80, 90 } → 170'), r1: row(1, '{ 100 }    → 100'), r2: row(2, '{ }        → 0'),
        r3: { o:0 }, code: { cls:'hero', t:'Total', s:'summerar vikter' }
      },
      msgs: [
        { a:'r0', b:'code', out:'2 paket', back:'170 ✓' },
        { a:'r1', b:'code', out:'1 paket', back:'100 ✓', delay:900 },
        { a:'r2', b:'code', out:'0 paket', back:'0 ✓', delay:1800 }
      ],
      after: { r0: { cls:'note' }, r1: { cls:'note' }, r2: { cls:'note' } },
      lines: ['Passed: 3']
    },
    { title: 'Assert för listor',
      text: '<p>När metoden <i>returnerar</i> en lista finns det färdiga kontroller.</p>',
      code: `// samma innehåll i samma ordning
Assert.Equal(new[] { 1, 2 }, result);

Assert.Empty(result);        // inget i den
Assert.Single(result);       // exakt ett
Assert.Contains(2, result);  // finns med`,
      hl: [2, 6],
      set: { r0: row(0, 'Equal', 'weapon'), r1: row(1, 'Empty / Single', 'weapon'), r2: row(2, 'Contains', 'weapon'), theory: { o:0 }, code: { t:'result', s:'en lista' } }
    },
    { title: 'Det här löste vi',
      text: '<p><b>[Fact]</b> för ett enskilt påstående. <b>[Theory]</b> när samma påstående ska prövas med flera värden.</p>',
      tip: '<b>Proffsens tips:</b> Blandar du olika regler i samma Theory med en massa <code>if</code> i testet, dela upp den. Ett test ska säga en sak.',
      code: `// [Fact]       ett fall
// [Theory]     samma test, många värden
// [InlineData] en rad = ett testfall`
    }
  ]
};

/* ============ THE CHEAT AND THE SABOTEUR ============ */
const check = (i, t) => box(10 + i * 157, 20, 148, 42, 'sticky', t);
const cheatSays = t => box(5, 180, 180, 66, 'bubble', t);
const sabSays = t => box(455, 180, 180, 66, 'bubble', t);
const green = { cls:'sticky ok' };
const red = { cls:'sticky bad' };

const CHEAT = {
  id: 'cheat', name: 'Fuskaren och sabotören', prompt: '$ dotnet test',
  blurb: '<b>Håller testerna måttet?</b> <i>Fuskaren</i> gör testet grönt utan att lösa problemet. <i>Sabotören</i> förstör koden och ser om något test märker det.',
  elements: ['t0','t1','t2','t3','code','cheat','sab','say','note'],
  steps: [
    { title: 'Nissarnas lön: första testet',
      text: '<p>En nisse tjänar 100 kr i timmen. Vi skriver testet först, och det är rött eftersom metoden inte är byggd.</p>',
      code: `[Fact]
void TenHours_Pays1000()
    => Assert.Equal(1000, Pay(10));

int Pay(int hours)
    => throw new NotImplementedException();`,
      missed: [6],
      set: {
        t0: { ...check(0, 'Pay(10) → 1000'), ...red },
        code: box(220, 100, 200, 80, 'hero', 'Pay(hours)', 'inte byggd än')
      },
      arrows: [ { a:'t0', b:'code', color:'bad' } ],
      lines: ['Failed: 1']
    },
    { title: 'Fuskaren: return 1000',
      text: '<p>Testet vill ha 1000? Då får det 1000. <b>Grönt!</b> Men ingen nisse har fått rätt lön.</p>',
      code: `int Pay(int hours)
{
    return 1000;   // grönt!
}`,
      missed: [3],
      set: {
        cheat: box(55, 260, 80, 110, 'person', 'Fuskaren'),
        t0: green, code: { cls:'bad', s:'return 1000;' }, say: cheatSays('Testet är grönt.\nJag är klar!')
      },
      arrows: [ { a:'t0', b:'code', color:'ok' } ],
      msg: { a:'t0', b:'code', out:'10', back:'1000 ✓' },
      lines: ['Passed: 1']
    },
    { title: 'Ett test till: fuska igen',
      text: '<p>Vi lägger till 20 timmar. Fuskaren svarar med ännu ett <code>if</code>.</p>',
      code: `int Pay(int hours)
{
    if (hours == 10) return 1000;
    return 2000;   // grönt igen!
}`,
      missed: [3, 4],
      set: { t1: { ...check(1, 'Pay(20) → 2000'), ...green }, code: { s:'if 10 … else 2000' }, say: cheatSays('Två tester?\nTvå svar!') },
      lines: ['Passed: 2']
    },
    { title: 'Till slut är det lättare att vara ärlig',
      text: '<p>Med tillräckligt många olika värden blir den riktiga regeln den <b>enklaste</b> lösningen.</p>',
      code: `int Pay(int hours)
{
    return hours * 100;
}`,
      covered: [3],
      set: { code: { cls:'hero ok', s:'hours * 100' }, say: cheatSays('Okej då.\nJag räknar.') },
      lines: ['Passed: 2']
    },
    { title: 'Ny regel: övertid',
      text: '<p>Efter 40 timmar är timlönen 150 kr. Ett nytt test med 50 timmar: 4000 + 10 · 150 = <b>5500</b>.</p>',
      code: `int Pay(int hours)
{
    if (hours > 40)
        return 4000 + (hours - 40) * 150;

    return hours * 100;
}`,
      covered: [3, 4, 6],
      set: { cheat: { o:0 }, t2: { ...check(2, 'Pay(50) → 5500'), ...green }, code: { s:'övertid efter 40' } },
      lines: ['Passed: 3']
    },
    { title: 'Sabotören ändrar 150 till 100',
      text: '<p>Nu förstör vi koden med flit. Ett test blir rött. <b>Bra!</b> Det testet vaktar övertidslönen.</p>',
      code: `if (hours > 40)
    return 4000 + (hours - 40) * 100;`,
      missed: [2],
      set: {
        sab: box(505, 260, 80, 110, 'person', 'Sabotören'),
        t2: red, code: { cls:'bad', s:'* 100' }, say: sabSays('Märker någon\nom jag ändrar\nlönen?'),
        note: box(220, 320, 200, 44, 'note', 'Fångad! ✓')
      },
      arrows: [ { a:'t2', b:'code', color:'bad' } ],
      lines: ['Failed: 1   Passed: 2']
    },
    { title: 'Sabotören flyttar gränsen till 45',
      text: '<p>Alla tre testerna är <b>fortfarande gröna</b>, trots att nissar nu förlorar pengar mellan 41 och 45 timmar.</p><p>Sabotören hittade en lucka i testerna.</p>',
      code: `if (hours > 45)   // var 40
    return 4000 + (hours - 40) * 150;`,
      missed: [1],
      set: { t2: green, code: { s:'hours > 45' }, say: sabSays('Ingen märkte\nnågot. Hehe.'), note: { cls:'note bad', t:'Lucka i testerna!' } },
      lines: ['Passed: 3']
    },
    { title: 'Täpp till luckan',
      text: '<p>Testa precis över gränsen: 41 timmar ska ge <b>4150</b>. Med sabotaget blir svaret 4100, och testet slår larm.</p>',
      code: `[Fact]
void FirstOvertimeHour_Pays150()
    => Assert.Equal(4150, Pay(41));`,
      hl: [3, 3],
      set: { t3: { ...check(3, 'Pay(41) → 4150'), ...red }, say: sabSays('Nej! Påkommen.'), note: { cls:'note', t:'Fångad! ✓' } },
      msg: { a:'t3', b:'code', out:'41', back:'4100 ✗' },
      lines: ['Failed: 1   Passed: 3']
    },
    { title: 'Det här löste vi',
      text: '<p>Ett grönt test säger inte så mycket förrän du vet att det <b>kan bli rött</b>.</p>',
      tip: '<b>Proffsens tips:</b> Att sabotera automatiskt kallas <b>mutationstestning</b>. I .NET finns Stryker: <code>dotnet tool install -g dotnet-stryker</code>, och kör sedan <code>dotnet stryker</code> i testprojektet.',
      code: `// Mot fuskaren:  fler och olika värden
// Mot sabotören: testa vid gränserna`,
      set: { t3: green, code: { cls:'hero ok', s:'övertid efter 40' }, sab: { o:0 }, note: { o:0 } },
      lines: ['Passed: 4']
    }
  ]
};

/* ============ BOUNDARIES AND EMPTY LISTS ============ */
const age = (x, value, answer, cls = 'box') => box(x, 150, 80, 60, cls, value, answer);
const list = (i, t) => box(30, 100 + i * 80, 210, 52, 'chunk', t);
const result = (i, t, cls = 'note') => box(450, 100 + i * 80, 160, 52, cls, t);

const EDGES = {
  id: 'edges', name: 'Gränser och tomma listor', prompt: '$ dotnet test',
  blurb: '<b>Kantfall:</b> buggar gömmer sig där något tar slut eller byter: vid gränsen, vid noll och i den tomma listan.',
  elements: ['rule','a','b','c','d','e','l0','l1','l2','o0','o1','o2','note'],
  steps: [
    { title: 'Tester mitt i fältet',
      text: '<p>Man får köra släden från 18. Vi testar 10 och 30. Båda går igenom.</p>',
      code: `[InlineData(10, false)]
[InlineData(30, true)]

bool MayDrive(int age) => age >= 18;`,
      covered: [1, 2],
      set: {
        rule: box(180, 20, 280, 60, 'hero', 'MayDrive', 'age >= 18'),
        a: age(40, '10', 'nej ✓', 'ok'), e: age(520, '30', 'ja ✓', 'ok')
      },
      lines: ['Passed: 2']
    },
    { title: 'En bugg smyger sig in',
      text: '<p><code>&gt;=</code> blir <code>&gt;</code>. Båda testerna är <b>fortfarande gröna</b>. De ligger för långt från gränsen för att märka något.</p>',
      code: `bool MayDrive(int age) => age > 18;`,
      missed: [1],
      set: { rule: { cls:'hero bad', s:'age > 18' }, note: box(210, 300, 220, 44, 'note bad', 'grönt, men fel!') },
      lines: ['Passed: 2']
    },
    { title: 'Testa på, under och över',
      text: '<p>Tre värden runt gränsen: <b>17, 18 och 19</b>. Nu avslöjas buggen direkt.</p>',
      code: `[InlineData(17, false)]   // strax under
[InlineData(18, true)]    // på gränsen
[InlineData(19, true)]    // strax över`,
      missed: [2], covered: [1, 3],
      set: {
        b: age(170, '17', 'nej ✓', 'ok'), c: age(280, '18', 'nej ✗', 'bad'), d: age(390, '19', 'ja ✓', 'ok'),
        note: { t:'18 avslöjar buggen' }
      },
      arrows: [ { a:'rule', b:'c', color:'bad' } ],
      lines: ['Failed: 1   Passed: 4']
    },
    { title: 'Två gränser: fyra värden',
      text: '<p>Säg att man måste vara mellan 18 och 70. Då finns två kanter, och båda ska prövas från båda sidor.</p>',
      code: `bool MayDrive(int age)
    => age >= 18 && age <= 70;

[InlineData(17, false)]
[InlineData(18, true)]
[InlineData(70, true)]
[InlineData(71, false)]`,
      covered: [4, 5, 6, 7],
      set: {
        rule: { cls:'hero ok', s:'18 till och med 70' }, a: { o:0 }, e: { o:0 },
        b: age(90, '17', 'nej ✓', 'ok'), c: age(190, '18', 'ja ✓', 'ok'),
        d: age(370, '70', 'ja ✓', 'ok'), e: age(470, '71', 'nej ✓', 'ok'),
        note: { cls:'note', t:'alla kanter vaktade ✓' }
      },
      lines: ['Passed: 4']
    },
    { title: 'Den tomma listan',
      text: '<p>Vilket paket är tyngst? Det fungerar fint, tills listan är <b>tom</b>. Då kastar <code>Max()</code> ett undantag för en <code>int</code>-lista.</p>',
      code: `int Heaviest(int[] weights)
    => weights.Max();

Heaviest(new int[0]);
// InvalidOperationException`,
      missed: [4, 5],
      set: {
        rule: { cls:'hero bad', t:'Heaviest', s:'weights.Max()' },
        b: { o:0 }, c: { o:0 }, d: { o:0 }, e: { o:0 }, note: { o:0 },
        l0: list(0, '{ 80, 90, 70 }'), l1: list(1, '{ 80 }'), l2: list(2, '{ }'),
        o0: result(0, '90 ✓'), o1: result(1, '80 ✓'), o2: result(2, 'KRASCH', 'note bad')
      },
      arrows: [ { a:'l0', b:'o0' }, { a:'l1', b:'o1' }, { a:'l2', b:'o2', color:'bad' } ],
      lines: ['System.InvalidOperationException:', 'Sequence contains no elements']
    },
    { title: 'Bestäm, testa, bygg',
      text: '<p>Vad <i>ska</i> hända med en tom lista? Det är ett <b>beslut</b>, inte en teknisk detalj. Här säger vi 0, skriver testet och bygger sedan.</p>',
      code: `[Fact]
void Heaviest_EmptyList_IsZero()
    => Assert.Equal(0, Heaviest([]));

int Heaviest(int[] weights)
    => weights.DefaultIfEmpty(0).Max();`,
      covered: [3, 6],
      set: { rule: { cls:'hero ok', s:'DefaultIfEmpty(0).Max()' }, o2: result(2, '0 ✓') },
      arrows: [ { a:'l0', b:'o0' }, { a:'l1', b:'o1' }, { a:'l2', b:'o2', color:'ok' } ],
      lines: ['Passed: 3']
    },
    { title: 'Det här löste vi',
      text: '<p>Fråga alltid: <b>var tar det slut?</b> Gränsen, noll, tom, en enda, och väldigt många.</p>',
      tip: '<b>Proffsens tips:</b> Gå igenom listan innan du säger att du är klar: <i>tom, ett värde, flera, dubbletter, negativa tal och null</i>. Alla behövs inte alltid, men du ska ha tagit ställning.',
      code: `// gräns:  under, på, över
// lista:  tom, en, många`,
      arrows: [ { a:'l0', b:'o0' }, { a:'l1', b:'o1' }, { a:'l2', b:'o2', color:'ok' } ]
    }
  ]
};

const PATTERNS = [THEORY, CHEAT, EDGES];
