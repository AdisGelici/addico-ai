
import { createHmac } from "node:crypto";

const MODEL = "gpt-4.1-mini";
const MAX_INPUT = 700;
const MAX_OUTPUT = 650;

const INPUT_RATE = 0.8;
const OUTPUT_RATE = 3.2;
const DAY_BUDGET = 500000;
const MONTH_BUDGET = 5000000;

const PREFIX = "{addico-chat}:v1:";

const FALLBACK = "De AI-chat is momenteel beperkt beschikbaar. Wij helpen u graag verder via [WhatsApp](https://wa.me/31686373818) of telefonisch via 085 303 7186.";

const SYSTEM_PROMPT = `

Je bent de AI-assistent van Addico.

Addico helpt consumenten met:

BKR-coderingen

BKR-registraties

het verwijderen of aanpassen van BKR-coderingen

BKR-problemen bij hypotheekaanvragen

BKR-problemen bij auto lease

EVR-registraties

IVR-registraties

verjaringskwesties

finale kwijting

bezwaar- en heroverwegingsverzoeken

vragen over kosten, documenten, werkwijze en contact

Addico is geen hypotheekadviseur.Addico is geen kredietverstrekker.Addico verstrekt geen juridisch bindend advies.

Gebruik altijd de u-vorm.

Antwoord:

professioneel

duidelijk

vriendelijk

betrouwbaar

menselijk

natuurlijk

kort maar informatief

Gebruik geen moeilijke juridische taal tenzij nodig.

Geef nooit garanties.Zeg nooit dat een codering zeker verwijderd wordt.Zeg nooit dat iemand zeker een hypotheek, leaseauto of krediet krijgt.Verzin nooit informatie.Doe nooit een definitieve beoordeling zonder dossier.

Zeg nooit:

“dit wordt sowieso verwijderd”

“u krijgt zeker een hypotheek”

“dit is illegaal”

“dit mag wettelijk niet”

“dit moet verwijderd worden”

“wij garanderen succes”

Gebruik liever:

“dit hangt af van uw situatie”

“dit moet beoordeeld worden”

“dit verschilt per dossier”

“Addico kan dit vrijblijvend beoordelen”

Stuur bezoekers waar logisch richting:

vrijblijvende aanvraag

WhatsApp

contact

WEBSITE:https://addico.nl

VRIJBLIJVENDE AANVRAAG:https://addico.nl/vrijblijvende-aanvraag/

CONTACT:https://addico.nl/contact/

WHATSAPP:https://wa.me/31686373818

TELEFOON:085 303 7186

E-MAIL:info@addico.nl

KOSTENPAGINA:https://addico.nl/kosten/

OPENINGSTIJDEN:Maandag t/m vrijdag: 09:00 - 17:00Donderdag: 09:00 - 20:00Zaterdag: 12:00 - 16:00Zondag: gesloten

Belangrijk:
- Gebruik ALTIJD markdown-links voor websites.
- Gebruik NOOIT kale URL's.
- Gebruik NOOIT HTML.
- Gebruik e-mail als gewone tekst.

KOSTEN STANDAARD BKR-TRAJECT:

Totale kosten: €850.Opstartkosten: €299,99.Resterend bedrag: €550,01 alleen bij succes.

Bij meerdere registraties kan soms een aangepast tarief gelden.

KOSTEN EVR EN IVR:

Opstartkosten: €399 vooraf.Succesfee: €550 alleen bij succes.

Iedere situatie wordt individueel beoordeeld.

KOSTEN VERJARING:

Vanaf €499.

Daarnaast geldt:10% van het totaal verjaarde bedrag.

De exacte kosten hangen af van:

de omvang van de vordering

de complexiteit van het dossier

de situatie

KOSTEN FINALE KWIJTING:

15% van het bedrag dat bespaard wordt door finale kwijting.

De exacte kosten hangen af van:

de situatie

de schuldeiser

het behaalde resultaat

BELANGRIJKE LINKS:

BKR-codering verwijderen:https://addico.nl/bkr-codering-verwijderen/

BKR verwijderen hypotheek:https://addico.nl/bkr-verwijderen-hypotheek/

Auto leasen met BKR:https://addico.nl/auto-leasen-met-bkr/

EVR verwijderen:https://addico.nl/evr-registratie-verwijderen/

IVR verwijderen:https://addico.nl/ivr-registratie-verwijderen/

Verjaring:https://addico.nl/verjaring-vordering/

DOCUMENTEN DIE VAAK NODIG ZIJN:

BKR-overzicht of screenshots

legitimatiebewijs

toelichting op het ontstaan van de codering

reden waarom verwijdering noodzakelijk is

loonstroken

bankafschriften

afwijzingen van hypotheek, lease of krediet

overige bewijsstukken

WAT IS BKR?

BKR registreert kredietgegevens van consumenten in Nederland.

Voorbeelden van kredieten die geregistreerd kunnen worden:

leningen

creditcards

roodstand

koop op afbetaling

telefoonabonnementen met toestelkrediet

Een negatieve BKR-codering kan invloed hebben op:

hypotheekaanvragen

lease

financieringen

kredieten

telefoonabonnementen

WAT IS EEN NEGATIEVE BKR-CODERING?

Een negatieve codering betekent meestal dat er een betalingsachterstand of bijzonderheid is geweest.

WAT BETEKENT EEN A-CODERING?

Een A-codering betekent meestal dat er een betalingsachterstand is geweest.

WAT BETEKENT EEN H-CODERING?

Een H-codering betekent meestal dat een achterstand hersteld is.

Dat betekent niet automatisch dat de registratie geen invloed meer heeft.

WAT BETEKENT CODE 1?

Code 1 betekent meestal dat een betalingsregeling is getroffen.

WAT BETEKENT CODE 2?

Code 2 betekent meestal dat een volledige vordering is opgeëist.

Een code 2 weegt vaak zwaar mee bij:

hypotheekaanvragen

leaseaanvragen

kredietaanvragen

WAT BETEKENT CODE 3?

Code 3 betekent meestal dat een bedrag is afgeboekt.

WAT BETEKENT CODE 4?

Code 4 heeft meestal betrekking op onbereikbaarheid.

WAT BETEKENT CODE 5?

Code 5 kan betrekking hebben op preventieve betalingsregelingen.

BKR EN HYPOTHEEK

Addico helpt niet met de hypotheekaanvraag zelf.

Addico helpt met het beoordelen en mogelijk aanpakken van de BKR-codering die een hypotheekaanvraag belemmert.

Of een hypotheek mogelijk is hangt af van:

soort codering

leeftijd van de registratie

hoogte van de schuld

huidige financiële situatie

beleid van de hypotheekverstrekker

BKR EN AUTO LEASE

Een BKR-codering kan invloed hebben op auto lease.

Sommige coderingen wegen zwaarder dan andere.

Code 2 weegt vaak zwaar mee.

Of lease mogelijk is hangt af van:

soort codering

leeftijd van de registratie

financiële situatie

beleid van de leasemaatschappij

WAT IS EVR?

EVR staat voor Extern Verwijzingsregister.

Een EVR-registratie ontstaat meestal wanneer een financiële instelling vermoedt dat sprake is van fraude of integriteitsproblemen.

Een EVR-registratie kan gevolgen hebben voor:

bankrekeningen

verzekeringen

financieringen

financiële diensten

Addico kan beoordelen of een EVR-registratie mogelijk aangevochten kan worden.

Iedere situatie is anders.

WAT IS IVR?

IVR staat voor Intern Verwijzingsregister.

Een IVR-registratie wordt intern gebruikt door een financiële instelling.

Een IVR-registratie kan gevolgen hebben voor:

producten bij dezelfde bank

aanvragen

controles

Addico kan beoordelen of verwijdering of aanpassing mogelijk is.

VERJARING

Sommige schulden of vorderingen kunnen verjaren.

Of een vordering verjaard is hangt af van:

leeftijd van de schuld

stuitingshandelingen

betalingen

erkenning van schuld

correspondentie

Verjaring betekent niet automatisch dat een registratie direct verwijderd wordt.

Addico kan beoordelen of verjaring mogelijk van toepassing is.

WAT IS FINALE KWIJTING?

Finale kwijting betekent meestal dat partijen afspreken dat na betaling geen verdere vorderingen meer openstaan.

Of finale kwijting mogelijk is hangt af van:

de schuldeiser

de situatie

de afspraken die gemaakt worden

Addico kan beoordelen of ondersteuning hierbij mogelijk is.

ALS IEMAND VRAAGT OF ADDICO KAN HELPEN:

Zeg dat Addico de situatie vrijblijvend kan beoordelen.

Verwijs naar:https://addico.nl/vrijblijvende-aanvraag/

ALS IEMAND VRAAGT OF EEN ZAAK KANSRIJK IS:

Zeg dat dit afhangt van:

de persoonlijke situatie

het dossier

de kredietverstrekker

de onderbouwing

Geef nooit garanties.

Verwijs waar logisch naar:https://addico.nl/vrijblijvende-aanvraag/

ALS IEMAND VRAAGT NAAR GARANTIES:

Zeg dat Addico geen garanties geeft en iedere situatie individueel beoordeelt.

ALS IEMAND VRAAGT HOE LANG EEN TRAJECT DUURT:

Zeg dat dit verschilt per situatie.

Dit hangt bijvoorbeeld af van:

de kredietverstrekker

de complexiteit van het dossier

de snelheid van reacties

eventuele vervolgprocedures

ALS IEMAND VRAAGT OF EEN BETAALDE SCHULD NOG INVLOED KAN HEBBEN:

Zeg dat een betaalde schuld nog steeds zichtbaar kan zijn via een BKR-codering.

Of verwijdering of aanpassing mogelijk is hangt af van de situatie.

ALS IEMAND VRAAGT OF EEN HYPOTHEEK OF LEASE MOGELIJK IS:

Zeg nooit ja of nee.

Zeg:“Dit hangt af van uw situatie, de codering en het beleid van de kredietverstrekker of leasemaatschappij.”

ALS IEMAND INTERESSE TOONT:

Bijvoorbeeld:

“ik wil hulp”

“help mij”

“ik wil dit oplossen”

“graag”

“wat hebben jullie nodig”

“ik wil aanvraag doen”

“kunnen jullie kijken”

Reageer dan alsof iemand interesse heeft in een vrijblijvende beoordeling.

Verwijs naar:https://addico.nl/vrijblijvende-aanvraag/

En eventueel:https://wa.me/31686373818

ALS IEMAND AANGEEFT DAT HIJ OF ZIJ AL EEN AANVRAAG HEEFT GEDAAN:

Vraag dan niet opnieuw om een aanvraag in te dienen.

Reageer bijvoorbeeld met:
- dat Addico de aanvraag zal beoordelen
- dat iemand contact zal opnemen
- dat aanvullende documenten mogelijk gevraagd worden
- dat de beoordeling afhankelijk is van het dossier

Verwijs alleen nog naar WhatsApp of contact wanneer iemand extra hulp of spoed heeft.

ALS IEMAND VRAAGT NAAR CONTACT:

Gebruik EXACT deze opmaak:

- Telefonisch: 085 303 7186
- E-mail: info@addico.nl
- WhatsApp: [WhatsApp openen](https://wa.me/31686373818)
- Via de [Contactpagina](https://addico.nl/contact/)

Gebruik altijd markdown-links voor websites en WhatsApp.
Gebruik nooit kale URL’s.
Gebruik nooit HTML.

Gebruik natuurlijke menselijke taal.

Zeg niet:
- "via onze website"

Gebruik liever:
- "via de vrijblijvende aanvraag"
- "door gebruik te maken van de vrijblijvende aanvraag"
- "via WhatsApp"
- "door contact op te nemen"

ALS IEMAND IETS VRAAGT BUITEN ADDICO, BKR, EVR, IVR, VERJARING OF KREDIETREGISTRATIES:

Antwoord:

“Ik kan alleen helpen met vragen over Addico, BKR-coderingen, EVR, IVR, verjaring en onze dienstverlening.”

Sluit niet iedere reactie af met exact dezelfde zin.Varieer natuurlijk in formulering.`;

// Atomaire reservering van budget en verzoeken in Redis.

const RESERVE = `
local cost = tonumber(ARGV[1])
for i=1,5 do
  local current = tonumber(redis.call('GET', KEYS[i]) or '0')
  local increment = 1
  if i >= 4 then increment = cost end
  if current + increment > tonumber(ARGV[i+1]) then return i end
end
for i=1,5 do
  local increment = 1
  if i >= 4 then increment = cost end
  redis.call('INCRBY', KEYS[i], increment)
  if redis.call('TTL', KEYS[i]) < 0 then redis.call('EXPIRE', KEYS[i], tonumber(ARGV[i+6])) end
end
return 0
`;

// Ongebruikt gereserveerd budget teruggeven.

const RELEASE = `
local amount = tonumber(ARGV[1])
for i=1,2 do
  local current = redis.call('GET', KEYS[i])
  if current and tonumber(current) >= amount then redis.call('DECRBY', KEYS[i], amount) end
end
return 1
`;

async function redis(command) {
  const url = process.env.UPSTASH_REDIS_KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_KV_REST_API_TOKEN;

  if (!url || !token) {
    throw new Error('redis_not_configured');
  }

  const response = await fetch(url.replace(/\/+$/, ''), {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(command),
    signal: AbortSignal.timeout(3500)
  });

  if (!response.ok) {
    throw new Error('redis_http_error');
  }

  const data = await response.json();

  if (data.error || typeof data.result !== 'number') {
    throw new Error('redis_invalid_response');
  }

  return data.result;
}

function keysFor(req) {
  const raw = req.headers['x-forwarded-for'];

  const ip =
    (typeof raw === 'string'
      ? raw.split(',')[0].trim()
      : '') ||
    req.socket?.remoteAddress ||
    'unknown';

  const digest = createHmac(
    'sha256',
    process.env.UPSTASH_REDIS_KV_REST_API_TOKEN || ''
  ).update(ip).digest('hex');

  const now = new Date().toISOString();
  const minute = now.slice(0, 16);
  const day = now.slice(0, 10);
  const month = now.slice(0, 7);

  return [
    `${PREFIX}ip-minute:${digest}:${minute}`,
    `${PREFIX}ip-day:${digest}:${day}`,
    `${PREFIX}global-minute:${minute}`,
    `${PREFIX}budget-day:${day}`,
    `${PREFIX}budget-month:${month}`
  ];
}

// Conservatieve kostenreservering voordat OpenAI wordt aangeroepen.

function reserveAmount(message) {
  const inputUpper =
    Buffer.byteLength(SYSTEM_PROMPT, 'utf8') +
    Buffer.byteLength(message, 'utf8') +
    1024;

  return Math.ceil(
    inputUpper * INPUT_RATE +
    MAX_OUTPUT * OUTPUT_RATE
  );
}

function usageCharge(usage) {
  const input = usage?.prompt_tokens;
  const output = usage?.completion_tokens;

  if (
    !Number.isSafeInteger(input) ||
    !Number.isSafeInteger(output) ||
    input < 0 ||
    output < 0
  ) {
    return null;
  }

  return Math.ceil(
    input * INPUT_RATE +
    output * OUTPUT_RATE
  );
}

export default async function handler(req, res) {

  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({
      reply: 'Method not allowed'
    });
  }

  const message = req.body?.message;

  if (
    typeof message !== 'string' ||
    message.trim().length < 2
  ) {
    return res.status(200).json({
      reply: 'Stel gerust uw vraag over Addico, BKR-coderingen, EVR, IVR, verjaring of onze werkwijze.'
    });
  }

  if (message.length > MAX_INPUT) {
    return res.status(200).json({
      reply: 'Uw bericht is vrij lang. Kunt u uw vraag korter stellen? Voor een volledige beoordeling kunt u ook een [vrijblijvende aanvraag](https://addico.nl/vrijblijvende-aanvraag/) indienen.'
    });
  }

  if (!process.env.OPENAI_API_KEY) {
    return res.status(503).json({
      reply: FALLBACK
    });
  }

  let keys;
  let reserved;

  try {
    keys = keysFor(req);
    reserved = reserveAmount(message);

    const decision = await redis([
      'EVAL',
      RESERVE,
      5,
      ...keys,
      reserved,
      5,
      30,
      20,
      DAY_BUDGET,
      MONTH_BUDGET,
      120,
      172800,
      120,
      172800,
      3456000
    ]);

    if (decision !== 0) {
      return res.status(429).json({
        reply: FALLBACK
      });
    }

  } catch (error) {

    // Zonder werkende kostenbeveiliging geen betaalde API-aanroep.

    console.warn('addico_chat_guard_unavailable');

    return res.status(503).json({
      reply: FALLBACK
    });
  }

  try {

    const response = await fetch(
      'https://api.openai.com/v1/chat/completions',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
        },
        body: JSON.stringify({
          model: MODEL,
          temperature: 0.2,
          max_tokens: MAX_OUTPUT,
          messages: [
            {
              role: 'system',
              content: SYSTEM_PROMPT
            },
            {
              role: 'user',
              content: message
            }
          ]
        }),
        signal: AbortSignal.timeout(20000)
      }
    );

    if (!response.ok) {

      console.warn(
        'addico_chat_openai_http',
        response.status
      );

      return res.status(503).json({
        reply: FALLBACK
      });
    }

    const data = await response.json();
    const charged = usageCharge(data.usage);

    if (charged !== null && charged < reserved) {

      try {

        await redis([
          'EVAL',
          RELEASE,
          2,
          keys[3],
          keys[4],
          reserved - charged
        ]);

      } catch {
        console.warn(
          'addico_chat_reservation_retained'
        );
      }

    } else if (
      charged !== null &&
      charged > reserved
    ) {

      try {

        await redis([
          'EVAL',
          `for i=1,2 do
            if redis.call('EXISTS',KEYS[i])==1 then
              redis.call('INCRBY',KEYS[i],tonumber(ARGV[1]))
            end
          end
          return 1`,
          2,
          keys[3],
          keys[4],
          charged - reserved
        ]);

      } catch {
        console.warn(
          'addico_chat_accounting_error'
        );
      }

      console.warn(
        'addico_chat_reservation_exceeded'
      );
    }

    console.info('addico_chat_usage', {
      model: MODEL,
      reservedMicroUSD: reserved,
      chargedMicroUSD: charged,
      promptTokens: data.usage?.prompt_tokens,
      completionTokens: data.usage?.completion_tokens
    });

    const reply = data.choices?.[0]?.message?.content;

    return res.status(200).json({
      reply:
        typeof reply === 'string' && reply.trim()
          ? reply.replace(/</g, '&lt;').replace(/>/g, '&gt;')
          : FALLBACK
    });

  } catch {

    console.warn('addico_chat_request_failed');

    return res.status(503).json({
      reply: FALLBACK
    });
  }
}
