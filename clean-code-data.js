/* Content for the clean code guide. Each step only lists what changes; the rest is inherited. */

const chunk = (y, t, x = 140, w = 360) => ({ x, y, w, h:34, o:1, cls:'chunk', t, s:'' });
const box = (x, y, w, h, cls, t, s = '') => ({ x, y, w, h, o:1, cls, t, s });

/* ============ EXTRACT METHOD ============ */
const EXTRACT = {
  id: 'extract', name: 'Extract Method', codeTitle: 'Receipt.cs',
  blurb: '<b>Extract Method:</b> flytta en bit av en lång metod till en egen metod med ett namn som berättar vad biten gör. Programmet beter sig exakt likadant.',
  elements: ['main','calc','disc','print','note'],
  steps: [
    { title: 'En metod som gör allt',
      text: '<p><code>PrintReceipt</code> räknar, ger rabatt <i>och</i> skriver ut. Den fungerar, men du måste läsa varje rad för att förstå vad den gör.</p><p>Namnet säger dessutom bara en tredjedel av sanningen.</p>',
      code: `void PrintReceipt(List<Item> items)
{
    // räkna ihop summan
    int total = 0;
    foreach (var item in items)
        total += item.Price * item.Quantity;

    // ge rabatt
    if (total > 500)
        total -= total / 10;

    // skriv ut
    foreach (var item in items)
        Console.WriteLine($"{item.Quantity} x {item.Name}");
    Console.WriteLine($"Att betala: {total} kr");
}`,
      lines: ['2 x Kaffe', '1 x Bryggare', 'Att betala: 549 kr'],
      set: {
        main:  box(100, 20, 440, 340, 'hero', 'PrintReceipt', 'gör tre saker'),
        calc:  chunk(100, 'total += item.Price * ...'),
        disc:  chunk(170, 'if (total > 500) ...'),
        print: chunk(240, 'Console.WriteLine(...)')
      }
    },
    { title: 'Kommentarerna avslöjar bitarna',
      text: '<p>Titta på kommentarerna: <i>räkna ihop</i>, <i>ge rabatt</i>, <i>skriv ut</i>. Varje kommentar är en rubrik över en egen liten uppgift.</p><p><b>Tumregel:</b> när du vill skriva en kommentar över ett kodblock, testa att göra den till ett metodnamn i stället.</p>',
      code: `void PrintReceipt(List<Item> items)
{
    // räkna ihop summan      <- en uppgift
    int total = 0;
    foreach (var item in items)
        total += item.Price * item.Quantity;

    // ge rabatt              <- en till
    if (total > 500)
        total -= total / 10;

    // skriv ut               <- och en till
    ...
}`,
      keepOut: true,
      set: { main: { cls:'hero bad' } }
    },
    { title: 'Bryt ut: CalculateTotal',
      text: '<p>Markera raderna och flytta ut dem. Det nya metodnamnet ersätter kommentaren.</p><p>Lägg märke till vad som går <b>in</b> (listan) och vad som kommer <b>ut</b> (summan).</p>',
      code: `int CalculateTotal(List<Item> items)
{
    int total = 0;
    foreach (var item in items)
        total += item.Price * item.Quantity;
    return total;
}`,
      hl: [1, 7],
      set: { calc: box(10, 60, 170, 70, 'weapon', 'CalculateTotal', 'räknar'), main: { x:220, w:400 }, disc: { x:240 }, print: { x:240 } },
      arrows: [ { a:'main', b:'calc' } ]
    },
    { title: 'Bryt ut: ApplyDiscount',
      text: '<p>Rabattregeln får ett eget hem. Ändras regeln vet du direkt var du ska leta, och du kan testa den för sig.</p>',
      code: `int ApplyDiscount(int total)
{
    if (total > 500)
        return total - total / 10;

    return total;
}`,
      hl: [1, 7],
      set: { disc: box(10, 160, 170, 70, 'weapon', 'ApplyDiscount', 'rabattregeln') },
      arrows: [ { a:'main', b:'calc' }, { a:'main', b:'disc' } ]
    },
    { title: 'Bryt ut: Print',
      text: '<p>Till sist utskriften. Nu vet bara <code>Print</code> hur ett kvitto ser ut.</p>',
      code: `void Print(List<Item> items, int total)
{
    foreach (var item in items)
        Console.WriteLine($"{item.Quantity} x {item.Name}");
    Console.WriteLine($"Att betala: {total} kr");
}`,
      hl: [1, 6],
      set: { print: box(10, 260, 170, 70, 'weapon', 'Print', 'skriver ut') },
      arrows: [ { a:'main', b:'calc' }, { a:'main', b:'disc' }, { a:'main', b:'print' } ]
    },
    { title: 'Metoden läses som en innehållsförteckning',
      text: '<p>Tre rader, och du förstår hela flödet utan en enda kommentar. Vill du veta <i>hur</i>, går du in i rätt metod.</p><p>Utskriften är exakt densamma som förut. Det är det som gör det till <b>refactoring</b>.</p>',
      code: `void PrintReceipt(List<Item> items)
{
    int total = CalculateTotal(items);
    int toPay = ApplyDiscount(total);
    Print(items, toPay);
}`,
      hl: [3, 5],
      set: { main: { cls:'hero ok', s:'berättar vad, inte hur' }, note: box(320, 300, 200, 44, 'note', 'Samma resultat ✓') },
      arrows: [ { a:'main', b:'calc' }, { a:'main', b:'disc' }, { a:'main', b:'print' } ],
      msgs: [
        { a:'main', b:'calc', out:'items', back:'610' },
        { a:'main', b:'disc', out:'610', back:'549', delay:2400 },
        { a:'main', b:'print', out:'549', delay:4800 }
      ],
      lines: ['2 x Kaffe', '1 x Bryggare', 'Att betala: 549 kr']
    },
    { title: 'Det här löste vi',
      text: '<p>En metod, en uppgift. Ett bra metodnamn är dokumentation som inte kan bli gammal lika lätt som en kommentar.</p>',
      tip: '<b>Proffsens tips:</b> Låt verktyget göra jobbet. Markera raderna och tryck <b>Ctrl+R, Ctrl+M</b> i Visual Studio, eller <b>Ctrl+.</b> i VS Code. Kör testerna före och efter, så vet du att inget ändrades.',
      code: `// Extract Method i en mening:
// ge en bit kod ett namn,
// utan att ändra vad programmet gör.`,
      keepOut: true,
      arrows: [ { a:'main', b:'calc' }, { a:'main', b:'disc' }, { a:'main', b:'print' } ]
    }
  ]
};

/* ============ RENAME ============ */
const NAMES = (y, from) => chunk(y, from, 180, 280);
const RENAMED = (y, to) => ({ x:180, y, w:280, h:34, o:1, cls:'note', t:to, s:'' });

const RENAME = {
  id: 'rename', name: 'Rename', codeTitle: 'Price.cs',
  blurb: '<b>Rename:</b> byt kryptiska namn mot namn som säger vad värdet betyder. Billigaste förbättringen som finns.',
  elements: ['who','p','v','q','t','x','m'],
  steps: [
    { title: 'Vad gör den här?',
      text: '<p>Koden är kort och korrekt. Men vad är <code>p</code>? Pris? Procent? Poäng?</p><p>Läsaren måste <b>gissa</b>, och gissningar blir buggar.</p>',
      code: `decimal Calc(decimal p, decimal v, int q)
{
    var t = p * q;
    var x = t * v;
    return t + x;
}`,
      hl: [1, 5],
      set: {
        who: box(180, 10, 280, 60, 'hero bad', 'Calc(...)', 'räknar … något'),
        p: NAMES(80, 'p  = ???'), v: NAMES(135, 'v  = ???'), q: NAMES(190, 'q  = ???'),
        t: NAMES(245, 't  = ???'), x: NAMES(300, 'x  = ???')
      }
    },
    { title: 'p blir price',
      text: '<p>Börja med det du vet säkert. <code>p</code> är priset för en vara.</p><p>Byt med verktygets rename, inte med sök-och-ersätt. Verktyget vet vilka <code>p</code> som är samma variabel.</p>',
      code: `decimal Calc(decimal price, decimal v, int q)
{
    var t = price * q;
    var x = t * v;
    return t + x;
}`,
      hl: [1, 3],
      set: { p: RENAMED(80, 'price') }
    },
    { title: 'v blir vatRate, inte bara vat',
      text: '<p><code>vat</code> är bättre än <code>v</code>, men är det momsen i <i>kronor</i> eller i <i>procent</i>?</p><p><code>vatRate</code> säger att det är en andel, till exempel <code>0.25</code>. Ett bra namn svarar på följdfrågan innan den ställs.</p>',
      code: `decimal Calc(decimal price, decimal vatRate, int q)
{
    var t = price * q;
    var x = t * vatRate;
    return t + x;
}`,
      hl: [4, 4],
      set: { v: RENAMED(135, 'vatRate') }
    },
    { title: 'q, t och x får namn',
      text: '<p><code>quantity</code>, <code>net</code> (summan utan moms) och <code>vatAmount</code> (momsen i kronor).</p><p>Nu syns skillnaden mellan andelen och beloppet direkt i namnen.</p>',
      code: `decimal Calc(decimal price, decimal vatRate, int quantity)
{
    var net = price * quantity;
    var vatAmount = net * vatRate;
    return net + vatAmount;
}`,
      hl: [3, 5],
      set: { q: RENAMED(190, 'quantity'), t: RENAMED(245, 'net'), x: RENAMED(300, 'vatAmount') }
    },
    { title: 'Metoden får också ett namn',
      text: '<p><code>Calc</code> räknar vad? Nu kan anropet läsas som en mening: <code>TotalWithVat(...)</code>.</p>',
      code: `decimal TotalWithVat(decimal price, decimal vatRate, int quantity)
{
    var net = price * quantity;
    var vatAmount = net * vatRate;
    return net + vatAmount;
}`,
      hl: [1, 1],
      set: { who: { cls:'hero ok', t:'TotalWithVat(...)', s:'summa inklusive moms' } },
      lines: ['TotalWithVat(100, 0.25m, 2) = 250,00']
    },
    { title: 'Magiska tal får namn',
      text: '<p><code>0.25m</code> mitt i koden är ett <b>magiskt tal</b>. Varför just 0,25?</p><p>En konstant förklarar talet, och momsen går att ändra på <i>ett</i> ställe.</p>',
      code: `const decimal StandardVatRate = 0.25m;

var total = TotalWithVat(
    price: 100,
    vatRate: StandardVatRate,
    quantity: 2);`,
      hl: [1, 1],
      set: { m: box(480, 135, 150, 60, 'weapon', 'StandardVatRate', '0.25m') },
      arrows: [ { a:'m', b:'v' } ],
      lines: ['TotalWithVat(100, 0.25m, 2) = 250,00']
    },
    { title: 'Det här löste vi',
      text: '<p>Samma matematik, samma svar: <b>200 + 50 = 250</b>. Det enda som ändrats är hur lätt koden är att förstå.</p>',
      tip: '<b>Proffsens tips:</b> Byt namn med <b>F2</b> i VS Code eller <b>Ctrl+R, Ctrl+R</b> i Visual Studio. Korta namn som <code>i</code> i en loop går bra. Ju längre en variabel lever, desto tydligare namn behöver den.',
      code: `// Ett bra namn svarar på:
// Vad är det?  price
// Vilken enhet eller form?  vatRate, vatAmount
// Varför finns det?  StandardVatRate`,
      keepOut: true,
      arrows: [ { a:'m', b:'v' } ]
    }
  ]
};

/* ============ MAGIC NUMBERS ============ */
const TICKET = `decimal TicketPrice(int age, int count)
{
    decimal price = 120;
    if (age < 18)  price *= 0.5m;
    if (age >= 65) price *= 0.7m;
    return price * count * 1.06m;
}`;

const MAGIC = {
  id: 'magic', name: 'Magiska tal',
  blurb: '<b>Magiska tal:</b> siffror mitt i koden utan förklaring. Ge dem namn, så berättar koden varför.',
  elements: ['who','n1','n2','n3','n4','n5','note'],
  steps: [
    { title: 'Vad betyder siffrorna?',
      text: '<p>En biobiljett räknas ut. Men varför 120? Varför 0,7? Och vad är 1,06?</p><p>Den som skrev koden visste. Nästa person får gissa.</p>',
      code: TICKET, hl: [3, 6],
      set: {
        who: box(180, 10, 280, 60, 'hero bad', 'TicketPrice(...)', 'full av gåtor'),
        n1: NAMES(80, '120    = ???'), n2: NAMES(135, '18     = ???'), n3: NAMES(190, '0.5m   = ???'),
        n4: NAMES(245, '65, 0.7m = ???'), n5: NAMES(300, '1.06m  = ???')
      }
    },
    { title: 'Priset och åldern får namn',
      text: '<p>En <code>const</code> är ett värde med ett namn som inte kan ändras när programmet körs.</p>',
      code: `const decimal BasePrice = 120;
const int AdultAge = 18;`,
      hl: [1, 2],
      set: { n1: RENAMED(80, 'BasePrice = 120'), n2: RENAMED(135, 'AdultAge = 18') }
    },
    { title: 'Rabatterna också',
      text: '<p><code>0.5m</code> var barnpriset och <code>0.7m</code> pensionärspriset. Nu syns det.</p>',
      code: `const decimal ChildFactor = 0.5m;
const int SeniorAge = 65;
const decimal SeniorFactor = 0.7m;`,
      hl: [1, 3],
      set: { n3: RENAMED(190, 'ChildFactor = 0.5m'), n4: RENAMED(245, 'SeniorAge, SeniorFactor') }
    },
    { title: '1.06 var momsen',
      text: '<p>Biobiljetter har 6 % moms. Utan namn hade någon kunnat ”rätta” det till 1,25.</p>',
      code: `const decimal CinemaVatFactor = 1.06m;

decimal TicketPrice(int age, int count)
{
    var price = BasePrice;
    if (age < AdultAge)   price *= ChildFactor;
    if (age >= SeniorAge) price *= SeniorFactor;
    return price * count * CinemaVatFactor;
}`,
      hl: [3, 9],
      set: { n5: RENAMED(300, 'CinemaVatFactor = 1.06m'), who: { cls:'hero ok', s:'går att läsa som text' } },
      lines: ['TicketPrice(10, 2) = 127,20']
    },
    { title: 'Ändra på ett ställe',
      text: '<p>Pensionärsrabatten ska gälla från 67. <b>En rad</b> ändras, hur många ställen som än använder den.</p>',
      code: `const int SeniorAge = 67;   // var 65`,
      hl: [1, 1],
      set: { n4: { t:'SeniorAge = 67' }, note: box(480, 245, 150, 44, 'note', 'en ändring ✓') }
    },
    { title: 'Alla siffror är inte magiska',
      text: '<p><code>0</code>, <code>1</code> och <code>/ 100</code> för procent förklarar sig själva.</p><p>Värden som ändras ofta, som priser, mår ännu bättre i en <b>inställningsfil</b> eller databas.</p>',
      code: `for (int i = 0; i < items.Count; i++)  // ok
var percent = part * 100 / total;       // ok

if (status == 3)                        // magiskt!
if (status == OrderStatus.Shipped)      // enum`,
      hl: [4, 5],
      set: { note: { o:0 } }
    },
    { title: 'Det här löste vi',
      text: '<p>Fråga dig: <i>förstår en ny kollega varför det står just den siffran?</i> Om inte, ge den ett namn.</p>',
      tip: '<b>Proffsens tips:</b> Döp efter <b>betydelsen</b>, inte värdet. <code>SeniorAge</code> håller även när det blir 67. <code>SixtyFive</code> gör det inte.',
      code: `// siffran säger vad
// namnet säger varför`,
      keepOut: true
    }
  ]
};

/* ============ REUSABLE CODE AND HELPER CLASSES ============ */
const user = (x, t, s) => box(x, 20, 180, 110, 'hero', t, s);
const CALLS = [ { a:'rec', b:'price' }, { a:'inv', b:'price' }, { a:'shop', b:'price' } ];

const REUSE = {
  id: 'reuse', name: 'Återanvändbar kod',
  blurb: '<b>Återanvändbar kod:</b> skriv en regel på <i>ett</i> ställe och låt alla andra använda den. En <b>helper-klass</b> samlar små hjälpmetoder om samma sak.',
  elements: ['rec','inv','shop','c1','c2','c3','price','date','mail','note'],
  steps: [
    { title: 'Samma rad på tre ställen',
      text: '<p>Kvittot, fakturan och webbshoppen räknar alla ut priset med moms. Någon har <b>kopierat och klistrat</b>.</p>',
      code: `// Receipt.cs
var total = price * 1.25m;

// Invoice.cs
var total = price * 1.25m;

// WebShop.cs
var total = price * 1.25m;`,
      hl: [2, 2],
      set: {
        rec: user(20, 'Receipt', 'kvittot'), inv: user(230, 'Invoice', 'fakturan'), shop: user(440, 'WebShop', 'butiken'),
        c1: chunk(80, 'price * 1.25m', 30, 160), c2: chunk(80, 'price * 1.25m', 240, 160), c3: chunk(80, 'price * 1.25m', 450, 160)
      }
    },
    { title: 'Regeln ändras',
      text: '<p>Nu ska priset avrundas till hela kronor. Kvittot och fakturan rättas. <b>Webbshoppen glöms bort.</b></p><p>Kunden ser ett pris i butiken och ett annat på kvittot.</p>',
      code: `// Receipt.cs
var total = Math.Round(price * 1.25m);

// Invoice.cs
var total = Math.Round(price * 1.25m);

// WebShop.cs
var total = price * 1.25m;   // glömd!`,
      missed: [8],
      set: { c1: { t:'Round(...)' }, c2: { t:'Round(...)' }, shop: { cls:'hero bad', s:'visar gammalt pris' } },
      lines: ['Webbshop: 123,75 kr', 'Kvitto:   124 kr']
    },
    { title: 'Samla regeln i en helper',
      text: '<p>Flytta regeln till <b>en</b> metod i en egen klass. Den är <code>static</code> eftersom den inte behöver minnas något mellan anropen.</p>',
      code: `static class PriceHelper
{
    const decimal VatRate = 0.25m;

    public static decimal WithVat(decimal price)
        => Math.Round(price * (1 + VatRate));
}`,
      hl: [5, 6],
      set: {
        price: box(220, 250, 200, 100, 'weapon', 'PriceHelper', 'WithVat(price)'),
        c1: { x:240, y:300, o:0 }, c2: { x:240, y:300, o:0 }, c3: { x:240, y:300, o:0 },
        shop: { cls:'hero', s:'butiken' }
      }
    },
    { title: 'Alla frågar samma ställe',
      text: '<p>Tre användare, en regel. Nu <b>kan</b> de inte svara olika.</p>',
      code: `// Receipt.cs, Invoice.cs, WebShop.cs
var total = PriceHelper.WithVat(price);`,
      hl: [2, 2],
      arrows: CALLS,
      msgs: [
        { a:'rec', b:'price', out:'99', back:'124' },
        { a:'inv', b:'price', out:'99', back:'124' },
        { a:'shop', b:'price', out:'99', back:'124' }
      ],
      set: { rec: { cls:'hero ok' }, inv: { cls:'hero ok' }, shop: { cls:'hero ok' }, note: box(440, 280, 180, 44, 'note', 'En ändring räcker ✓') },
      lines: ['Webbshop: 124 kr', 'Kvitto:   124 kr']
    },
    { title: 'Fällan: skräplådan',
      text: '<p>Det är lätt att slänga in allt möjligt i en klass som heter <code>Helper</code>. Snart vet ingen vad som finns där, och alla beror på den.</p>',
      code: `static class Helper          // hjälper med vad?
{
    public static decimal WithVat(...)
    public static void SendEmail(...)
    public static int WeekNumber(...)
    public static int RollDice(...)
}`,
      missed: [1],
      set: { price: { x:170, w:300, cls:'bad', t:'Helper', s:'moms, mejl, datum, tärning …' }, note: { o:0 } },
      arrows: CALLS
    },
    { title: 'Dela efter ämne',
      text: '<p>Ett namn per ämne. Mejlet blir en <b>vanlig klass</b>, eftersom den behöver en server och du vill kunna byta ut den i tester.</p>',
      code: `static class PriceHelper { ... }
static class DateHelper  { ... }

// behöver en server: vanlig klass
class EmailSender : IEmailSender { ... }`,
      hl: [1, 5],
      set: {
        price: { x:20, y:250, w:180, cls:'weapon', t:'PriceHelper', s:'priser och moms' },
        date: box(230, 250, 180, 100, 'weapon', 'DateHelper', 'datum och veckor'),
        mail: box(440, 250, 180, 100, 'iface', 'EmailSender', 'skickar mejl')
      },
      arrows: [ { a:'rec', b:'price' }, { a:'inv', b:'date' }, { a:'inv', b:'mail' }, { a:'shop', b:'price' } ]
    },
    { title: 'Bonus: extension method',
      text: '<p>Med <code>this</code> framför första parametern kan du skriva anropet som om metoden hörde till typen.</p>',
      code: `static class PriceExtensions
{
    public static decimal WithVat(this decimal price)
        => Math.Round(price * 1.25m);
}

var total = price.WithVat();`,
      hl: [3, 3],
      set: { price: { t:'PriceExtensions', s:'price.WithVat()' } },
      arrows: [ { a:'rec', b:'price' }, { a:'shop', b:'price' } ]
    },
    { title: 'Det här löste vi',
      text: '<p><b>DRY</b>, <i>Don\'t Repeat Yourself</i>: varje regel ska ha ett enda hem.</p>',
      tip: '<b>Proffsens tips:</b> Två lika rader är inte alltid samma regel. Vänta gärna till tredje gången, och fråga: <i>om den ena ändras, måste den andra också göra det?</i>',
      code: `// En bra helper:
// - har ett namn som säger ämnet
// - minns inget mellan anropen
// - är lätt att testa för sig`,
      arrows: [ { a:'rec', b:'price' }, { a:'shop', b:'price' } ]
    }
  ]
};

/* ============ CYCLOMATIC COMPLEXITY ============ */
const SHIPPING = `int ShippingCost(int total, bool isMember, string country)
{
    if (total >= 500)
        return 0;

    if (isMember)
        return 29;

    switch (country)
    {
        case "SE": return 49;
        case "NO": return 79;
        default:   return 99;
    }
}`;

const flow = {
  d1:   box(40, 20, 200, 46, 'iface', 'total >= 500 ?'),
  r1:   box(420, 20, 160, 46, 'box', 'return 0'),
  d2:   box(40, 100, 200, 46, 'iface', 'isMember ?'),
  r2:   box(420, 100, 160, 46, 'box', 'return 29'),
  sw:   box(40, 220, 200, 46, 'iface', 'switch (country)'),
  se:   box(420, 180, 160, 46, 'box', 'return 49'),
  no:   box(420, 250, 160, 46, 'box', 'return 79'),
  def:  box(420, 320, 160, 46, 'box', 'return 99')
};
const FLOW_ARROWS = [
  { a:'d1', b:'r1', label:'ja' }, { a:'d1', b:'d2', label:'nej' },
  { a:'d2', b:'r2', label:'ja' }, { a:'d2', b:'sw', label:'nej' },
  { a:'sw', b:'se', label:'SE' }, { a:'sw', b:'no', label:'NO' }, { a:'sw', b:'def' }
];
const count = t => box(40, 320, 260, 52, 'note', t);

const COMPLEXITY = {
  id: 'complexity', name: 'Komplexitet', codeTitle: 'Shipping.cs',
  blurb: '<b>Cyklomatisk komplexitet:</b> hur många olika vägar det finns genom en metod. Du räknar valen och lägger till ett.',
  elements: ['d1','r1','d2','r2','sw','se','no','def','n'],
  steps: [
    { title: 'En metod med val',
      text: '<p>Vad kostar frakten? Det beror på summan, medlemskapet och landet.</p><p>Till höger ser du samma metod som en karta. Varje fråga delar vägen.</p>',
      code: SHIPPING,
      set: flow,
      arrows: FLOW_ARROWS
    },
    { title: 'Börja på 1',
      text: '<p>En metod utan några val har <b>en</b> väg genom sig. Därför börjar räkningen på 1.</p>',
      code: SHIPPING, hl: [1, 2],
      set: { n: count('Komplexitet = 1') },
      arrows: FLOW_ARROWS
    },
    { title: '+1 för varje if',
      text: '<p>Två <code>if</code> ger två nya avstickare: <b>1 + 2 = 3</b>.</p>',
      code: SHIPPING, hl: [3, 7],
      set: { d1: { cls:'chunk' }, d2: { cls:'chunk' }, n: { t:'1 + 2 if = 3' } },
      arrows: FLOW_ARROWS
    },
    { title: '+1 för varje case',
      text: '<p>Varje <code>case</code> är en egen väg: <b>3 + 2 = 5</b>.</p><p><code>default</code> räknas inte extra. Den är vägen som blir kvar, precis som <code>else</code>.</p>',
      code: SHIPPING, hl: [9, 14],
      set: { sw: { cls:'chunk' }, n: { t:'1 + 2 if + 2 case = 5' } },
      arrows: FLOW_ARROWS
    },
    { title: 'Fem vägar',
      text: '<p>Följ prickarna: det finns precis <b>fem</b> sätt att ta sig igenom metoden.</p><p>Därför behövs här fem testfall för att gå alla vägar. Se fliken <b>Coverage</b>.</p>',
      code: SHIPPING,
      set: { r1: { cls:'ok' }, r2: { cls:'ok' }, se: { cls:'ok' }, no: { cls:'ok' }, def: { cls:'ok' }, n: { t:'5 vägar genom metoden' } },
      arrows: FLOW_ARROWS,
      msgs: [
        { a:'d1', b:'r1', out:'väg 1' },
        { a:'d2', b:'r2', out:'väg 2', delay:700 },
        { a:'sw', b:'se', out:'väg 3', delay:1400 },
        { a:'sw', b:'no', out:'väg 4', delay:2100 },
        { a:'sw', b:'def', out:'väg 5', delay:2800 }
      ]
    },
    { title: 'Villkor räknas också',
      text: '<p><code>&amp;&amp;</code> och <code>||</code> är dolda val. <code>total &gt;= 500 || isVip</code> ger <b>+1 till</b>.</p><p>Vanliga gränsvärden: upp till 10 är lätt att hänga med i. Över 10 är det dags att dela upp.</p>',
      code: `if (total >= 500 || isVip)
//  ^ if: +1       ^ ||: +1
    return 0;`,
      hl: [1, 3],
      set: { d1: { t:'>= 500 || isVip ?' }, n: { cls:'note bad', t:'5 + 1 för || = 6' } },
      arrows: FLOW_ARROWS
    },
    { title: 'Förenkla: flytta valen till data',
      text: '<p>Länderna behöver inte vara kod. Lägg priserna i en <code>Dictionary</code>, så försvinner hela <code>switch</code>.</p><p>Komplexiteten blir <b>1 + 2 = 3</b>, och ett nytt land är en ny rad data.</p>',
      code: `static readonly Dictionary<string, int> Prices =
    new() { ["SE"] = 49, ["NO"] = 79 };

int ShippingCost(int total, bool isMember, string country)
{
    if (total >= 500)
        return 0;

    if (isMember)
        return 29;

    return Prices.GetValueOrDefault(country, 99);
}`,
      hl: [1, 2],
      set: {
        d1: { cls:'chunk', t:'total >= 500 ?' }, d2: { cls:'chunk' },
        sw: { cls:'weapon', t:'Prices[country]' }, se: { o:0 }, no: { o:0 },
        def: { y:220, cls:'ok', t:'pris ur listan' },
        n: { cls:'note', t:'1 + 2 if = 3' }
      },
      arrows: [
        { a:'d1', b:'r1', label:'ja' }, { a:'d1', b:'d2', label:'nej' },
        { a:'d2', b:'r2', label:'ja' }, { a:'d2', b:'sw', label:'nej' }, { a:'sw', b:'def' }
      ]
    },
    { title: 'Det här löste vi',
      text: '<p><b>Komplexitet = antal val + 1.</b> Talet säger hur mycket du måste hålla i huvudet, och hur mycket du behöver testa.</p>',
      tip: '<b>Proffsens tips:</b> Visual Studio räknar åt dig under <b>Analyze → Calculate Code Metrics</b>. Olika verktyg kan räkna lite olika, så använd talet som en varningslampa, inte som ett betyg.',
      code: `// M = antal beslutspunkter + 1
//
// if, case, for, foreach, while,
// catch, &&, ||, ?:   ger +1 var`,
      arrows: [
        { a:'d1', b:'r1', label:'ja' }, { a:'d1', b:'d2', label:'nej' },
        { a:'d2', b:'r2', label:'ja' }, { a:'d2', b:'sw', label:'nej' }, { a:'sw', b:'def' }
      ]
    }
  ]
};

/* ============ CODE COVERAGE ============ */
const branch = (y, t) => box(430, y, 180, 46, 'box', t);
const test = (y, t) => box(20, y, 230, 46, 'chunk', t);
const meter = (cls, t) => box(190, 340, 260, 46, cls, t);

const COVERAGE = {
  id: 'coverage', name: 'Coverage', codeTitle: 'Shipping.cs', prompt: '$ dotnet test',
  blurb: '<b>Code coverage:</b> hur stor del av koden som körs när testerna körs. Grönt har testats, rött har ingen provat.',
  elements: ['b1','b2','b3','b4','b5','t1','t2','t3','t4','t5','n'],
  steps: [
    { title: 'Inga tester: allt är rött',
      text: '<p>Samma metod som i <b>Komplexitet</b>. Fem vägar, och ingen av dem har provats.</p>',
      code: SHIPPING, missed: [3, 4, 6, 7, 9, 11, 12, 13],
      set: {
        b1: branch(20, 'return 0'), b2: branch(80, 'return 29'), b3: branch(140, 'return 49'),
        b4: branch(200, 'return 79'), b5: branch(260, 'return 99'),
        n: meter('note bad', '0 av 5 vägar = 0 %')
      }
    },
    { title: 'Test 1: gratis frakt',
      text: '<p>Ett test med stor summa. Det går in i första <code>if</code> och returnerar direkt. Resten av metoden körs aldrig.</p>',
      code: SHIPPING, covered: [3, 4], missed: [6, 7, 9, 11, 12, 13],
      set: { t1: test(20, '(600, false, "SE")') },
      arrows: [ { a:'t1', b:'b1' } ],
      msg: { a:'t1', b:'b1', out:'600', back:'0 ✓', reveal: { b1: { cls:'ok' }, n: { t:'1 av 5 vägar = 20 %' } } },
      after: { b1: { cls:'ok' }, n: { t:'1 av 5 vägar = 20 %' } },
      lines: ['Passed: 1']
    },
    { title: 'Test 2: medlem',
      text: '<p>Liten summa men medlem. Nu körs den andra <code>if</code> också.</p>',
      code: SHIPPING, covered: [3, 4, 6, 7], missed: [9, 11, 12, 13],
      set: { t2: test(80, '(100, true, "SE")') },
      arrows: [ { a:'t2', b:'b2' } ],
      msg: { a:'t2', b:'b2', out:'medlem', back:'29 ✓' },
      after: { b2: { cls:'ok' }, n: { t:'2 av 5 vägar = 40 %' } },
      lines: ['Passed: 2']
    },
    { title: 'Test 3: Sverige',
      text: '<p>Inte medlem, liten summa, svensk adress. Första <code>case</code> blir grön.</p>',
      code: SHIPPING, covered: [3, 4, 6, 7, 9, 11], missed: [12, 13],
      set: { t3: test(140, '(100, false, "SE")') },
      arrows: [ { a:'t3', b:'b3' } ],
      msg: { a:'t3', b:'b3', out:'SE', back:'49 ✓' },
      after: { b3: { cls:'ok' }, n: { t:'3 av 5 vägar = 60 %' } },
      lines: ['Passed: 3']
    },
    { title: 'Test 4 och 5: alla vägar',
      text: '<p>Norge och ett annat land. Nu är <b>alla fem vägar</b> körda. Fem vägar, fem tester, precis som komplexiteten lovade.</p>',
      code: `[Theory]
[InlineData(600, false, "SE",  0)]
[InlineData(100, true,  "SE", 29)]
[InlineData(100, false, "SE", 49)]
[InlineData(100, false, "NO", 79)]
[InlineData(100, false, "DK", 99)]
void ShippingCost_ReturnsPrice(
    int total, bool isMember,
    string country, int expected)
{
    var cost = ShippingCost(total, isMember, country);

    Assert.Equal(expected, cost);
}`,
      covered: [2, 3, 4, 5, 6],
      set: { t4: test(200, '(100, false, "NO")'), t5: test(260, '(100, false, "DK")') },
      arrows: [ { a:'t4', b:'b4' }, { a:'t5', b:'b5' } ],
      msgs: [ { a:'t4', b:'b4', out:'NO', back:'79 ✓' }, { a:'t5', b:'b5', out:'DK', back:'99 ✓' } ],
      after: { b4: { cls:'ok' }, b5: { cls:'ok' }, n: { cls:'note', t:'5 av 5 vägar = 100 %' } },
      lines: ['Passed: 5']
    },
    { title: 'Fällan: 100 % men ändå en bugg',
      text: '<p>Regeln säger <i>fri frakt från 500 kr</i>. Om någon råkar skriva <code>&gt;</code> i stället för <code>&gt;=</code> är alla fem testerna <b>fortfarande gröna</b>.</p><p>Coverage visar att koden <i>körts</i>, inte att den är <i>rätt</i>. Testa gränsen: exakt 500.</p>',
      code: `// buggen: > i stället för >=
if (total > 500)
    return 0;

// testet som avslöjar den
[InlineData(500, false, "SE", 0)]`,
      missed: [2], covered: [6],
      set: { t1: { cls:'chunk', t:'(500, false, "SE")' }, b1: { cls:'bad', t:'fick 49, väntade 0' }, n: { cls:'note bad', t:'Gränsvärdet saknades!' } },
      arrows: [ { a:'t1', b:'b1' } ],
      msg: { a:'t1', b:'b1', out:'500', back:'49 ✗' },
      lines: ['Failed: 1   Passed: 5']
    },
    { title: 'Mät själv',
      text: '<p>Testprojekt skapade med <code>dotnet new xunit</code> brukar ha paketet <code>coverlet.collector</code> med från start. Saknas det kan du lägga till det.</p><p>Resultatet hamnar i en XML-fil under <code>TestResults</code>.</p>',
      code: `dotnet add package coverlet.collector

dotnet test --collect:"XPlat Code Coverage"

// -> TestResults/<id>/coverage.cobertura.xml`,
      hl: [3, 3],
      set: { b1: { cls:'ok', t:'return 0' }, n: { cls:'note', t:'rättat: 100 % + gräns' } },
      lines: ['Passed: 6']
    },
    { title: 'Det här löste vi',
      text: '<p>Coverage är bra på att peka ut det du <b>glömt</b>. Det kan inte säga att dina tester är bra.</p>',
      tip: '<b>Proffsens tips:</b> Jaga inte 100 %. Skriv tester för logik och gränsvärden först. Ett test utan <code>Assert</code> höjer siffran men skyddar ingenting.',
      code: `// Rött  = ingen har provat det
// Grönt = det har körts
// Assert = det blev dessutom rätt`,
      keepOut: true
    }
  ]
};

/* ============ CODE REVIEW ============ */
const dev = (x, name, role) => box(x, 270, 80, 110, 'person', name, role);
const bubble = (x, t) => box(x, 190, 165, 66, 'bubble', t);
const remark = (y, tone, t) => box(170, y, 300, 42, 'sticky ' + tone, t);

const DRAFT = `int Apply(int total, string code)
{
    if (code == "SOMMAR")
        return total - 100;

    return total;
}`;

const FIXED = `const int SummerDiscount = 100;

int ApplyDiscountCode(int total, string code)
{
    if (code == "SOMMAR")
        return Math.Max(0, total - SummerDiscount);

    return total;
}

[Fact]
void Discount_NeverGoesBelowZero()
    => Assert.Equal(0, ApplyDiscountCode(50, "SOMMAR"));`;

const CODE_REVIEW = {
  id: 'codereview', name: 'Kodgranskning', prompt: '$ dotnet test',
  blurb: '<b>Kodgranskning:</b> en kollega läser ändringen innan den slås ihop med <code>main</code>. Fyra ögon ser mer än två, och båda lär sig något.',
  elements: ['pr','main','sofie','kim','c1','c2','c3','say'],
  steps: [
    { title: 'Sofie öppnar en pull request',
      text: '<p>Sofie har byggt en rabattkod. Innan den hamnar i <code>main</code> ska någon annan titta.</p><p>En bra PR är <b>liten</b> och säger vad den ska göra.</p>',
      code: DRAFT, hl: [1, 7],
      set: {
        sofie: dev(45, 'Sofie', 'författare'),
        kim: dev(515, 'Kim', 'granskare'),
        pr: box(220, 15, 200, 62, 'hero', 'Pull request', 'rabattkod i kassan'),
        main: box(220, 330, 200, 50, 'iface', 'main'),
        say: bubble(5, 'Rabattkoden\nSOMMAR ger\n100 kr rabatt.')
      },
      msg: { a:'sofie', b:'pr', out:'min ändring' }
    },
    { title: 'Kim hittar ett kantfall',
      text: '<p>Kim provar tanken på gränserna: vad händer om kundvagnen är värd <b>mindre än rabatten</b>?</p><p>Priset blir negativt. Butiken skulle bli skyldig kunden pengar.</p>',
      code: DRAFT, missed: [4],
      set: {
        say: bubble(470, 'Vad händer om\ntotalen är\n50 kr?'),
        c1: remark(100, 'bad', 'Måste fixas: negativt pris')
      },
      lines: ['Apply(50, "SOMMAR") = -50']
    },
    { title: 'Kommentera koden, inte personen',
      text: '<p><i>”Du har gjort fel”</i> får folk att försvara sig. <i>”Vad händer om totalen är 50 kr?”</i> får dem att tänka.</p><p>Ställ en fråga, visa ett exempel och föreslå gärna en lösning.</p>',
      code: `// Mindre bra:
// "Du har glömt det uppenbara."

// Bättre:
// "Vad händer om total är 50?
//  Math.Max(0, ...) skulle lösa det."`,
      missed: [2], covered: [5, 6],
      set: { say: bubble(470, 'Math.Max(0, …)\nskulle lösa\ndet.') }
    },
    { title: 'Märk upp hur viktigt det är',
      text: '<p>Alla kommentarer väger inte lika. Skriv <b>nit:</b> framför småsaker, så vet författaren att de inte stoppar något.</p>',
      code: DRAFT, hl: [1, 4],
      set: {
        say: bubble(470, 'Småsaker:\nnamnet och\nsiffran 100.'),
        c2: remark(150, '', 'nit: Apply och 100 kan få tydliga namn')
      }
    },
    { title: 'Säg vad som är bra också',
      text: '<p>Beröm är information. Det visar vad teamet vill se mer av.</p>',
      code: DRAFT,
      set: {
        say: bubble(470, 'Liten PR,\nlätt att läsa.\nTack!'),
        c3: remark(200, 'ok', 'Bra: liten och avgränsad ändring')
      }
    },
    { title: 'Sofie rättar och skriver ett test',
      text: '<p>Buggen får ett <b>test</b>, så att den inte kan smyga sig tillbaka.</p>',
      code: FIXED, covered: [6, 11, 12, 13],
      set: {
        say: bubble(5, 'Bra fångat!\nFixat och\ntestat.'),
        c1: { cls:'sticky ok', t:'Fixat: aldrig under 0 kr ✓' },
        c2: { cls:'sticky ok', t:'Fixat: tydligare namn ✓' }
      },
      msg: { a:'sofie', b:'pr', out:'ny commit' },
      lines: ['Passed: 1']
    },
    { title: 'Godkänd och ihopslagen',
      text: '<p>Kim godkänner, och ändringen slås ihop med <code>main</code>. Nu känner <b>två personer</b> till koden.</p>',
      code: FIXED,
      set: { say: bubble(470, 'Godkänd!'), pr: { cls:'hero ok', s:'godkänd ✓' } },
      msg: { a:'pr', b:'main', out:'merge' },
      lines: ['Passed: 1']
    },
    { title: 'Det här löste vi',
      text: '<p>Granskningen hittade en bugg före kunden, och spred kunskap i teamet.</p>',
      tip: '<b>Proffsens tips:</b> Låt verktygen bråka om mellanslag och klamrar. Lägg dina ögon på logik, kantfall, tester och namn.',
      code: `// Granskarens fyra frågor:
// 1. Gör den det den säger?
// 2. Vad händer i kantfallen?
// 3. Finns det tester?
// 4. Förstår jag koden om ett halvår?`,
      keepOut: true
    }
  ]
};

const PATTERNS = [EXTRACT, RENAME, MAGIC, REUSE, COMPLEXITY, COVERAGE, CODE_REVIEW];
