/* Content for the C# fundamentals guide. Behaviour was verified by running it on .NET 10. */

const box = (x, y, w, h, cls, t, s = '') => ({ x, y, w, h, o:1, cls, t, s });
const lane = (x, y, w, h, t) => box(x, y, w, h, 'lane', t);

/* ============ VALUES AND REFERENCES ============ */
const mine = (t, s) => box(30, 100, 140, 56, 'sticky blue', t, s);
const theirs = (t, s) => box(470, 100, 140, 56, 'sticky', t, s);
const house = (y, t, s) => box(230, y, 180, 80, 'hero', t, s);

const VALUES = {
  id: 'values', name: 'Värden och referenser',
  blurb: '<b>Vad får metoden?</b> Alltid en <i>kopia</i>. För en <code>int</code> är det en kopia av talet, för en klass en kopia av <b>adresslappen</b>.',
  elements: ['left','right','a','b','h1','h2','note'],
  steps: [
    { title: 'En int kopieras',
      text: '<p>Metoden får en egen kopia av talet. Ändrar den kopian händer ingenting hos anroparen.</p>',
      code: `void Grow(int x) => x++;

int age = 10;
Grow(age);

Console.WriteLine(age);`,
      hl: [1, 4],
      set: {
        left: lane(10, 20, 180, 360, 'Anroparen'), right: lane(450, 20, 180, 360, 'Metoden'),
        a: mine('age', '10'), b: theirs('x (kopia)', '10')
      },
      msg: { a:'a', b:'b', out:'10' },
      after: { b: { s:'11' } },
      lines: ['10']
    },
    { title: 'En klass: variabeln är en adresslapp',
      text: '<p><code>bag</code> innehåller inte själva objektet, utan <b>var det finns</b>. Inuti objektet ligger en array.</p>',
      code: `class Bag
{
    public int[] Numbers = [1, 2, 3];
}

var bag = new Bag();`,
      hl: [6, 6],
      set: { a: { t:'bag', s:'adresslapp' }, b: { o:0 }, h1: house(88, 'Bag', 'Numbers: [1, 2, 3]') },
      arrows: [ { a:'a', b:'h1' } ]
    },
    { title: 'Lappen kopieras, huset gör det inte',
      text: '<p>Metoden får en <b>egen lapp med samma adress</b>. Nu pekar två variabler på ett och samma objekt.</p>',
      code: `void Change(Bag b)
{
    // b pekar på samma Bag som bag
}

Change(bag);`,
      hl: [1, 6],
      set: { b: theirs('b', 'kopia av lappen') },
      arrows: [ { a:'a', b:'h1' }, { a:'b', b:'h1' } ]
    },
    { title: 'Möblera om: det syns utanför',
      text: '<p>Ändrar metoden något <b>inuti</b> objektet ser anroparen det också. Det gäller arrayen i klassen.</p>',
      code: `void Change(Bag b)
{
    b.Numbers[0] = 99;
}

Change(bag);
Console.WriteLine(bag.Numbers[0]);`,
      hl: [3, 3],
      arrows: [ { a:'a', b:'h1' }, { a:'b', b:'h1' } ],
      msg: { a:'b', b:'h1', out:'[0] = 99' },
      after: { h1: { s:'Numbers: [99, 2, 3]' } },
      lines: ['99']
    },
    { title: 'Ny adress på lappen: syns inte',
      text: '<p>Skriver metoden en ny adress på <i>sin</i> lapp pekar anroparens lapp fortfarande på det gamla huset.</p>',
      code: `void Change(Bag b)
{
    b = new Bag();   // bara b flyttar
}

Change(bag);
Console.WriteLine(bag.Numbers[0]);`,
      hl: [3, 3],
      set: { h2: house(260, 'ny Bag', 'Numbers: [1, 2, 3]') },
      arrows: [ { a:'a', b:'h1' }, { a:'b', b:'h2' } ],
      lines: ['99']
    },
    { title: 'ref: metoden får originallappen',
      text: '<p>Med <code>ref</code> arbetar metoden direkt på anroparens variabel. Nu flyttar <code>bag</code> också.</p><p><code>ref</code> måste skrivas på <b>båda</b> ställena, så ingen blir överraskad.</p>',
      code: `void Replace(ref Bag b) => b = new Bag();

Replace(ref bag);
Console.WriteLine(bag.Numbers[0]);`,
      hl: [1, 3],
      set: { b: { t:'b = bag', s:'samma lapp' }, h1: { cls:'lane', s:'ingen pekar hit' } },
      arrows: [ { a:'a', b:'h2' }, { a:'b', b:'h2' } ],
      lines: ['1']
    },
    { title: 'out: metoden lämnar ett svar till',
      text: '<p><code>TryParse</code> svarar <b>två</b> saker: gick det, och vilket tal blev det? Talet kommer ut genom <code>out</code>.</p>',
      code: `if (int.TryParse("42", out int number))
    Console.WriteLine(number + 1);
else
    Console.WriteLine("Inget tal");`,
      hl: [1, 1],
      set: { h1: { o:0 }, h2: house(88, 'TryParse', '"42"'), a: { t:'number', s:'tom än så länge' }, b: { t:'out', s:'lämnar värdet' } },
      msg: { a:'h2', b:'a', out:'42' },
      after: { a: { s:'42' } },
      lines: ['43']
    },
    { title: 'Vill du skydda din array? Kopiera den',
      text: '<p><code>[.. array]</code> gör en ny array med samma tal.</p><p>Innehåller arrayen objekt eller andra arrayer kopieras bara lapparna till dem. Det kallas en <b>grund kopia</b>.</p>',
      code: `int[] copy = [.. bag.Numbers];

copy[0] = 5;
Console.WriteLine(bag.Numbers[0]);`,
      hl: [1, 1],
      set: { a: { t:'bag.Numbers', s:'[1, 2, 3]' }, b: { t:'copy', s:'[5, 2, 3]' }, h2: { o:0 }, note: box(230, 100, 180, 44, 'note', 'två olika arrayer ✓') },
      lines: ['1']
    },
    { title: 'Det här löste vi',
      text: '<p>Fråga: ändrar jag <b>inuti</b> objektet, eller byter jag <b>vilket</b> objekt variabeln pekar på?</p>',
      tip: '<b>Proffsens tips:</b> Returnera hellre ett nytt värde än att använda <code>ref</code>. Det är lättare att följa vad som ändras.',
      code: `// int, bool, struct: värdet kopieras
// class, array:      adressen kopieras
// ref:               originalet lånas ut
// out:               ett extra svar`,
      set: { note: { o:0 } }
    }
  ]
};

/* ============ NULL HANDLING ============ */
const variable = (t, s) => box(40, 150, 150, 56, 'sticky blue', t, s);
const target = (cls, t, s = '') => box(360, 138, 220, 80, cls, t, s);

const NULLS = {
  id: 'null', name: 'Null och ?',
  blurb: '<b>null</b> betyder att lappen inte pekar någonstans. Frågetecknen hjälper dig att hantera det utan krasch.',
  elements: ['v','t','note'],
  steps: [
    { title: 'En lapp utan adress',
      text: '<p>Variabeln finns, men den pekar inte på något objekt.</p>',
      code: `string? name = null;`,
      hl: [1, 1],
      set: { v: variable('name', 'null'), t: target('lane', 'ingenting') },
      arrows: [ { a:'v', b:'t', dash:true } ]
    },
    { title: 'Kraschen',
      text: '<p>Fråga ”hur lång är du?” till ingenting, så kastas <code>NullReferenceException</code>.</p>',
      code: `int length = name.Length;   // pang`,
      missed: [1],
      set: { t: { cls:'bad', t:'KRASCH', s:'NullReferenceException' } },
      msg: { a:'v', b:'t', out:'.Length' },
      lines: ['System.NullReferenceException']
    },
    { title: '? på typen: det får vara tomt',
      text: '<p><code>string?</code> säger att värdet <b>kan saknas</b>. Då varnar kompilatorn om du använder det utan att kolla.</p><p>Det är varningar, inte ett skydd när programmet körs.</p>',
      code: `string  title = "Hej";   // ska alltid finnas
string? name  = null;    // kan saknas

int length = name.Length;
// varning: möjlig null-referens`,
      hl: [1, 2], missed: [4],
      set: { t: { cls:'lane', t:'ingenting', s:'' } },
      arrows: [ { a:'v', b:'t', dash:true } ]
    },
    { title: '?. : fråga bara om någon är hemma',
      text: '<p>Finns inget objekt blir hela uttrycket <code>null</code> i stället för en krasch.</p>',
      code: `int? length = name?.Length;

Console.WriteLine(length is null);`,
      hl: [1, 1],
      set: { t: { cls:'ok', t:'ingen krasch', s:'svaret blir null' } },
      msg: { a:'v', b:'t', out:'?.Length', back:'null' },
      lines: ['True']
    },
    { title: '?? : ett reservvärde',
      text: '<p>Är det till vänster <code>null</code> används det till höger.</p>',
      code: `int length = name?.Length ?? 0;

Console.WriteLine(length);`,
      hl: [1, 1],
      set: { t: { t:'reserv: 0', s:'används när det är tomt' } },
      msg: { a:'t', b:'v', out:'0' },
      lines: ['0']
    },
    { title: '??= : fyll bara om det är tomt',
      text: '<p>Första raden fyller variabeln. Andra gör ingenting, för då finns redan ett värde.</p>',
      code: `name ??= "Gäst";
name ??= "Annan";

Console.WriteLine(name);`,
      hl: [1, 2],
      set: { v: { s:'"Gäst"' }, t: target('hero ok', '"Gäst"', 'nu finns ett objekt') },
      arrows: [ { a:'v', b:'t' } ],
      lines: ['Gäst']
    },
    { title: '! : ”lita på mig”',
      text: '<p><code>!</code> tystar bara varningen. Den <b>kontrollerar ingenting</b>. Har du fel kraschar det ändå.</p>',
      code: `string? name = null;

int length = name!.Length;   // tyst, men pang`,
      missed: [3],
      set: { v: { s:'null' }, t: target('bad', 'KRASCH', 'varningen var rätt') },
      msg: { a:'v', b:'t', out:'!.Length' },
      lines: ['System.NullReferenceException']
    },
    { title: 'Det här löste vi',
      text: '<p>Bestäm för varje värde: <b>får det saknas?</b> Skriv det i typen och hantera det där det används.</p>',
      tip: '<b>Proffsens tips:</b> En tom lista är nästan alltid bättre att returnera än <code>null</code>. Då klarar sig <code>foreach</code> utan kontroll.',
      code: `// ?    typen får vara null
// ?.   gå vidare bara om något finns
// ??   reservvärde
// ??=  fyll om tomt
// !    tysta varningen (sparsamt)`,
      set: { t: target('lane', 'ingenting') }
    }
  ]
};

/* ============ ARRAY AND LIST ============ */
const cell = (i, y, t, cls = 'chunk') => box(15 + i * 77, y, 70, 46, cls, t);
const free = (i, y) => cell(i, y, '', 'lane');

const ARRAYS = {
  id: 'arrays', name: 'Array och List',
  blurb: '<b>Array:</b> fast antal platser. <b>List:</b> en array som byter till en större när den blir full.',
  elements: ['a0','a1','a2','a3','b0','b1','b2','b3','b4','b5','b6','b7','note'],
  steps: [
    { title: 'Array: platserna bestäms direkt',
      text: '<p>Tre platser, numrerade från <b>0</b>. Fler får inte plats.</p>',
      code: `int[] weights = [80, 90, 70];

Console.WriteLine(weights[0]);
Console.WriteLine(weights.Length);`,
      hl: [1, 1],
      set: { a0: cell(0, 80, '80'), a1: cell(1, 80, '90'), a2: cell(2, 80, '70'), note: box(15, 20, 220, 44, 'note', 'Length = 3') },
      lines: ['80', '3']
    },
    { title: 'Utanför kanten',
      text: '<p>Sista platsen är <code>Length - 1</code>, alltså 2. Plats 3 finns inte.</p>',
      code: `int x = weights[3];   // pang`,
      missed: [1],
      set: { a3: cell(3, 80, '[3]?', 'bad'), note: { cls:'note bad', t:'IndexOutOfRangeException' } },
      lines: ['System.IndexOutOfRangeException']
    },
    { title: 'List: antal och plats är olika saker',
      text: '<p><code>Count</code> är hur många du har. <code>Capacity</code> är hur många som får plats just nu.</p>',
      code: `var list = new List<int>();
list.Add(80);
list.Add(90);
list.Add(70);

// Count 3, Capacity 4`,
      hl: [6, 6],
      set: { a3: free(3, 80), note: { cls:'note', t:'Count 3, Capacity 4' } }
    },
    { title: 'Add: den lediga platsen fylls',
      text: '<p>Det finns plats kvar, så det går direkt.</p>',
      code: `list.Add(60);

// Count 4, Capacity 4`,
      hl: [1, 1],
      set: { a3: cell(3, 80, '60'), note: { t:'Count 4, Capacity 4' } }
    },
    { title: 'Full: flytta till en dubbelt så stor',
      text: '<p>Listan skapar en ny array med <b>8</b> platser, kopierar över allt och lägger till det nya.</p>',
      code: `list.Add(50);

// Count 5, Capacity 8`,
      hl: [1, 1],
      set: {
        a0: { cls:'lane' }, a1: { cls:'lane' }, a2: { cls:'lane' }, a3: { cls:'lane' },
        b0: cell(0, 220, '80'), b1: cell(1, 220, '90'), b2: cell(2, 220, '70'), b3: cell(3, 220, '60'),
        b4: cell(4, 220, '50', 'note'), b5: free(5, 220), b6: free(6, 220), b7: free(7, 220),
        note: { t:'Count 5, Capacity 8' }
      }
    },
    { title: 'Matten: nästan gratis i längden',
      text: '<p>Efter 1000 tillägg har listan kopierat 4 + 8 + 16 + 32 + 64 + 128 + 256 + 512 = <b>1020</b> element.</p><p>Det är ungefär en extra flytt per tillägg, hur lång listan än blir.</p>',
      code: `// 4 -> 8 -> 16 -> ... -> 1024
// kopior totalt: 1020
// per Add: 1020 / 1000 ≈ 1`,
      hl: [2, 3],
      set: { note: { t:'1000 Add ≈ 1020 kopior' } }
    },
    { title: 'ArrayList: gamla tiders lista',
      text: '<p>Den tar emot <b>vad som helst</b>. Felet märks först när programmet körs.</p><p><code>List&lt;int&gt;</code> stoppar misstaget redan när du bygger.</p>',
      code: `var old = new ArrayList { 80, "nittio" };

int x = (int)old[1];   // pang`,
      missed: [3],
      set: {
        a0: { o:0 }, a1: { o:0 }, a2: { o:0 }, a3: { o:0 },
        b0: cell(0, 220, '80'), b1: { ...cell(1, 220, '"nittio"', 'bad'), w:110 },
        b2: { o:0 }, b3: { o:0 }, b4: { o:0 }, b5: { o:0 }, b6: { o:0 }, b7: { o:0 },
        note: { cls:'note bad', t:'InvalidCastException' }
      },
      lines: ['System.InvalidCastException']
    },
    { title: 'Det här löste vi',
      text: '<p>Vet du antalet och det aldrig ändras: <b>array</b>. Annars: <b>List&lt;T&gt;</b>.</p>',
      tip: '<b>Proffsens tips:</b> Vet du ungefär hur många det blir kan du skriva <code>new List&lt;int&gt;(1000)</code> och slippa flyttarna.',
      code: `// int[]      fast storlek, Length
// List<int>  växer, Count
// ArrayList  använd inte i ny kod`,
      set: {
        a0: cell(0, 100, '80'), a1: cell(1, 100, '90'), a2: cell(2, 100, '70'),
        b0: cell(0, 240, '80'), b1: cell(1, 240, '90'), b2: cell(2, 240, '70'), b3: free(3, 240),
        note: box(15, 20, 300, 44, 'note', 'överst array, underst List')
      }
    }
  ]
};

/* ============ STACK AND QUEUE ============ */
const plate = (i, t) => box(40, 310 - i * 50, 160, 40, 'sticky blue', t);
const guest = (x, name) => box(x, 170, 80, 110, 'person', name);

const STACKQUEUE = {
  id: 'stackqueue', name: 'Stack och Queue',
  blurb: '<b>Stack:</b> sist in, först ut. <b>Queue:</b> först in, först ut. Valet bestämmer ordningen.',
  elements: ['sl','ql','p0','p1','p2','q0','q1','q2','note'],
  steps: [
    { title: 'Två sätt att vänta',
      text: '<p>En tallriksstapel och en kö i kassan. I båda lägger man till och tar bort, men i olika ordning.</p>',
      code: `var plates = new Stack<string>();
var queue  = new Queue<string>();`,
      set: { sl: lane(20, 20, 200, 360, 'Stack'), ql: lane(240, 20, 390, 360, 'Queue (kassan till höger →)') }
    },
    { title: 'Push: lägg överst',
      text: '<p>Varje ny tallrik hamnar <b>ovanpå</b> de andra.</p>',
      code: `plates.Push("blå");
plates.Push("grön");
plates.Push("röd");`,
      hl: [1, 3],
      set: { p0: plate(0, 'blå'), p1: { ...plate(1, 'grön'), d:500 }, p2: { ...plate(2, 'röd'), d:1000 } }
    },
    { title: 'Pop: ta den översta',
      text: '<p>Den som kom <b>sist</b> går <b>först</b>. <code>Peek</code> tittar utan att ta.</p>',
      code: `var top = plates.Pop();     // "röd"
var next = plates.Peek();   // "grön"

Console.WriteLine($"{top}, {next}");`,
      hl: [1, 2],
      set: { p2: { y:60, o:0.35, cls:'sticky bad' } },
      lines: ['röd, grön']
    },
    { title: 'Enqueue: ställ dig sist',
      text: '<p>Nya kunder ställer sig längst bak.</p>',
      code: `queue.Enqueue("Kim");
queue.Enqueue("Alex");
queue.Enqueue("Sofie");`,
      hl: [1, 3],
      set: { p2: { o:0 }, q0: guest(450, 'Kim'), q1: { ...guest(360, 'Alex'), d:500 }, q2: { ...guest(270, 'Sofie'), d:1000 } }
    },
    { title: 'Dequeue: den främsta går',
      text: '<p>Den som kom <b>först</b> får hjälp <b>först</b>. Rättvist!</p>',
      code: `var served = queue.Dequeue();

Console.WriteLine(served);`,
      hl: [1, 1],
      set: { q0: { x:540, y:260, o:0.35 }, q1: { x:450, d:400 }, q2: { x:360, d:600 } },
      lines: ['Kim']
    },
    { title: 'Tomt? Använd Try',
      text: '<p><code>Pop</code> och <code>Dequeue</code> kastar ett undantag på en tom samling. <code>TryPop</code> och <code>TryDequeue</code> svarar <code>false</code> i stället.</p>',
      code: `if (queue.TryDequeue(out var next))
    Console.WriteLine(next);
else
    Console.WriteLine("Ingen väntar");`,
      hl: [1, 1],
      set: { q0: { o:0 }, note: box(250, 320, 200, 44, 'note', 'Try = ingen krasch') },
      lines: ['Alex']
    },
    { title: 'Det här löste vi',
      text: '<p><b>Stack</b> för ångra-knappen och bakåt i webbläsaren. <b>Queue</b> för utskriftskön och ärenden.</p>',
      tip: '<b>Proffsens tips:</b> Behöver du plocka mitt i samlingen har du valt fel. Då vill du nog ha en <code>List</code>.',
      code: `// Stack:  Push, Pop, Peek       (LIFO)
// Queue:  Enqueue, Dequeue, Peek (FIFO)`,
      set: { note: { o:0 } }
    }
  ]
};

/* ============ DICTIONARY AND HASHSET ============ */
const pair = (i, t, cls = 'chunk') => box(330, 60 + i * 70, 280, 46, cls, t);
const ask = t => box(20, 130, 200, 46, 'hero', t);

const LOOKUP = {
  id: 'lookup', name: 'Dictionary och HashSet',
  blurb: '<b>Dictionary:</b> slå upp ett värde med en nyckel. <b>HashSet:</b> en samling där inget finns två gånger.',
  elements: ['q','e0','e1','e2','note'],
  steps: [
    { title: 'Telefonkatalogen',
      text: '<p>Varje <b>nyckel</b> (namnet) hör ihop med ett <b>värde</b> (numret).</p>',
      code: `var phones = new Dictionary<string, string>
{
    ["Kim"]   = "070-1",
    ["Alex"]  = "070-2",
    ["Sofie"] = "070-3"
};`,
      hl: [3, 5],
      set: { e0: pair(0, 'Kim   → 070-1'), e1: pair(1, 'Alex  → 070-2'), e2: pair(2, 'Sofie → 070-3') }
    },
    { title: 'Slå upp direkt',
      text: '<p>Du behöver inte leta rad för rad. Nyckeln leder rakt till rätt ställe, även bland en miljon poster.</p>',
      code: `Console.WriteLine(phones["Sofie"]);`,
      hl: [1, 1],
      set: { q: ask('phones["Sofie"]'), e2: { cls:'note' } },
      arrows: [ { a:'q', b:'e2' } ],
      msg: { a:'q', b:'e2', out:'Sofie', back:'070-3' },
      lines: ['070-3']
    },
    { title: 'Nyckeln saknas',
      text: '<p><code>phones["Bo"]</code> kastar <code>KeyNotFoundException</code>. Fråga försiktigt med <code>TryGetValue</code>.</p>',
      code: `if (phones.TryGetValue("Bo", out var number))
    Console.WriteLine(number);
else
    Console.WriteLine("Finns inte");`,
      hl: [1, 1],
      set: { q: ask('TryGetValue("Bo")'), e2: { cls:'chunk' }, note: box(30, 220, 180, 44, 'note bad', 'false, ingen krasch') },
      lines: ['Finns inte']
    },
    { title: 'Samma nyckel två gånger',
      text: '<p>En nyckel kan bara finnas en gång. <code>Add</code> protesterar, medan <code>[ ]</code> skriver över.</p>',
      code: `phones.Add("Kim", "070-9");   // ArgumentException

phones["Kim"] = "070-9";      // skriver över`,
      missed: [1], covered: [3],
      set: { q: ask('phones["Kim"] = …'), e0: { cls:'note', t:'Kim   → 070-9' }, note: { cls:'note', t:'skrevs över' } },
      arrows: [ { a:'q', b:'e0' } ]
    },
    { title: 'HashSet: gästlistan',
      text: '<p>Bara värden, och <b>inga dubbletter</b>. <code>Add</code> svarar <code>false</code> om gästen redan står där.</p>',
      code: `var guests = new HashSet<string>();

Console.WriteLine(guests.Add("Kim"));
Console.WriteLine(guests.Add("Alex"));
Console.WriteLine(guests.Add("Kim"));
Console.WriteLine(guests.Count);`,
      hl: [3, 5],
      set: { q: ask('Add("Kim") igen'), e0: { cls:'chunk', t:'Kim' }, e1: { t:'Alex' }, e2: { o:0 }, note: { cls:'note bad', t:'false: finns redan' } },
      arrows: [ { a:'q', b:'e0', color:'bad' } ],
      lines: ['True', 'True', 'False', '2']
    },
    { title: 'Det här löste vi',
      text: '<p>Söker du på något: <b>Dictionary</b>. Vill du bara veta om något finns, utan dubbletter: <b>HashSet</b>.</p>',
      tip: '<b>Proffsens tips:</b> Räkna inte med någon viss ordning när du går igenom dem. Behöver du ordning, sortera själv.',
      code: `// Dictionary<TKey, TValue>  nyckel → värde
// HashSet<T>                unika värden`,
      set: { q: { o:0 }, note: { o:0 } }
    }
  ]
};

/* ============ CONSTRUCTORS, this AND base ============ */
const call = t => box(20, 30, 270, 46, 'chunk', t);
const ctor = (y, t, s) => box(20, y, 270, 60, 'weapon', t, s);
const made = (t, s, cls = 'hero') => box(390, 190, 230, 100, cls, t, s);
const parent = s => box(390, 30, 230, 70, 'iface', 'Hero(name, health)', s);

const CTOR = {
  id: 'ctor', name: 'Konstruktorer',
  blurb: '<b>Konstruktorn</b> körs när objektet skapas och ser till att det börjar i ett giltigt skick.',
  elements: ['call','c1','c2','base','obj','note'],
  steps: [
    { title: 'new anropar konstruktorn',
      text: '<p>Konstruktorn heter som klassen och har ingen returtyp.</p>',
      code: `class Hero
{
    public string Name;
    public int Health;

    public Hero(string name, int health)
    {
        Name = name;
        Health = health;
    }
}

var mira = new Hero("Mira", 100);`,
      hl: [13, 13],
      set: { call: call('new Hero("Mira", 100)'), c1: ctor(160, 'Hero(name, health)', 'sätter båda'), obj: made('mira', 'Name: Mira\nHealth: 100') },
      arrows: [ { a:'call', b:'c1' }, { a:'c1', b:'obj' } ],
      msg: { a:'call', b:'c1', out:'"Mira", 100' }
    },
    { title: 'this: just det här objektet',
      text: '<p>Heter parametern likadant som fältet skiljer <code>this.</code> dem åt.</p>',
      code: `public Hero(string name, int health)
{
    this.name = name;       // fältet = parametern
    this.health = health;
}`,
      hl: [3, 4],
      arrows: [ { a:'c1', b:'obj', label:'this' } ]
    },
    { title: 'Flera konstruktorer',
      text: '<p>En klass kan ha flera, så länge parametrarna skiljer sig. Här får man hoppa över hälsan.</p>',
      code: `public Hero(string name, int health) { ... }

public Hero(string name)
{
    Name = name;
    Health = 100;   // kopierad kod
}`,
      hl: [3, 7],
      set: { call: call('new Hero("Mira")'), c1: { y:260 }, c2: ctor(150, 'Hero(name)', 'health blir 100') },
      arrows: [ { a:'call', b:'c2' }, { a:'c2', b:'obj' } ]
    },
    { title: 'this(...): låt en göra jobbet',
      text: '<p>Den korta konstruktorn skickar vidare till den långa. Då finns logiken på <b>ett</b> ställe.</p>',
      code: `public Hero(string name) : this(name, 100)
{
}`,
      hl: [1, 1],
      set: { c2: { s:': this(name, 100)' } },
      arrows: [ { a:'call', b:'c2' }, { a:'c2', b:'c1', label:'this(…)' }, { a:'c1', b:'obj' } ],
      msgs: [ { a:'call', b:'c2', out:'"Mira"' }, { a:'c2', b:'c1', out:'"Mira", 100', delay:1200 } ]
    },
    { title: 'Utan tom konstruktor',
      text: '<p>Skriver du en egen konstruktor försvinner den tomma som C# annars ger gratis.</p>',
      code: `var nobody = new Hero();
// fel: ingen konstruktor tar noll argument`,
      missed: [1],
      set: { call: { cls:'bad', t:'new Hero()' }, obj: { o:0 }, note: box(390, 200, 230, 44, 'note bad', 'går inte att bygga') },
      arrows: []
    },
    { title: 'base(...): förälderns konstruktor',
      text: '<p>En <code>Wizard</code> är en <code>Hero</code>. Den måste låta <code>Hero</code> sätta upp sin del först.</p>',
      code: `class Wizard : Hero
{
    public int Mana;

    public Wizard(string name) : base(name, 60)
    {
        Mana = 100;
    }
}`,
      hl: [5, 5],
      set: {
        call: call('new Wizard("Merlin")'), note: { o:0 }, c2: { o:0 },
        c1: ctor(200, 'Wizard(name)', ': base(name, 60)'), base: parent('förälderns del'),
        obj: made('merlin', 'Name: Merlin\nHealth: 60\nMana: 100')
      },
      arrows: [ { a:'call', b:'c1' }, { a:'c1', b:'base', label:'base(…)' }, { a:'c1', b:'obj' } ]
    },
    { title: 'Ordningen: föräldern först',
      text: '<p>Först körs <code>Hero</code>, sedan resten av <code>Wizard</code>. Man bygger grunden före övervåningen.</p>',
      code: `// i Hero:
Console.WriteLine("1. Hero byggs");

// i Wizard:
Console.WriteLine("2. Wizard byggs");`,
      hl: [1, 5],
      arrows: [ { a:'c1', b:'base' }, { a:'c1', b:'obj' } ],
      msgs: [ { a:'c1', b:'base', out:'1' }, { a:'c1', b:'obj', out:'2', delay:1200 } ],
      lines: ['1. Hero byggs', '2. Wizard byggs']
    },
    { title: 'protected: bara familjen',
      text: '<p><code>private</code> ser bara klassen själv. <code>protected</code> ser även klasser som <b>ärver</b>. <code>public</code> ser alla.</p>',
      code: `class Hero
{
    private string _secret = "";   // bara Hero
    protected int Energy = 10;     // Hero + barn
    public string Name = "";       // alla
}`,
      hl: [4, 4],
      set: { base: { t:'Hero', s:'protected Energy' }, c1: { t:'Wizard', s:'får använda Energy' }, call: { cls:'bad', t:'Program: mira.Energy ✗' } },
      arrows: [ { a:'c1', b:'base', color:'ok' }, { a:'call', b:'base', color:'bad', dash:true } ]
    },
    { title: 'Det här löste vi',
      text: '<p><code>this(...)</code> går till en konstruktor i <b>samma</b> klass. <code>base(...)</code> går till <b>förälderns</b>.</p>',
      tip: '<b>Proffsens tips:</b> Kräv det objektet inte klarar sig utan som parametrar. Då kan ingen skapa en halvfärdig hjälte.',
      code: `// new      -> konstruktorn körs
// this(..) -> samma klass
// base(..) -> föräldern, körs först`,
      arrows: [ { a:'c1', b:'base' } ]
    }
  ]
};

/* ============ LOOPS ============ */
const WEIGHTS = ['80 kg', '90 kg', '70 kg', '60 kg'];
const parcel = (i, cls = 'chunk') => box(20 + i * 122, 110, 100, 64, cls, WEIGHTS[i], '[' + i + ']');
const nisse = i => box(30 + i * 122, 200, 80, 110, 'person', 'Nisse');
const banner = (t, cls = 'note') => box(170, 25, 300, 44, cls, t);

const LOOPS = {
  id: 'loops', name: 'Loopar',
  blurb: '<b>Loopar:</b> gör samma sak flera gånger utan att skriva koden flera gånger.',
  elements: ['p0','p1','p2','p3','p4','nisse','note'],
  steps: [
    { title: 'Utan loop',
      text: '<p>Nisse ska läsa vikten på fyra paket. En rad per paket går an, men tusen paket?</p>',
      code: `int[] weights = [80, 90, 70, 60];

Console.WriteLine(weights[0]);
Console.WriteLine(weights[1]);
Console.WriteLine(weights[2]);
Console.WriteLine(weights[3]);`,
      hl: [3, 6],
      set: { p0: parcel(0), p1: parcel(1), p2: parcel(2), p3: parcel(3), nisse: nisse(0) }
    },
    { title: 'for: börja på 0',
      text: '<p>Tre delar: <b>start</b> (<code>i = 0</code>), <b>villkor</b> (<code>i &lt; Length</code>) och <b>steg</b> (<code>i++</code>).</p>',
      code: `for (int i = 0; i < weights.Length; i++)
{
    Console.WriteLine(weights[i]);
}`,
      hl: [1, 1],
      set: { p0: { cls:'ok' }, note: banner('i = 0   (0 < 4, kör)') },
      lines: ['80']
    },
    { title: 'i++ och nästa varv',
      text: '<p>Efter varje varv ökar <code>i</code>, och villkoret kontrolleras igen.</p>',
      code: `for (int i = 0; i < weights.Length; i++)
{
    Console.WriteLine(weights[i]);
}`,
      hl: [3, 3],
      set: { nisse: nisse(1), p1: { cls:'ok' }, note: { t:'i = 1   (1 < 4, kör)' } },
      lines: ['80', '90']
    },
    { title: 'Villkoret blir falskt',
      text: '<p>När <code>i</code> är 4 stämmer inte <code>4 &lt; 4</code>. Loopen är slut.</p>',
      code: `for (int i = 0; i < weights.Length; i++)
{
    Console.WriteLine(weights[i]);
}`,
      hl: [1, 1],
      set: { nisse: nisse(4), p2: { cls:'ok' }, p3: { cls:'ok' }, note: { t:'i = 4   (4 < 4 nej, slut)' } },
      lines: ['80', '90', '70', '60']
    },
    { title: 'Klassikern: <= i stället för <',
      text: '<p>Ett tecken fel, och Nisse sträcker sig efter ett paket som inte finns.</p>',
      code: `for (int i = 0; i <= weights.Length; i++)
{
    Console.WriteLine(weights[i]);
}`,
      missed: [1],
      set: { p4: box(508, 110, 100, 64, 'bad', '???', '[4]'), note: banner('IndexOutOfRangeException', 'note bad') },
      lines: ['80', '90', '70', '60', 'System.IndexOutOfRangeException']
    },
    { title: 'foreach: ett paket i taget',
      text: '<p>Inget <code>i</code> att hålla reda på, och inget sätt att räkna fel. Använd den när du bara ska <b>gå igenom allt</b>.</p>',
      code: `foreach (var weight in weights)
{
    Console.WriteLine(weight);
}`,
      hl: [1, 1],
      set: { p4: { o:0 }, nisse: nisse(0), p0: { cls:'ok' }, p1: { cls:'chunk' }, p2: { cls:'chunk' }, p3: { cls:'chunk' }, note: banner('ingen räknare behövs') }
    },
    { title: 'while: så länge något gäller',
      text: '<p>Nisse lastar tills släden har <b>minst 200 kg</b>. Hur många varv det blir vet vi inte i förväg.</p><p>80, 170, 240: tre paket räckte.</p>',
      code: `int i = 0, total = 0;

while (total < 200 && i < weights.Length)
{
    total += weights[i];
    i++;
}
Console.WriteLine($"{i} paket, {total} kg");`,
      hl: [3, 3],
      set: { nisse: nisse(2), p1: { cls:'ok' }, p2: { cls:'ok' }, note: { t:'240 kg: stopp' } },
      lines: ['3 paket, 240 kg']
    },
    { title: 'do while: minst en gång',
      text: '<p>Här kommer villkoret <b>sist</b>. Passar när du måste göra något innan du kan kontrollera det, som att fråga användaren.</p>',
      code: `int choice;
do
{
    Console.Write("Välj 1-3: ");
}
while (!int.TryParse(Console.ReadLine(), out choice)
       || choice < 1 || choice > 3);`,
      hl: [2, 7],
      set: { p0: { o:0 }, p1: { o:0 }, p2: { o:0 }, p3: { o:0 }, nisse: nisse(2), note: banner('fråga först, kontrollera sen') },
      lines: ['Välj 1-3: 7', 'Välj 1-3: 2']
    },
    { title: 'break och continue',
      text: '<p><code>continue</code> hoppar till nästa varv. <code>break</code> lämnar loopen helt.</p>',
      code: `foreach (var weight in weights)
{
    if (weight == 90) continue;   // hoppa över
    if (weight == 60) break;      // sluta

    Console.WriteLine(weight);
}`,
      hl: [3, 4],
      set: { p0: parcel(0, 'ok'), p1: parcel(1, 'lane'), p2: parcel(2, 'ok'), p3: parcel(3, 'bad'), nisse: nisse(3), note: banner('90 hoppas över, 60 stoppar') },
      lines: ['80', '70']
    },
    { title: 'Evighetsloopen',
      text: '<p>Glömmer du <code>i++</code> ändras villkoret aldrig, och Nisse läser samma paket för alltid.</p><p>Avbryt med <b>Ctrl+C</b>.</p>',
      code: `int i = 0;
while (i < weights.Length)
{
    Console.WriteLine(weights[i]);
    // i++ saknas
}`,
      missed: [5],
      set: { p0: parcel(0, 'bad'), p1: parcel(1), p2: parcel(2), p3: parcel(3), nisse: nisse(0), note: banner('80, 80, 80, 80 …', 'note bad') },
      lines: ['80', '80', '80', '...']
    },
    { title: 'Det här löste vi',
      text: '<p><b>foreach</b> för allt i en samling. <b>for</b> när du behöver numret. <b>while</b> när du inte vet antalet. <b>do while</b> när det ska ske minst en gång.</p>',
      tip: '<b>Proffsens tips:</b> Fråga alltid innan du kör: <i>vad gör att den här loopen tar slut?</i>',
      code: `// foreach   alla, i tur och ordning
// for       med räknare
// while     så länge (0+ varv)
// do while  så länge (1+ varv)`,
      set: { p0: { cls:'chunk' }, note: { o:0 } }
    }
  ]
};

/* ============ IF CHAINS AND SWITCH ============ */
const value = t => box(5, 40, 125, 50, 'hero', t);
const question = (i, t) => box(150, 35 + i * 85, 230, 46, 'iface', t);
const outcome = (i, t, cls = 'box') => box(430, 35 + i * 85, 200, 46, cls, t);
const chain = [ { a:'q0', b:'q1', label:'nej' }, { a:'q1', b:'q2', label:'nej' }, { a:'q0', b:'r0', label:'ja' }, { a:'q1', b:'r1', label:'ja' }, { a:'q2', b:'r2', label:'ja' }, { a:'q2', b:'r3' } ];
const fan = [ { a:'sw', b:'r0' }, { a:'sw', b:'r1' }, { a:'sw', b:'r2' }, { a:'sw', b:'r3' } ];

const CHOICES = {
  id: 'choices', name: 'if → else if → switch',
  blurb: '<b>Välja väg:</b> samma val skrivet på tre sätt. Från lösa <code>if</code> till <code>else if</code> och <code>switch</code>.',
  elements: ['v','sw','q0','q1','q2','r0','r1','r2','r3','note'],
  steps: [
    { title: 'if, if, if: alla frågar',
      text: '<p>Paketet är <i>ny</i>. Första frågan träffar direkt, men programmet <b>frågar de andra också</b>. De tre <code>if</code> vet inget om varandra.</p>',
      code: `if (status == "ny")
    text = "Packas snart";

if (status == "skickad")
    text = "På väg";

if (status == "framme")
    text = "Hämta ut";`,
      covered: [2],
      set: {
        v: value('"ny"'),
        q0: question(0, 'status == "ny" ?'), q1: question(1, 'status == "skickad" ?'), q2: question(2, 'status == "framme" ?'),
        r0: outcome(0, 'Packas snart'), r1: outcome(1, 'På väg'), r2: outcome(2, 'Hämta ut'),
        note: box(150, 300, 230, 44, 'note bad', '3 frågor, fast 1 räckte')
      },
      arrows: [ { a:'q0', b:'r0', label:'ja' }, { a:'q0', b:'q1' }, { a:'q1', b:'q2' } ],
      msgs: [ { a:'v', b:'q0', out:'ny?' }, { a:'q0', b:'q1', out:'och?', delay:1200 }, { a:'q1', b:'q2', out:'och?', delay:2400 } ],
      after: { r0: { cls:'ok' } },
      lines: ['Packas snart']
    },
    { title: 'Fällan: else hör bara till sista if',
      text: '<p>Någon lägger till ett <code>else</code>. Texten blir <i>Packas snart</i>, men sedan svarar sista frågan nej, och <code>else</code> <b>skriver över</b> den.</p>',
      code: `if (status == "ny")
    text = "Packas snart";
if (status == "skickad")
    text = "På väg";
if (status == "framme")
    text = "Hämta ut";
else
    text = "Okänd";        // körs för "ny"!`,
      covered: [2], missed: [8],
      set: { r0: { cls:'lane' }, r3: outcome(3, 'Okänd', 'bad'), note: { t:'rätt svar skrevs över' } },
      arrows: [ { a:'q0', b:'r0', label:'ja' }, { a:'q0', b:'q1' }, { a:'q1', b:'q2' }, { a:'q2', b:'r3', label:'nej', color:'bad' } ],
      lines: ['Okänd']
    },
    { title: 'else if: sluta vid första träffen',
      text: '<p>Nu hänger frågorna ihop i <b>en kedja</b>. Så fort en stämmer hoppas resten över, och <code>else</code> betyder ”ingen av dem”.</p>',
      code: `if (status == "ny")
    text = "Packas snart";
else if (status == "skickad")
    text = "På väg";
else if (status == "framme")
    text = "Hämta ut";
else
    text = "Okänd";`,
      covered: [2],
      set: { r0: { cls:'box' }, r3: { cls:'box' }, note: { cls:'note', t:'1 fråga, klart ✓' } },
      arrows: chain,
      msgs: [ { a:'v', b:'q0', out:'ny?' }, { a:'q0', b:'r0', out:'ja!', delay:1200 } ],
      after: { r0: { cls:'ok' } },
      lines: ['Packas snart']
    },
    { title: 'switch: rakt till rätt fall',
      text: '<p>Alla frågor gäller <b>samma värde</b>. Då säger <code>switch</code> det en gång, och varje fall avslutas med <code>break</code>.</p>',
      code: `switch (status)
{
    case "ny":
        text = "Packas snart";
        break;
    case "skickad":
        text = "På väg";
        break;
    case "framme":
        text = "Hämta ut";
        break;
    default:
        text = "Okänd";
        break;
}`,
      hl: [3, 5],
      set: {
        q0: { o:0 }, q1: { o:0 }, q2: { o:0 }, note: { o:0 },
        sw: box(180, 160, 160, 64, 'weapon', 'switch', 'status'),
        r0: outcome(0, 'case "ny"'), r1: outcome(1, 'case "skickad"'), r2: outcome(2, 'case "framme"'), r3: outcome(3, 'default')
      },
      arrows: fan,
      msgs: [ { a:'v', b:'sw', out:'ny' }, { a:'sw', b:'r0', out:'hit!', delay:1200 } ],
      after: { r0: { cls:'ok' } },
      lines: ['Packas snart']
    },
    { title: 'Flera fall, samma svar',
      text: '<p>Tomma <code>case</code> kan staplas på varandra.</p>',
      code: `case "ny":
case "packad":
    text = "Packas snart";
    break;`,
      hl: [1, 2],
      set: { r0: { cls:'ok', t:'"ny" och "packad"' } },
      arrows: fan
    },
    { title: 'Ordningen spelar roll',
      text: '<p>I en kedja vinner <b>första</b> träffen. 500 poäng borde ge guld, men <code>&gt;= 10</code> frågas först, så guldfrågan ställs aldrig.</p>',
      code: `if (points >= 10)
    level = "silver";
else if (points >= 100)   // nås aldrig
    level = "guld";`,
      missed: [3, 4],
      set: {
        v: value('500'), sw: { o:0 }, q0: question(0, 'points >= 10 ?'), q1: question(1, 'points >= 100 ?'),
        r0: outcome(0, 'silver', 'bad'), r1: outcome(1, 'guld', 'lane'), r2: { o:0 }, r3: { o:0 },
        note: box(150, 250, 230, 44, 'note bad', 'strängast villkor först')
      },
      arrows: [ { a:'q0', b:'r0', label:'ja' }, { a:'q0', b:'q1', dash:true } ],
      lines: ['silver']
    },
    { title: 'När lösa if är rätt',
      text: '<p>Ska <b>flera saker kunna hända</b> är separata <code>if</code> precis vad du vill ha.</p>',
      code: `if (isMember)
    Console.WriteLine("Medlemsrabatt");

if (total >= 500)
    Console.WriteLine("Fri frakt");`,
      covered: [2, 5],
      set: { v: box(5, 35, 125, 58, 'hero', 'medlem', '600 kr'), q0: question(0, 'isMember ?'), q1: question(1, 'total >= 500 ?'), r0: outcome(0, 'Medlemsrabatt', 'ok'), r1: outcome(1, 'Fri frakt', 'ok'), note: { cls:'note', t:'båda ska gälla ✓' } },
      arrows: [ { a:'q0', b:'r0', label:'ja' }, { a:'q1', b:'r1', label:'ja' }, { a:'q0', b:'q1' } ],
      lines: ['Medlemsrabatt', 'Fri frakt']
    },
    { title: 'Det här löste vi',
      text: '<p><b>Lösa if:</b> flera får gälla. <b>else if:</b> bara en får gälla. <b>switch:</b> bara en, och allt handlar om samma värde.</p>',
      tip: '<b>Proffsens tips:</b> Ska valet bara ge ett värde, gå ett steg till: fliken <b>switch expression</b>.',
      code: `// if if if   alla prövas
// else if    första träffen vinner
// switch     ett värde, många fall`,
      set: { v: { o:0 }, note: { o:0 }, q0: { o:0 }, q1: { o:0 }, sw: box(180, 160, 160, 64, 'weapon', 'switch', 'status'), r0: outcome(0, 'case'), r1: outcome(1, 'case'), r2: outcome(2, 'case'), r3: outcome(3, 'default') },
      arrows: fan
    }
  ]
};

/* ============ TERNARY OPERATOR ============ */
const amount = t => box(10, 160, 130, 56, 'hero', t);
const test = t => box(210, 160, 200, 56, 'iface', t);
const yes = (t, cls = 'box') => box(450, 70, 180, 56, cls, t, 'före kolon');
const no = (t, cls = 'box') => box(450, 250, 180, 56, cls, t, 'efter kolon');
const forks = [ { a:'v', b:'c' }, { a:'c', b:'y', label:'sant' }, { a:'c', b:'n', label:'falskt' } ];

const TERNARY = {
  id: 'ternary', name: 'Ternary ? :',
  blurb: '<b>Ternary:</b> en <code>if else</code> på en rad som <i>ger ett värde</i>. Villkor <code>?</code> om sant <code>:</code> om falskt.',
  elements: ['v','c','y','n','note'],
  steps: [
    { title: 'Fyra rader för ett val',
      text: '<p>Båda grenarna gör samma sak: ger <code>text</code> ett värde.</p>',
      code: `string text;
if (age >= 18)
    text = "vuxen";
else
    text = "barn";`,
      hl: [2, 5],
      set: { v: amount('age = 20'), c: test('age >= 18'), y: yes('"vuxen"'), n: no('"barn"') },
      arrows: forks
    },
    { title: 'Samma sak på en rad',
      text: '<p>Läs det som en fråga: <i>är man 18? då vuxen, annars barn</i>.</p>',
      code: `string text = age >= 18 ? "vuxen" : "barn";

Console.WriteLine(text);`,
      hl: [1, 1],
      set: { y: { cls:'ok' } },
      arrows: forks,
      msgs: [ { a:'v', b:'c', out:'20' }, { a:'c', b:'y', out:'sant', delay:1200 } ],
      lines: ['vuxen']
    },
    { title: 'Villkoret är falskt',
      text: '<p>Bara <b>en</b> av sidorna körs, den andra rörs inte.</p>',
      code: `string text = age >= 18 ? "vuxen" : "barn";

Console.WriteLine(text);`,
      hl: [1, 1],
      set: { v: amount('age = 10'), y: { cls:'box' }, n: { cls:'ok' } },
      arrows: forks,
      msgs: [ { a:'v', b:'c', out:'10' }, { a:'c', b:'n', out:'falskt', delay:1200 } ],
      lines: ['barn']
    },
    { title: 'Mitt i en text',
      text: '<p>I en interpolerad sträng måste uttrycket stå inom <b>parentes</b>, annars tror C# att kolonet hör till formateringen.</p>',
      code: `Console.WriteLine(
    $"{count} {(count == 1 ? "gåva" : "gåvor")}");`,
      hl: [2, 2],
      set: { v: amount('count = 3'), c: test('count == 1'), y: yes('"gåva"'), n: no('"gåvor"', 'ok') },
      arrows: forks,
      lines: ['3 gåvor']
    },
    { title: 'Fällan: ternary i ternary',
      text: '<p>Det går att bygga, men ingen vill läsa det. Då är en <b>switch expression</b> rätt verktyg.</p>',
      code: `// svårläst
var level = p >= 100 ? "guld" : p >= 10 ? "silver" : "brons";

// tydligt
var level = p switch
{
    >= 100 => "guld",
    >= 10  => "silver",
    _      => "brons"
};`,
      missed: [2], covered: [5, 6, 7, 8, 9, 10],
      set: { v: { o:0 }, c: { o:0 }, y: { o:0 }, n: { o:0 }, note: box(170, 160, 300, 44, 'note bad', 'max en ? : per rad') },
      arrows: []
    },
    { title: 'Släkting: ??',
      text: '<p>Handlar frågan bara om <code>null</code> finns det en ännu kortare form.</p>',
      code: `var a = name != null ? name : "Gäst";

var b = name ?? "Gäst";   // samma sak`,
      hl: [3, 3],
      set: { note: { o:0 }, v: amount('name = null'), c: test('name finns?'), y: yes('name'), n: no('"Gäst"', 'ok') },
      arrows: forks,
      lines: ['Gäst']
    },
    { title: 'Det här löste vi',
      text: '<p>Ternary passar när du väljer mellan <b>två värden</b>. Ska något <i>göras</i>, använd <code>if</code>.</p>',
      tip: '<b>Proffsens tips:</b> Behöver du läsa raden två gånger är den för smart. Skriv en vanlig <code>if</code> i stället.',
      code: `// villkor ? omSant : omFalskt`,
      arrows: forks
    }
  ]
};

/* ============ SWITCH EXPRESSION ============ */
const input = t => box(5, 150, 130, 56, 'hero', t);
const machine = s => box(180, 146, 140, 64, 'weapon', 'switch', s);
const arm = (i, t, cls = 'chunk') => box(370, 30 + i * 85, 265, 46, cls, t);

const SWITCHEXPR = {
  id: 'switchexpr', name: 'switch expression',
  blurb: '<b>switch expression:</b> en switch som <i>ger tillbaka ett värde</i>. Kortare, utan <code>case</code> och <code>break</code>.',
  elements: ['v','sw','r0','r1','r2','r3','note'],
  steps: [
    { title: 'Ett värde in, ett värde ut',
      text: '<p>Värdet står <b>före</b> <code>switch</code>, varje rad är <i>mönster</i> <code>=&gt;</code> <i>svar</i>, och <code>_</code> betyder ”allt annat”.</p>',
      code: `var text = status switch
{
    "ny"      => "Packas snart",
    "skickad" => "På väg",
    "framme"  => "Hämta ut",
    _         => "Okänd"
};`,
      hl: [1, 7],
      set: {
        v: input('"skickad"'), sw: machine('status'),
        r0: arm(0, '"ny"      => "Packas"'), r1: arm(1, '"skickad" => "På väg"'),
        r2: arm(2, '"framme"  => "Hämta"'), r3: arm(3, '_         => "Okänd"')
      },
      arrows: fan,
      msgs: [ { a:'v', b:'sw', out:'skickad' }, { a:'sw', b:'r1', out:'match', back:'På väg', delay:1200 } ],
      after: { r1: { cls:'note' } },
      lines: ['På väg']
    },
    { title: 'or: flera värden på en rad',
      text: '<p>Det som tog två <code>case</code> blir ett ord.</p>',
      code: `var text = status switch
{
    "ny" or "packad" => "Packas",
    "skickad"        => "På väg",
    _                => "Okänd"
};`,
      hl: [3, 3],
      set: { v: input('"packad"'), r0: arm(0, '"ny" or "packad" => "Packas"', 'note'), r1: arm(1, '"skickad" => "På väg"'), r2: { o:0 } },
      arrows: [ { a:'sw', b:'r0' } ],
      lines: ['Packas']
    },
    { title: 'Jämförelser: >= och <',
      text: '<p>Mönstren prövas uppifrån. Första som passar vinner.</p>',
      code: `var level = points switch
{
    >= 100 => "guld",
    >= 10  => "silver",
    _      => "brons"
};`,
      hl: [3, 5],
      set: { v: input('50'), sw: { s:'points' }, r0: arm(0, '>= 100 => "guld"'), r1: arm(1, '>= 10  => "silver"', 'note'), r2: arm(2, '_      => "brons"'), r3: { o:0 } },
      arrows: [ { a:'sw', b:'r1' } ],
      lines: ['silver']
    },
    { title: 'Kompilatorn vaktar ordningen',
      text: '<p>Byt plats på raderna och programmet <b>går inte att bygga</b>. En <code>if</code>-stapel hade tyst gett fel svar.</p>',
      code: `var level = points switch
{
    >= 10  => "silver",
    >= 100 => "guld",     // fel CS8510
    _      => "brons"
};`,
      missed: [4],
      set: { r0: arm(0, '>= 10  => "silver"'), r1: arm(1, '>= 100 => "guld"', 'bad'), note: box(120, 300, 220, 44, 'note bad', 'kan aldrig nås') },
      arrows: [ { a:'sw', b:'r0' } ]
    },
    { title: 'when: ett extra villkor',
      text: '<p><code>when</code> låter dig väga in något annat än värdet man switchar på. VIP-kunder får guld även med få poäng.</p>',
      code: `var level = points switch
{
    >= 100     => "guld",
    _ when vip => "guld",
    >= 10      => "silver",
    _          => "brons"
};`,
      hl: [4, 4],
      set: { v: input('5, vip'), note: { o:0 }, r0: arm(0, '>= 100     => "guld"'), r1: arm(1, '_ when vip => "guld"', 'note'), r2: arm(2, '>= 10      => "silver"'), r3: arm(3, '_          => "brons"') },
      arrows: [ { a:'sw', b:'r1' } ],
      lines: ['guld']
    },
    { title: 'Tupler: två värden samtidigt',
      text: '<p>Sätt värdena i parentes så kan du matcha på båda. <code>_</code> betyder att det ena inte spelar roll.</p>',
      code: `var price = (member, age) switch
{
    (true,  _)    => 50,
    (false, < 18) => 70,
    _             => 100
};`,
      hl: [1, 5],
      set: { v: input('false, 10'), sw: { s:'(member, age)' }, r0: arm(0, '(true,  _)    => 50'), r1: arm(1, '(false, < 18) => 70', 'note'), r2: arm(2, '_             => 100'), r3: { o:0 } },
      arrows: [ { a:'sw', b:'r1' } ],
      lines: ['70']
    },
    { title: 'Glöm inte _',
      text: '<p>Utan fångstraden varnar kompilatorn. Kommer ett värde som inget mönster passar kastas <code>SwitchExpressionException</code>.</p>',
      code: `var text = status switch
{
    "ny" => "Packas"
};                      // varning CS8509`,
      missed: [4],
      set: { v: input('"borta"'), sw: { s:'status' }, r0: arm(0, '"ny" => "Packas"'), r1: { o:0 }, r2: { o:0 }, note: box(370, 180, 265, 44, 'note bad', 'SwitchExpressionException') },
      arrows: [],
      lines: ['SwitchExpressionException']
    },
    { title: 'Det här löste vi',
      text: '<p>Ska valet <b>ge ett värde</b>: switch expression. Ska olika saker <b>göras</b>: vanlig switch eller if.</p>',
      tip: '<b>Proffsens tips:</b> Den passar utmärkt som metodkropp: <code>string Level(int points) =&gt; points switch { ... };</code> Lätt att läsa och lätt att testa med <code>[Theory]</code>.',
      code: `// värde switch
// {
//     mönster => svar,
//     _       => reservsvar
// };`,
      set: { v: { o:0 }, note: { o:0 }, r0: arm(0, 'mönster => svar'), r1: arm(1, 'mönster => svar'), r2: arm(2, '_       => reservsvar') },
      arrows: fan.slice(0, 3)
    }
  ]
};

/* ============ TRY, CATCH, FINALLY, THROW ============ */
const elves = t => box(10, 25, 140, 56, 'hero', t, 'antal nissar');
const attempt = (s, cls = 'iface') => box(210, 20, 220, 70, cls, 'try', s);
const handler = (x, t, s, cls = 'box') => box(x, 160, 245, 64, cls, t, s);
const always = (s, cls = 'box') => box(190, 290, 260, 60, cls, 'finally', s);
const paths = [ { a:'v', b:'t' }, { a:'t', b:'c1', dash:true }, { a:'t', b:'c2', dash:true } ];
const toEnd = [ { a:'v', b:'t' }, { a:'t', b:'c1', dash:true }, { a:'t', b:'c2', dash:true }, { a:'c1', b:'f' }, { a:'c2', b:'f' } ];

const TRYCATCH = {
  id: 'trycatch', name: 'try och catch',
  blurb: '<b>Undantag:</b> när något går fel <i>kastas</i> ett fel. Med <code>try</code> och <code>catch</code> tar du emot det i stället för att programmet dör.',
  elements: ['v','t','c1','c2','f','note'],
  steps: [
    { title: 'Utan skyddsnät',
      text: '<p>100 pepparkakor ska delas på nissarna. Användaren skriver <i>abc</i>, och programmet kraschar.</p>',
      code: `var elves = int.Parse(input);   // pang
Console.WriteLine(100 / elves);`,
      missed: [1],
      set: { v: elves('"abc"'), t: box(210, 20, 220, 70, 'bad', 'int.Parse', 'FormatException') },
      arrows: [ { a:'v', b:'t' } ],
      lines: ['Unhandled exception. System.FormatException']
    },
    { title: 'try: försök, catch: ta emot',
      text: '<p>Felet kastas inne i <code>try</code>. Resten av blocket hoppas över, och programmet fortsätter i <code>catch</code>.</p>',
      code: `try
{
    var elves = int.Parse(input);
    Console.WriteLine(100 / elves);
}
catch (FormatException)
{
    Console.WriteLine("Skriv en siffra");
}`,
      missed: [3], covered: [8],
      set: { t: attempt('Parse och dela'), c1: handler(40, 'catch FormatException', '"Skriv en siffra"') },
      arrows: [ { a:'v', b:'t' }, { a:'t', b:'c1', dash:true } ],
      msg: { a:'t', b:'c1', out:'FormatException' },
      after: { c1: { cls:'ok' } },
      lines: ['Skriv en siffra']
    },
    { title: 'Går det bra hoppas catch över',
      text: '<p>Med <i>4</i> nissar kastas ingenting. <code>catch</code> körs aldrig.</p>',
      code: `try
{
    var elves = int.Parse(input);
    Console.WriteLine(100 / elves);
}
catch (FormatException) { ... }`,
      covered: [3, 4],
      set: { v: elves('"4"'), t: { cls:'ok' }, c1: { cls:'box' } },
      arrows: [ { a:'v', b:'t' } ],
      lines: ['25']
    },
    { title: 'Flera catch, ett per sorts fel',
      text: '<p>Med <i>0</i> nissar går tolkningen bra, men delningen kastar ett annat fel.</p>',
      code: `catch (FormatException)
{
    Console.WriteLine("Skriv en siffra");
}
catch (DivideByZeroException)
{
    Console.WriteLine("Minst en nisse");
}`,
      covered: [5, 7],
      set: { v: elves('"0"'), t: { cls:'iface' }, c2: handler(355, 'catch DivideByZero…', '"Minst en nisse"') },
      arrows: paths,
      msg: { a:'t', b:'c2', out:'DivideByZero' },
      after: { c2: { cls:'ok' } },
      lines: ['Minst en nisse']
    },
    { title: 'Det allmänna kommer sist',
      text: '<p><code>Exception</code> fångar <b>allt</b>. Står den först kan inget av de andra nås, och kompilatorn säger ifrån.</p>',
      code: `catch (Exception) { ... }          // allt hamnar här
catch (FormatException) { ... }    // fel CS0160`,
      missed: [2],
      set: { c1: { cls:'bad', t:'catch Exception', s:'tar allt' }, c2: { cls:'lane', t:'catch FormatException', s:'nås aldrig' } },
      arrows: [ { a:'v', b:'t' }, { a:'t', b:'c1' } ]
    },
    { title: 'finally: körs alltid',
      text: '<p>Fel eller inte, <code>return</code> eller inte: <code>finally</code> körs. Här stängs pepparkaksburken.</p>',
      code: `try { ... }
catch (FormatException) { ... }
finally
{
    Console.WriteLine("Burken stängs");
}`,
      covered: [5],
      set: {
        c1: { cls:'box', t:'catch FormatException', s:'"Skriv en siffra"' }, c2: { cls:'box', t:'catch DivideByZero…', s:'"Minst en nisse"' },
        f: always('"Burken stängs"', 'ok')
      },
      arrows: toEnd,
      lines: ['25', 'Burken stängs']
    },
    { title: 'throw: kasta ett eget fel',
      text: '<p>Minus tre nissar går att räkna med, men det är nonsens. Säg ifrån direkt, med ett tydligt meddelande.</p>',
      code: `int Share(int elves)
{
    if (elves <= 0)
        throw new ArgumentOutOfRangeException(
            nameof(elves), "Minst en nisse");

    return 100 / elves;
}`,
      hl: [3, 5],
      set: { v: elves('-3'), t: attempt('Share(-3)', 'bad'), c1: { o:0 }, c2: { o:0 }, f: { o:0 }, note: box(190, 170, 260, 44, 'note bad', 'ArgumentOutOfRangeException') },
      arrows: [ { a:'v', b:'t' }, { a:'t', b:'note', color:'bad' } ]
    },
    { title: 'throw; inte throw ex;',
      text: '<p>Vill du logga och skicka felet vidare, skriv bara <code>throw;</code>. <code>throw ex;</code> <b>skriver över spåret</b>, och du ser inte längre var felet uppstod.</p>',
      code: `catch (Exception ex)
{
    Console.WriteLine(ex.Message);
    throw;          // behåller spåret
    // throw ex;    // tappar spåret
}`,
      covered: [4], missed: [5],
      set: {
        v: { o:0 }, t: { o:0 }, note: { o:0 },
        c1: handler(40, 'throw;', 'spår: Deep → Keep', 'ok'), c2: handler(355, 'throw ex;', 'spår: bara härifrån', 'bad')
      },
      arrows: []
    },
    { title: 'Svälj aldrig fel',
      text: '<p>En tom <code>catch</code> gömmer problemet. Programmet går vidare med fel data, och ingen får veta något.</p>',
      code: `try { SavePayroll(); }
catch { }   // nissarna får ingen lön, tyst`,
      missed: [2],
      set: { c1: { o:0 }, c2: { o:0 }, t: attempt('SavePayroll()', 'bad'), note: box(190, 170, 260, 44, 'note bad', 'felet försvann spårlöst') },
      arrows: []
    },
    { title: 'Vänta dig fel? Fråga först',
      text: '<p>Att användaren skriver fel är inget undantag, det är en tisdag. Då är <code>TryParse</code> tydligare.</p>',
      code: `if (int.TryParse(input, out var elves) && elves > 0)
    Console.WriteLine(100 / elves);
else
    Console.WriteLine("Skriv ett tal över 0");`,
      hl: [1, 1],
      set: { v: elves('"abc"'), t: attempt('TryParse + kontroll', 'ok'), note: { cls:'note', t:'inget undantag behövs ✓' } },
      arrows: [ { a:'v', b:'t' }, { a:'t', b:'note', color:'ok' } ],
      lines: ['Skriv ett tal över 0']
    },
    { title: 'Det här löste vi',
      text: '<p>Fånga bara det du <b>kan göra något åt</b>. Resten får bubbla uppåt till någon som kan.</p>',
      tip: '<b>Proffsens tips:</b> Testa att fel kastas: <code>Assert.Throws&lt;ArgumentOutOfRangeException&gt;(() =&gt; Share(0));</code>',
      code: `// try      försök
// catch    ta emot, specifikt före allmänt
// finally  körs alltid
// throw    kasta, "throw;" för att skicka vidare`,
      set: {
        v: { o:0 }, t: attempt('försök'), note: { o:0 },
        c1: handler(40, 'catch Specifik', 'först'), c2: handler(355, 'catch Exception', 'sist'), f: always('alltid')
      },
      arrows: toEnd.slice(1)
    }
  ]
};

/* ============ using, IDisposable AND THE GARBAGE COLLECTOR ============ */
const holder = (t, s) => box(20, 130, 170, 70, 'hero', t, s);
const resource = (s, cls = 'iface') => box(420, 130, 200, 70, cls, 'dagbok.txt', s);
const heap = (i, t, cls = 'chunk') => box(420, 40 + i * 90, 200, 50, cls, t);
const cleaner = x => box(x, 260, 80, 110, 'person', 'Städaren');

const USING = {
  id: 'using', name: 'using',
  blurb: '<b>using:</b> stänger det du öppnat, även om något går fel. Garbage collectorn städar <i>minne</i>, men filer och anslutningar måste <i>stängas</i>.',
  elements: ['app','file','o0','o1','o2','sweeper','note'],
  steps: [
    { title: 'Städaren tar hand om minnet',
      text: '<p><b>Garbage collectorn</b> letar upp objekt som ingen längre pekar på och återvinner minnet. Du behöver inte göra något.</p><p>Men den bestämmer själv <i>när</i>.</p>',
      code: `var gift = new Gift("tåg");
gift = new Gift("docka");

// ingen pekar längre på tåget`,
      hl: [2, 4],
      set: {
        app: holder('gift', 'variabeln'), o0: heap(0, 'Gift("tåg")', 'lane'), o1: heap(1, 'Gift("docka")'),
        sweeper: cleaner(300)
      },
      arrows: [ { a:'app', b:'o1' } ]
    },
    { title: 'En öppen fil är inte bara minne',
      text: '<p>Texten ligger först i en <b>buffert</b>. Stänger du inte filen kan den förbli tom, och andra kan hindras från att använda den.</p>',
      code: `var writer = new StreamWriter("dagbok.txt");
writer.Write("hej");

// filen på disken: 0 byte`,
      missed: [4],
      set: { o0: { o:0 }, o1: { o:0 }, sweeper: { o:0 }, app: holder('writer', 'buffert: "hej"'), file: resource('0 byte, öppen', 'bad') },
      arrows: [ { a:'app', b:'file', dash:true } ]
    },
    { title: 'Stänga för hand räcker inte',
      text: '<p>Kastas ett fel före <code>Dispose()</code> hoppas stängningen över.</p>',
      code: `var writer = new StreamWriter("dagbok.txt");
writer.Write("hej");
DoSomethingRisky();   // pang!
writer.Dispose();     // nås aldrig`,
      missed: [3, 4],
      set: { note: box(200, 250, 240, 44, 'note bad', 'filen blir aldrig stängd') }
    },
    { title: 'try och finally löser det',
      text: '<p>Fungerar, men det är mycket text för att säga ”stäng efter dig”.</p>',
      code: `var writer = new StreamWriter("dagbok.txt");
try
{
    writer.Write("hej");
}
finally
{
    writer.Dispose();
}`,
      covered: [8],
      set: { app: { s:'finally: Dispose()' }, file: resource('3 byte, stängd', 'ok'), note: { cls:'note', t:'stängs alltid ✓' } },
      arrows: [ { a:'app', b:'file' } ],
      msg: { a:'app', b:'file', out:'Dispose()' }
    },
    { title: 'using gör samma sak åt dig',
      text: '<p>När blocket tar slut anropas <code>Dispose()</code>, oavsett hur du lämnar det.</p>',
      code: `using (var writer = new StreamWriter("dagbok.txt"))
{
    writer.Write("hej");
}   // här stängs filen`,
      hl: [4, 4],
      set: { app: { s:'using { ... }' }, note: { t:'samma skydd, mindre kod' } },
      arrows: [ { a:'app', b:'file' } ],
      msg: { a:'app', b:'file', out:'Dispose()' }
    },
    { title: 'using var: ännu kortare',
      text: '<p>Utan klamrar stängs den när <b>det omgivande blocket</b> tar slut.</p>',
      code: `void Save()
{
    using var writer = new StreamWriter("dagbok.txt");
    writer.Write("hej");
}   // här stängs filen`,
      hl: [3, 3],
      set: { app: { s:'using var' }, note: { t:'stängs vid sista klammern' } },
      arrows: [ { a:'app', b:'file' } ]
    },
    { title: 'IDisposable: löftet bakom using',
      text: '<p><code>using</code> fungerar med allt som lovar att ha en <code>Dispose()</code>. Det gäller även dina egna klasser.</p><p>Flera stängs i <b>omvänd</b> ordning, sist öppnad först.</p>',
      code: `class Door(string name) : IDisposable
{
    public void Dispose()
        => Console.WriteLine($"stänger {name}");
}

{
    using var a = new Door("A");
    using var b = new Door("B");
    Console.WriteLine("jobbar");
}`,
      hl: [7, 11],
      set: { app: holder('block', 'öppnar A, sedan B'), file: { o:0 }, o0: heap(0, 'Door A', 'weapon'), o1: heap(1, 'Door B', 'weapon'), note: { t:'B stängs före A' } },
      arrows: [ { a:'app', b:'o0' }, { a:'app', b:'o1' } ],
      msgs: [ { a:'app', b:'o1', out:'stäng 1' }, { a:'app', b:'o0', out:'stäng 2', delay:1200 } ],
      lines: ['jobbar', 'stänger B', 'stänger A']
    },
    { title: 'Det här löste vi',
      text: '<p>Har klassen <code>Dispose()</code>, tänk <code>using</code>. Filer, strömmar och databasanslutningar är de vanligaste.</p>',
      tip: '<b>Undantaget att känna till:</b> <code>HttpClient</code> har också <code>Dispose()</code>, men skapa <i>en</i> och återanvänd den i stället för en ny per anrop.',
      code: `// minne          garbage collectorn
// filer, nät, db  using
// egen klass      : IDisposable`,
      set: { o0: { o:0 }, o1: { o:0 }, app: holder('using', 'stänger'), file: resource('stängd ✓', 'ok'), sweeper: cleaner(300), note: { o:0 } },
      arrows: [ { a:'app', b:'file' } ]
    }
  ]
};

/* ============ ACCESS MODIFIERS ============ */
const owner = (t, s, cls = 'hero') => box(115, 55, 230, 64, cls, t, s);
const seat = (right, row, name, who, ok) =>
  box(right ? 435 : 115, 170 + row * 100, right ? 185 : 230, 66, ok ? 'ok' : 'bad', name, (ok ? '✓ når den, ' : '✗ nej, ') + who);
const visitors = (child, other, farChild, farOther) => ({
  c: seat(false, 0, 'Wizard : Hero', 'barnklass', child),
  o: seat(false, 1, 'Arena', 'annan klass', other),
  fc: seat(true, 0, 'Elf : Hero', 'barnklass', farChild),
  fo: seat(true, 1, 'Shop', 'annan klass', farOther)
});

const ACCESS = {
  id: 'access', name: 'public, private …',
  blurb: '<b>Åtkomstnivåer:</b> bestämmer <i>vem som får se</i> något. Grönt får, rött får inte.',
  elements: ['l1','l2','h','c','o','fc','fo'],
  steps: [
    { title: 'Vem frågar?',
      text: '<p>Klassen <code>Hero</code> har ett fält, <code>hp</code>. Fyra andra vill åt det: en <b>barnklass</b> och en <b>annan klass</b>, i samma projekt och i ett annat.</p>',
      code: `public class Hero
{
    ??? int hp;
}`,
      hl: [3, 3],
      set: {
        l1: lane(10, 10, 390, 380, 'Projekt: Spelet'), l2: lane(420, 10, 210, 380, 'Projekt: Butiken'),
        h: owner('Hero', 'har hp'),
        c: box(115, 170, 230, 66, 'box', 'Wizard : Hero', 'barnklass'), o: box(115, 270, 230, 66, 'box', 'Arena', 'annan klass'),
        fc: box(435, 170, 185, 66, 'box', 'Elf : Hero', 'barnklass'), fo: box(435, 270, 185, 66, 'box', 'Shop', 'annan klass')
      }
    },
    { title: 'public: alla',
      text: '<p>Öppet för vem som helst, även andra projekt.</p>',
      code: `public int hp;`,
      hl: [1, 1],
      set: { h: owner('Hero', 'public hp'), ...visitors(true, true, true, true) }
    },
    { title: 'private: bara jag själv',
      text: '<p>Bara kod <b>inne i Hero</b> kommer åt det. Det här är normalvalet för fält, och det du får om du inte skriver något.</p>',
      code: `private int hp;

int hp2;   // också private`,
      hl: [1, 3],
      set: { h: owner('Hero', 'private hp'), ...visitors(false, false, false, false) }
    },
    { title: 'protected: jag och mina barn',
      text: '<p>Klasser som <b>ärver</b> får tillgång, var de än ligger.</p>',
      code: `protected int hp;`,
      hl: [1, 1],
      set: { h: owner('Hero', 'protected hp'), ...visitors(true, false, true, false) }
    },
    { title: 'internal: samma projekt',
      text: '<p>Alla i <b>samma projekt</b> (egentligen samma <i>assembly</i>), ingen utanför.</p><p>I VB.NET heter det <code>Friend</code>.</p>',
      code: `internal int hp;`,
      hl: [1, 1],
      set: { h: owner('Hero', 'internal hp'), ...visitors(true, true, false, false) }
    },
    { title: 'Bjud in testprojektet',
      text: '<p>Ett projekt kan peka ut <b>vänner</b> som får se det som är <code>internal</code>. Det används mest för att testa utan att göra allt <code>public</code>.</p><p><small>C++ har ett ord som heter <code>friend</code>, men det öppnar det <i>privata</i> för en utpekad klass. Inte samma sak.</small></p>',
      code: `// i projektet Spelet
[assembly: InternalsVisibleTo("Spelet.Tests")]`,
      hl: [2, 2],
      set: { l2: { t:'Spelet.Tests' }, fc: { o:0 }, fo: box(435, 270, 185, 66, 'ok', 'Spelet.Tests', '✓ inbjuden vän') }
    },
    { title: 'protected internal: barn ELLER projekt',
      text: '<p>Räcker att <b>en</b> av sakerna stämmer.</p>',
      code: `protected internal int hp;`,
      hl: [1, 1],
      set: { l2: { t:'Projekt: Butiken' }, h: owner('Hero', 'protected internal hp'), ...visitors(true, true, true, false), fc: { ...seat(true, 0, 'Elf : Hero', 'barnklass', true), o:1 } }
    },
    { title: 'private protected: barn OCH projekt',
      text: '<p><b>Båda</b> måste stämma: ett barn, i samma projekt.</p>',
      code: `private protected int hp;`,
      hl: [1, 1],
      set: { h: owner('Hero', 'private protected hp'), ...visitors(true, false, false, false) }
    },
    { title: 'Property: läsa öppet, skriva stängt',
      text: '<p>Det vanligaste i verkligheten. Alla får <b>se</b> hur mycket hp hjälten har, men bara hjälten får <b>ändra</b> det.</p>',
      code: `public int Hp { get; private set; }

public void Hit(int damage) => Hp -= damage;`,
      hl: [1, 1],
      set: {
        h: owner('Hero', 'get och set', 'ok'),
        c: seat(false, 0, 'Wizard : Hero', 'kan läsa', true), o: seat(false, 1, 'Arena', 'kan läsa', true),
        fc: seat(true, 0, 'Elf : Hero', 'kan läsa', true), fo: seat(true, 1, 'Shop', 'kan läsa', true)
      }
    },
    { title: 'Det här löste vi',
      text: '<p>Börja så <b>stängt</b> som möjligt och öppna när det behövs. Det du inte visar kan ingen råka förstöra.</p>',
      tip: '<b>Utan nyckelord:</b> medlemmar i en klass blir <code>private</code>, och en klass på toppnivå blir <code>internal</code>.',
      code: `// public              alla
// protected internal  barn eller projekt
// internal            projekt
// protected           barn
// private protected   barn och projekt
// private             bara klassen`,
      set: { h: owner('Hero', 'private tills annat behövs'), ...visitors(false, false, false, false) }
    }
  ]
};

/* ============ static, sealed, abstract, readonly, partial ============ */
const top1 = (t, s, cls = 'hero') => box(205, 40, 230, 64, cls, t, s);
const low = (right, t, s, cls = 'box') => box(right ? 360 : 50, 220, 230, 70, cls, t, s);

const MODIFIERS = {
  id: 'modifiers', name: 'static, sealed …',
  blurb: '<b>Andra nyckelord:</b> de styr inte vem som får se, utan <i>hur klassen får användas</i>.',
  elements: ['a','b','c','note'],
  steps: [
    { title: 'static: en för alla',
      text: '<p>Ett vanligt fält finns en gång <b>per objekt</b>. Ett <code>static</code> fält finns <b>en enda gång</b>, på klassen.</p>',
      code: `class Elf
{
    public static int Count;
    private readonly string _name;

    public Elf(string name) { _name = name; Count++; }
}

new Elf("Pip");
new Elf("Nils");
Console.WriteLine(Elf.Count);`,
      hl: [3, 3],
      set: { a: top1('Elf.Count = 2', 'delas av alla'), b: low(false, 'Elf', '_name = "Pip"'), c: low(true, 'Elf', '_name = "Nils"') },
      arrows: [ { a:'b', b:'a' }, { a:'c', b:'a' } ],
      lines: ['2']
    },
    { title: 'static class: inga objekt alls',
      text: '<p>En verktygslåda med metoder. Den går inte att skapa med <code>new</code>.</p>',
      code: `static class Moms
{
    public static decimal Lagg(decimal p) => p * 1.25m;
}

Moms.Lagg(100);
new Moms();      // fel CS0712`,
      covered: [6], missed: [7],
      set: { a: top1('static class Moms', 'Moms.Lagg(100)'), b: { o:0 }, c: { o:0 }, note: box(205, 220, 230, 44, 'note bad', 'new Moms() går inte') }
    },
    { title: 'readonly: sätts en gång',
      text: '<p>Får bara få sitt värde där det deklareras eller i konstruktorn.</p>',
      code: `private readonly string _name;

public Elf(string name) => _name = name;   // ok

void Rename() => _name = "Bo";             // fel CS0191`,
      covered: [3], missed: [5],
      set: { a: top1('_name', 'låst efter konstruktorn'), note: { t:'går inte att byta namn' } }
    },
    { title: 'sealed: ingen får ärva',
      text: '<p>Stopp i släktträdet. Bra när en klass inte är byggd för att byggas vidare på.</p>',
      code: `sealed class Safe { }

class Fake : Safe { }   // fel CS0509`,
      missed: [3],
      set: { a: top1('sealed Safe', 'förseglad'), note: { o:0 }, b: box(205, 220, 230, 70, 'bad', 'Fake : Safe', 'får inte ärva') },
      arrows: [ { a:'b', b:'a', color:'bad', dash:true, label:'nej' } ]
    },
    { title: 'abstract: måste ärvas',
      text: '<p>Tvärtom mot <code>sealed</code>. Klassen är en halvfärdig mall: den går inte att skapa, och barnen <b>måste</b> fylla i luckan.</p>',
      code: `abstract class Toy
{
    public abstract string Sound();
}

class Car : Toy
{
    public override string Sound() => "brum";
}

Toy toy = new Car();   // ok
new Toy();             // fel CS0144`,
      covered: [11], missed: [12],
      set: { a: top1('abstract Toy', 'Sound() saknar kropp', 'iface'), b: low(false, 'Car : Toy', 'brum', 'ok'), c: low(true, 'Doll : Toy', 'mamma', 'ok') },
      arrows: [ { a:'b', b:'a', label:'ärver' }, { a:'c', b:'a', label:'ärver' } ],
      lines: ['brum']
    },
    { title: 'partial: en klass i flera filer',
      text: '<p>Kompilatorn syr ihop delarna till <b>en</b> klass. Vanligt när ett verktyg genererar ena halvan och du skriver den andra.</p>',
      code: `// Sleigh.Load.cs
partial class Sleigh { public void Load() { } }

// Sleigh.Fly.cs
partial class Sleigh { public void Fly() { } }`,
      hl: [2, 5],
      set: { a: top1('class Sleigh', 'Load() och Fly()', 'ok'), b: low(false, 'Sleigh.Load.cs', 'partial'), c: low(true, 'Sleigh.Fly.cs', 'partial') },
      arrows: [ { a:'b', b:'a' }, { a:'c', b:'a' } ]
    },
    { title: 'Det här löste vi',
      text: '<p>Varje ord är ett löfte som <b>kompilatorn håller åt dig</b>.</p>',
      tip: '<b>Proffsens tips:</b> Var försiktig med <code>static</code> fält som ändras. Alla delar dem, så tester kan börja påverka varandra.',
      code: `// static    en för alla
// readonly  sätts en gång
// sealed    får inte ärvas
// abstract  måste ärvas
// partial   delad på flera filer`,
      set: { a: top1('class', 'med löften'), b: low(false, 'sealed', 'får inte ärvas'), c: low(true, 'abstract', 'måste ärvas') },
      arrows: []
    }
  ]
};

/* ============ FROM C# TO THE PROCESSOR ============ */
const stageAt = (i, t, s, cls = 'hero') => box(20, 20 + i * 100, 210, 60, cls, t, s);
const view = (i, t, cls = 'chunk') => box(300, 28 + i * 100, 320, 44, cls, t);
const down = [ { a:'s0', b:'s1', label:'kompilator' }, { a:'s1', b:'s2', label:'JIT' }, { a:'s2', b:'s3' } ];

const DOTNET = {
  id: 'dotnet', name: 'Från C# till CPU',
  blurb: '<b>Så körs din kod:</b> processorn förstår inte C#. Koden översätts i <i>två</i> steg: först till IL, sedan till maskinkod.',
  elements: ['s0','s1','s2','s3','v0','v1','v2','v3','note'],
  steps: [
    { title: 'Du skriver C#',
      text: '<p>C# är skrivet för <b>människor</b>. Processorn har ingen aning om vad en klass eller en metod är.</p>',
      code: `public static int Add(int a, int b) => a + b;`,
      hl: [1, 1],
      set: { s0: stageAt(0, 'C#', 'det du skriver'), v0: view(0, 'int Add(a, b) => a + b;') }
    },
    { title: 'Kompilatorn gör IL',
      text: '<p><code>dotnet build</code> översätter till <b>IL</b> (Intermediate Language), ett mellanspråk som ingen processor kör direkt.</p>',
      code: `// IL för Add
ldarg.0    // lägg a på stacken
ldarg.1    // lägg b på stacken
add        // lägg ihop de två översta
ret        // lämna svaret`,
      hl: [2, 5],
      set: { s1: stageAt(1, 'IL', 'i en .dll', 'iface'), v1: view(1, 'ldarg.0  ldarg.1  add  ret') },
      arrows: down.slice(0, 1),
      msg: { a:'s0', b:'s1', out:'build' }
    },
    { title: 'Assembly är inte assembler',
      text: '<p>Filen med IL, din <code>.dll</code>, kallas i .NET för en <b>assembly</b>. Det låter som <i>assembler</i> men är något helt annat.</p><p>Det är den gränsen <code>internal</code> menar.</p>',
      code: `bin/Debug/net10.0/MittProgram.dll
//  assembly = det färdigbyggda paketet
//  assembler = maskinkod i läsbar form`,
      hl: [1, 2],
      set: { note: box(300, 320, 320, 44, 'note', 'assembly = din .dll') },
      arrows: down.slice(0, 1)
    },
    { title: 'Flera språk, samma IL',
      text: '<p>F# och VB.NET översätts till <b>samma</b> mellanspråk. Därför kan ett C#-program använda ett bibliotek skrivet i F#.</p>',
      code: `C#     ──┐
F#     ──┼──►  IL  ──►  .NET
VB.NET ──┘`,
      set: { s0: { t:'C#, F#, VB.NET', s:'olika språk' }, note: { o:0 } },
      arrows: down.slice(0, 1)
    },
    { title: 'JIT: översätt när det behövs',
      text: '<p>När programmet startar tar <b>.NET-runtimen</b> (CLR) över. Dess <b>JIT-kompilator</b> (Just In Time) gör maskinkod av en metod <i>första gången den anropas</i>.</p><p>Metoder som används ofta kan den göra om med mer optimering. Samma runtime sköter också garbage collectorn.</p>',
      code: `; Add, optimerad (Release, x64, Linux)
lea      eax, [rdi+rsi]
ret`,
      hl: [2, 3],
      set: { s0: { t:'C#', s:'det du skriver' }, s2: stageAt(2, 'Maskinkod', 'för just din dator', 'weapon'), v2: view(2, 'lea eax,[rdi+rsi]   ret') },
      arrows: down.slice(0, 2),
      msg: { a:'s1', b:'s2', out:'JIT' }
    },
    { title: 'Assembler: maskinkod du kan läsa',
      text: '<p><code>lea</code> och <code>ret</code> är namn på instruktioner. Här räcker en enda <code>lea</code> för att räkna ihop <code>a</code> och <code>b</code> och lägga svaret i rätt register.</p>',
      code: `lea eax, [rdi+rsi]   ; eax = rdi + rsi
ret                  ; hoppa tillbaka

; rdi = a,  rsi = b,  eax = svaret`,
      hl: [1, 4],
      set: { v2: { cls:'ok' } },
      arrows: down.slice(0, 2)
    },
    { title: 'Längst ner: ettor och nollor',
      text: '<p>Varje instruktion är bara några <b>byte</b>. Hela <code>Add</code> blev fyra. Det är dem processorn faktiskt läser.</p>',
      code: `8D 04 37   // lea eax, [rdi+rsi]
C3         // ret`,
      hl: [1, 2],
      set: { v2: { cls:'chunk' }, s3: stageAt(3, 'Processorn', 'kör bytes', 'bad'), v3: view(3, '10001101 00000100 00110111 …', 'ok') },
      arrows: down,
      msg: { a:'s2', b:'s3', out:'8D 04 37' }
    },
    { title: 'Varför omvägen?',
      text: '<p>Samma <code>.dll</code> kan köras på olika datorer, bara de har .NET. Varje JIT gör <b>sin egen</b> maskinkod.</p><p>På Windows eller en Mac med Apple-krets ser raderna längst ner annorlunda ut.</p>',
      code: `// en och samma MittProgram.dll
dotnet MittProgram.dll   // Windows, x64
dotnet MittProgram.dll   // Linux, x64
dotnet MittProgram.dll   // Mac, ARM64`,
      hl: [2, 4],
      set: { v2: view(2, 'olika på olika datorer', 'note'), v3: view(3, 'olika på olika datorer', 'note'), v1: { cls:'ok', t:'samma IL överallt' } },
      arrows: down
    },
    { title: 'Native AOT: allt på en gång',
      text: '<p>Man kan också göra maskinkoden redan <b>vid bygget</b>. Programmet startar snabbare, men filen fungerar bara på den plattform den byggdes för.</p>',
      code: `<PropertyGroup>
  <PublishAot>true</PublishAot>
</PropertyGroup>

dotnet publish -r linux-x64`,
      hl: [2, 5],
      set: { s1: { o:0 }, v1: { o:0 }, v2: view(2, 'färdig redan vid bygget', 'ok'), v3: view(3, 'bara för linux-x64') },
      arrows: [ { a:'s0', b:'s2', label:'publish' }, { a:'s2', b:'s3' } ]
    },
    { title: 'Det här löste vi',
      text: '<p><b>C#</b> → kompilatorn → <b>IL</b> → JIT → <b>maskinkod</b> → processorn.</p>',
      tip: '<b>Titta själv:</b> på <b>sharplab.io</b> kan du skriva C# och se IL och assembler bredvid. Välj <b>Release</b>, i Debug blir det fler rader.',
      code: `// bygget:   C#  → IL         (en gång)
// körning:  IL  → maskinkod  (per metod, vid behov)`,
      set: {
        s1: stageAt(1, 'IL', 'i en .dll', 'iface'), v0: view(0, 'int Add(a, b) => a + b;'),
        v1: view(1, 'ldarg.0  ldarg.1  add  ret'), v2: view(2, 'lea eax,[rdi+rsi]   ret'), v3: view(3, '10001101 00000100 00110111 …')
      },
      arrows: down
    }
  ]
};

const PATTERNS = [DOTNET, LOOPS, CHOICES, TERNARY, SWITCHEXPR, VALUES, NULLS, ARRAYS, STACKQUEUE, LOOKUP, CTOR, TRYCATCH, USING, ACCESS, MODIFIERS];
