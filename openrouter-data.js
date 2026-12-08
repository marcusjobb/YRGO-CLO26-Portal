/* Content for the OpenRouter guide. Snippets were compiled against .NET 10 with a fake HTTP handler. */

const box = (x, y, w, h, cls, t, s = '') => ({ x, y, w, h, o:1, cls, t, s });

/* ============ SEND A QUESTION ============ */
const model = (y, t) => box(470, y, 150, 64, 'weapon', t, 'gratis');

const ASK = {
  id: 'ask', name: 'Skicka en fråga', prompt: '$ dotnet run',
  blurb: '<b>API-anrop:</b> ditt program skickar en fråga över nätet och får ett svar tillbaka. <b>OpenRouter</b> är en växel framför många AI-modeller.',
  elements: ['app','router','m1','m2','m3','key','note'],
  steps: [
    { title: 'En adress, många modeller',
      text: '<p>Du pratar bara med <b>OpenRouter</b>. Den skickar frågan vidare till en modell.</p><p>Med modellnamnet <code>openrouter/free</code> väljs en gratismodell <b>slumpmässigt</b> bland dem som klarar din fråga.</p>',
      code: `// Adressen
https://openrouter.ai/api/v1/chat/completions

// Modellen
openrouter/free`,
      set: {
        app: box(20, 150, 150, 90, 'hero', 'Din app', 'C#'),
        router: box(245, 150, 150, 90, 'iface', 'OpenRouter', 'växeln'),
        m1: model(40, 'Modell A'), m2: model(163, 'Modell B'), m3: model(286, 'Modell C')
      },
      arrows: [ { a:'app', b:'router' }, { a:'router', b:'m1', dash:true }, { a:'router', b:'m2', dash:true }, { a:'router', b:'m3', dash:true } ]
    },
    { title: 'Nyckeln bor utanför koden',
      text: '<p>Du behöver en <b>API-nyckel</b> från openrouter.ai. Lägg den i en miljövariabel.</p><p><b>Aldrig i koden och aldrig i Git.</b> En läckt nyckel kan användas av vem som helst.</p>',
      code: `# bash
export OPENROUTER_API_KEY="din-nyckel"

# PowerShell
$env:OPENROUTER_API_KEY = "din-nyckel"

// C#
var apiKey = Environment
    .GetEnvironmentVariable("OPENROUTER_API_KEY");`,
      hl: [8, 9],
      set: { key: box(35, 40, 120, 48, 'sticky', 'API-nyckel', 'miljövariabel') },
      arrows: [ { a:'key', b:'app', color:'warn' } ]
    },
    { title: 'Bygg frågan',
      text: '<p>Två saker måste med: vilken <b>modell</b> och en lista med <b>meddelanden</b>. Varje meddelande har en roll och ett innehåll.</p>',
      code: `var request = new
{
    model = "openrouter/free",
    messages = new[]
    {
        new { role = "user",
              content = "Vad är en klass?" }
    }
};`,
      hl: [3, 8],
      set: { app: { s:'model + messages' } }
    },
    { title: 'Skicka med POST',
      text: '<p>Nyckeln läggs i huvudet <code>Authorization</code>. <code>PostAsJsonAsync</code> gör om objektet till JSON åt dig.</p><p><code>await</code> betyder: vänta på svaret utan att låsa programmet.</p>',
      code: `using var http = new HttpClient();
http.DefaultRequestHeaders.Authorization =
    new AuthenticationHeaderValue("Bearer", apiKey);

var response = await http.PostAsJsonAsync(
    "https://openrouter.ai/api/v1/chat/completions",
    request);`,
      hl: [5, 7],
      arrows: [ { a:'app', b:'router' } ],
      msg: { a:'app', b:'router', out:'POST + nyckel', dur:1600 }
    },
    { title: 'Växeln väljer en modell',
      text: '<p>OpenRouter plockar en ledig gratismodell. Nästa anrop kan hamna hos en <b>annan</b> modell, så svaren kan låta olika.</p>',
      code: `// Svaret berättar vilken modell det blev:
// "model": "någon/modell:free"`,
      hl: [2, 2],
      set: { m2: { cls:'weapon active', s:'vald denna gång' }, note: box(220, 320, 200, 44, 'note', 'slumpvis val') },
      arrows: [ { a:'app', b:'router' }, { a:'router', b:'m2' } ],
      msgs: [
        { a:'router', b:'m2', out:'frågan', back:'svaret' },
        { a:'router', b:'app', out:'JSON', delay:2400 }
      ]
    },
    { title: 'Kontrollera att det gick bra',
      text: '<p>Nätet kan strula. <b>401</b> betyder fel nyckel, <b>429</b> att du skickat för många frågor.</p><p>Gratismodellerna tillåter 20 anrop per minut och 50 per dag (1 000 per dag om kontot köpt minst 10 krediter).</p>',
      code: `if (!response.IsSuccessStatusCode)
{
    Console.WriteLine(
        $"Fel: {(int)response.StatusCode}");
    return;
}`,
      hl: [1, 6],
      set: { router: { cls:'bad', s:'429: vänta lite' }, m2: { cls:'weapon', s:'gratis' }, note: { cls:'note bad', t:'för många anrop' } },
      arrows: [ { a:'app', b:'router' } ],
      msg: { a:'app', b:'router', out:'igen!', back:'429' },
      lines: ['Fel: 429']
    },
    { title: 'Det här löste vi',
      text: '<p>Ett API-anrop är: <b>adress + nyckel + JSON in</b>, och <b>statuskod + JSON ut</b>.</p>',
      tip: '<b>Viktigt:</b> Skicka aldrig personuppgifter eller hemligheter. Vissa leverantörer av gratismodeller kan spara frågor och träna på dem. Se inställningarna under <i>Privacy</i> på openrouter.ai.',
      code: `// 1. nyckel ur miljövariabel
// 2. model + messages
// 3. PostAsJsonAsync
// 4. kontrollera statuskoden
// 5. läs JSON-svaret`,
      set: { router: { cls:'iface', s:'växeln' }, note: { o:0 } },
      arrows: [ { a:'app', b:'router' } ]
    }
  ]
};

/* ============ READ THE JSON RESPONSE ============ */
const REPLY = `{
  "id": "gen-abc123",
  "model": "någon/modell:free",
  "choices": [
    {
      "message": {
        "role": "assistant",
        "content": "En klass är en ritning."
      },
      "finish_reason": "stop"
    }
  ],
  "usage": {
    "prompt_tokens": 14,
    "completion_tokens": 9,
    "total_tokens": 23
  }
}`;
const TREE = [
  { a:'root', b:'name' }, { a:'root', b:'choices' }, { a:'root', b:'usage' },
  { a:'choices', b:'message' }, { a:'choices', b:'finish' }, { a:'message', b:'content' }
];

const JSON_REPLY = {
  id: 'json', name: 'Läs JSON-svaret',
  blurb: '<b>JSON-svaret:</b> ett träd av namn och värden. Följ grenarna ner till texten du vill ha.',
  elements: ['root','name','choices','usage','message','finish','content','note'],
  steps: [
    { title: 'Så ser svaret ut',
      text: '<p>Det ser mycket ut, men det är bara <b>lådor i lådor</b>. <code>{ }</code> är ett objekt och <code>[ ]</code> en lista.</p>',
      code: REPLY,
      set: {
        root: box(10, 170, 90, 56, 'hero', 'svaret'),
        name: box(150, 20, 190, 56, 'box', 'model', 'vem svarade?'),
        choices: box(150, 170, 120, 56, 'box', 'choices', 'en lista [ ]'),
        usage: box(150, 320, 190, 56, 'box', 'usage', 'vad kostade det?')
      },
      arrows: [ { a:'root', b:'name' }, { a:'root', b:'choices' }, { a:'root', b:'usage' } ]
    },
    { title: 'model: vem svarade?',
      text: '<p>Eftersom <code>openrouter/free</code> slumpar är det här bra att skriva ut när du felsöker.</p>',
      code: REPLY, hl: [3, 3],
      set: { name: { cls:'ok', s:'någon/modell:free' } },
      arrows: [ { a:'root', b:'name' }, { a:'root', b:'choices' }, { a:'root', b:'usage' } ]
    },
    { title: 'choices[0]: första svaret',
      text: '<p><code>choices</code> är en lista. Oftast finns ett enda svar, på plats <b>0</b>.</p>',
      code: REPLY, hl: [4, 12],
      set: {
        name: { cls:'box' }, choices: { cls:'ok', t:'choices[0]' },
        message: box(330, 130, 100, 56, 'box', 'message'),
        finish: box(330, 240, 160, 56, 'box', 'finish_reason', 'varför slut?')
      },
      arrows: TREE.slice(0, 5)
    },
    { title: 'message.content: där är texten!',
      text: '<p>Vägen dit är <code>choices[0].message.content</code>.</p>',
      code: REPLY, covered: [4, 6, 8],
      set: { message: { cls:'ok' }, content: box(480, 120, 150, 76, 'hero ok', 'content', 'En klass är en ritning.') },
      arrows: TREE,
      msgs: [
        { a:'root', b:'choices', out:'choices[0]' },
        { a:'choices', b:'message', out:'message', delay:1200 },
        { a:'message', b:'content', out:'content', delay:2400 }
      ]
    },
    { title: 'Hämta ut den med JsonElement',
      text: '<p>Snabbaste sättet: gå gren för gren. Stavar du fel kastas ett undantag när programmet körs.</p>',
      code: `var json = await response.Content
    .ReadFromJsonAsync<JsonElement>();

var answer = json
    .GetProperty("choices")[0]
    .GetProperty("message")
    .GetProperty("content")
    .GetString();

Console.WriteLine(answer);`,
      hl: [4, 8],
      arrows: TREE,
      lines: ['En klass är en ritning.']
    },
    { title: 'Bättre: records',
      text: '<p>Beskriv formen med <code>record</code>, så hjälper kompilatorn dig. Du tar bara med de fält du behöver.</p><p>Lägg dessa <b>sist</b> i <code>Program.cs</code>.</p>',
      code: `var chat = await response.Content
    .ReadFromJsonAsync<ChatResponse>();
Console.WriteLine(chat!.Choices[0].Message.Content);

record Message(string Role, string Content);
record Choice(
    Message Message,
    [property: JsonPropertyName("finish_reason")]
    string FinishReason);
record ChatResponse(string Model, List<Choice> Choices);`,
      hl: [5, 10],
      arrows: TREE,
      lines: ['En klass är en ritning.']
    },
    { title: 'finish_reason och usage',
      text: '<p><code>"stop"</code> betyder att modellen var klar. <code>"length"</code> betyder att svaret <b>klipptes av</b>.</p><p><code>usage</code> räknar <b>tokens</b>, små textbitar: 14 in + 9 ut = 23.</p>',
      code: REPLY, hl: [10, 17],
      set: { finish: { cls:'ok', s:'"stop" = klar' }, usage: { cls:'ok', s:'14 + 9 = 23 tokens' } },
      arrows: TREE
    },
    { title: 'Det här löste vi',
      text: '<p>Läs alltid exempelsvaret först, hitta vägen till värdet och skriv sedan koden.</p>',
      tip: '<b>Proffsens tips:</b> Skriv ut hela svaret som text en gång med <code>ReadAsStringAsync()</code> när något inte stämmer. Då ser du vad som faktiskt kom tillbaka.',
      code: `// choices[0].message.content   texten
// choices[0].finish_reason     klar?
// model                        vem?
// usage.total_tokens           hur mycket?`,
      arrows: TREE
    }
  ]
};

/* ============ CHAT HISTORY ============ */
const entry = (i, tone, t) => box(200, 45 + i * 48, 240, 40, 'sticky ' + tone, t);
const fromUser = t => box(5, 125, 165, 62, 'bubble', t);
const fromAi = t => box(468, 85, 167, 62, 'bubble', t);

const HISTORY = {
  id: 'history', name: 'Historik',
  blurb: '<b>Historik:</b> modellen minns ingenting mellan anropen. Vill du föra ett samtal måste <i>du</i> skicka med det som sagts.',
  elements: ['list','sofie','ai','m0','m1','m2','m3','m4','m5','m6','say','ans','note'],
  steps: [
    { title: 'Modellen har inget minne',
      text: '<p>Sofie presenterade sig i förra anropet. I nästa anrop skickas bara den nya frågan, och modellen har ingen aning.</p>',
      code: `// anrop 1
messages: [ "Jag heter Sofie." ]

// anrop 2
messages: [ "Vad heter jag?" ]`,
      hl: [5, 5],
      set: {
        sofie: box(40, 200, 80, 110, 'person', 'Sofie', 'användare'),
        ai: box(480, 160, 140, 90, 'iface', 'Modellen', 'minns inget'),
        say: fromUser('Vad heter jag?'),
        ans: fromAi('Det vet jag\ntyvärr inte.')
      },
      msg: { a:'sofie', b:'ai', out:'1 meddelande', back:'vet inte' }
    },
    { title: 'Du håller listan',
      text: '<p>Skapa en lista som lever så länge samtalet pågår. Först ett <b>system</b>-meddelande som bestämmer hur modellen ska uppföra sig.</p>',
      code: `var history = new List<Message>
{
    new("system", "Svara kort på svenska.")
};`,
      hl: [3, 3],
      set: { list: box(190, 10, 260, 380, 'lane', 'history'), m0: entry(0, '', 'system: svara kort') }
    },
    { title: 'Lägg till frågan, skicka ALLT',
      text: '<p>Lägg frågan sist i listan och skicka <b>hela listan</b>.</p>',
      code: `history.Add(new Message("user", question));

var response = await http.PostAsJsonAsync(Url,
    new { model = Model, messages = history });`,
      hl: [4, 4],
      set: { say: fromUser('Jag heter Sofie.'), m1: entry(1, 'blue', 'user: Jag heter Sofie.') },
      msg: { a:'list', b:'ai', out:'hela listan' }
    },
    { title: 'Spara svaret också',
      text: '<p>Modellens svar läggs också i listan, med rollen <code>assistant</code>. Annars vet nästa anrop inte vad som redan sagts.</p>',
      code: `var chat = await response.Content
    .ReadFromJsonAsync<ChatResponse>();
var reply = chat!.Choices[0].Message;

history.Add(reply);
Console.WriteLine($"AI: {reply.Content}");`,
      hl: [5, 5],
      set: { ans: fromAi('Hej Sofie!') },
      msg: { a:'ai', b:'list', out:'svaret' },
      after: { m2: entry(2, 'ok', 'assistant: Hej Sofie!') },
      lines: ['AI: Hej Sofie!']
    },
    { title: 'Nu minns den',
      text: '<p>Det ser ut som minne, men modellen läser bara om hela samtalet varje gång.</p><p>Därför fungerar det även om <code>openrouter/free</code> byter modell mitt i samtalet.</p>',
      code: `messages: [
  system:    "Svara kort på svenska.",
  user:      "Jag heter Sofie.",
  assistant: "Hej Sofie!",
  user:      "Vad heter jag?"
]`,
      hl: [2, 5],
      set: { say: fromUser('Vad heter jag?'), ans: fromAi('Du heter Sofie.'), m3: entry(3, 'blue', 'user: Vad heter jag?'), ai: { s:'läser listan' } },
      msg: { a:'list', b:'ai', out:'4 meddelanden' },
      after: { m4: entry(4, 'ok', 'assistant: Du heter Sofie.') },
      lines: ['AI: Hej Sofie!', 'AI: Du heter Sofie.']
    },
    { title: 'Listan växer',
      text: '<p>Varje anrop skickar mer text, alltså fler <b>tokens</b>. Till slut blir det dyrt, långsamt eller för stort för modellen.</p>',
      code: `// anrop 1:  system + 1
// anrop 2:  system + 3
// anrop 3:  system + 5
// anrop n:  system + (2n - 1)`,
      hl: [4, 4],
      set: { m5: entry(5, 'blue', 'user: Berätta om C#'), m6: entry(6, 'ok', 'assistant: C# är …'), note: box(468, 290, 160, 44, 'note bad', 'växer och växer') }
    },
    { title: 'Trimma, men behåll system',
      text: '<p>Ta bort den <b>äldsta frågan och dess svar</b> när listan blir för lång. Plats 0, systemmeddelandet, får vara kvar.</p><p>Sofies presentation är borta. Namnet lever bara kvar i det gamla svaret, och när även det rensas är det glömt.</p>',
      code: `const int MaxMessages = 4;

while (history.Count > MaxMessages + 1)
    history.RemoveRange(1, 2);`,
      hl: [3, 4],
      set: {
        m1: { o:0, x:20 }, m2: { o:0, x:20 },
        m3: { y:93 }, m4: { y:141 }, m5: { y:189 }, m6: { y:237 },
        note: { cls:'note', t:'system finns kvar ✓' }
      }
    },
    { title: 'Om anropet misslyckas',
      text: '<p>Fick du ett fel så finns inget svar. Ta bort frågan igen, annars ligger två frågor i rad och listan hamnar i otakt.</p>',
      code: `if (!response.IsSuccessStatusCode)
{
    history.RemoveAt(history.Count - 1);
    Console.WriteLine("Fel, försök igen.");
    continue;
}`,
      hl: [3, 3],
      set: { note: { cls:'note bad', t:'429: ångra frågan' }, ans: fromAi('429'), m1: entry(5, 'bad', 'user: Vad är LINQ?') },
      msg: { a:'list', b:'ai', out:'fråga', back:'429' },
      after: { m1: { o:0, x:20 } }
    },
    { title: 'Det här löste vi',
      text: '<p><b>Minnet är din lista.</b> Lägg till frågan, skicka allt, spara svaret och trimma.</p>',
      tip: '<b>Proffsens tips:</b> Vill ni minnas längre utan att skicka allt, be modellen sammanfatta de gamla meddelandena och lägg sammanfattningen i listan.',
      code: `// 1. history.Add(fråga)
// 2. skicka hela history
// 3. history.Add(svar)
// 4. trimma, behåll [0]`,
      set: { note: { o:0 } }
    }
  ]
};

const PATTERNS = [ASK, JSON_REPLY, HISTORY];
