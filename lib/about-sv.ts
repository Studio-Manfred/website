import type { CopyPageContent } from "./copy-page";

// The Swedish About page. It follows lib/about.ts section by section
// (lib/services.test.ts checks it), plus two sections of its own about what we
// do, since the service pages are only in English (svOnly below). It and borrows the owner's own words from
// docs/copy/manifest.md where they overlap. Change both pages together.
/** Sections the English About page does not have. */
export const svOnly = ["Det här gör vi", "Kurser, workshops och coachning"];

export const aboutSv: CopyPageContent = {
  path: "/om-oss",
  lang: "sv",
  name: "Om oss",
  title: "Om Studio Manfred — design- och researchkonsulter i Stockholm",
  description: "Studio Manfred är ett litet team seniora konsulter i Stockholm. Vi jobbar med kundresearch, produktdesign och designledarskap, och vi lär genom att göra.",
  heading: "Vem är Manfred?",
  intro: [
    "Moa är det. Selma också. Och Markus. Och Jens.",
    "Det började som ett mellannamn. Jens, för att vara exakt. Jens Wedin, Håkan Appelgren och David Cederblad startade bolaget 2023, och det behövde heta något.",
    "Men ett namn gör inte så mycket på egen hand. Det gör människor. Moa får era kunder att prata. Selma gör det de ska använda. Markus testar om det fungerar. Jens hjälper dem som leder alltihop. Det är Manfred. Mindre ett namn, mer något vi gör.",
    "Och studion? Den delen är en liten vit lögn. Vi är ingen studio som tar emot en brief, sätter ett fast pris och kommer tillbaka med något färdigt. Vi är konsulter. Vi kommer till er, sitter med ert team och gör jobbet tillsammans.",
    "Kort sagt: Studio Manfred är ett litet team seniora konsulter i Stockholm. Vi hjälper företag med kundresearch, produkt-, UX- och tjänstedesign och designledarskap. Vi håller också kurser, workshops och coachning.",
  ],
  sections: [
    {
      heading: "Det här gör vi",
      blocks: [
        {
          kind: "points",
          items: [
            {
              title: "Kundresearch",
              text: [
                "Vet ni vad era kunder behöver? Eller har ni en riktigt bra känsla? Vi pratar med era kunder, ser dem använda er produkt och hjälper ert team att bestämma vad ni ska bygga härnäst.",
                "Intervjuer, användartester, fältstudier och siffror när det behövs. Ni får insikter ni kan använda på måndag, inte en rapport på 90 sidor. [Mer om kundresearch](/services/customer-research) (på engelska)",
              ],
            },
            {
              title: "Produkt-, UX- och tjänstedesign",
              text: [
                "Seniora designers som går in i ert team och gör jobbet. Från den första röriga skissen till det era kunder använder. Designsystem och tillgänglighet ingår.",
                "Vi designar, gör prototyper och jobbar sida vid sida med era utvecklare. De bygger. [Mer om design](/services/product-ux-service-design) (på engelska)",
              ],
            },
            {
              title: "Designledarskap",
              text: [
                "Vi går in som tillfälliga designledare, coachar de ledare ni har och hjälper designteam att jobba bättre. Precis när ni behöver det. Inte längre.",
                "Ett exempel: Jens var Design Director på Mentimeter i ett och ett halvt år, som konsult från Studio Manfred. Uppdraget gällde designgrunden, ett designsystem, innehåll och tillgänglighet, och ett gemensamt designspråk för hela företaget. [Mer om designledarskap](/services/design-leadership) (på engelska)",
              ],
            },
          ],
        },
        {
          kind: "text",
          text: "Vi är konsulter, inte en byrå med fasta priser. Vi jobbar hos er, med ert team, så länge ni behöver oss.",
        },
      ],
    },
    {
      heading: "Kurser, workshops och coachning",
      blocks: [
        {
          kind: "text",
          text: "Vi lär ut det vi gör: Product Discovery, DesignOps, Design Thinking, Impact Mapping, kundresekartläggning och Design Sprints. Vi håller kurser i tre format:",
        },
        {
          kind: "list",
          items: [
            "Öppna kurser hos oss på Manfred, för 5–10 personer.",
            "På skolor, till exempel Berghs School of Communication, för 10–20 personer.",
            "Internt hos er, anpassat efter ert team och er produkt, för 5–20 personer.",
          ],
        },
        {
          kind: "text",
          text: "Vi leder också workshops, till exempel på en av era egna kundresor, och coachar designledare och team. [Se alla kurser](/training-and-courses) (på engelska)",
        },
      ],
    },
    {
      heading: "Vi gör",
      blocks: [
        {
          kind: "text",
          text: "Det är hela vårt manifest, egentligen. Två ord. Här kommer det längre.",
        },
        {
          kind: "text",
          text: "Vi lever i en tid där farten premieras framför att bygga rätt sak. Ny teknik kommer varje dag, och många organisationer känner att de inte hänger med.",
        },
        {
          kind: "text",
          text: "Vi tror på att göra. Inte bara prata. Vi visar, och ni lär er, medan vi gör det tillsammans. Förändring sker en människa i taget.",
        },
        {
          kind: "points",
          items: [
            {
              title: "Små steg som faktiskt händer",
              text: [
                "Vi tar hellre ett litet steg som händer än gör en stor plan som aldrig landar. Så vi börjar, även när organisationen inte är helt redo. Vi testar, visar och lär medan vi bygger.",
                "Det som räknas är något som hänt på riktigt. En prototyp. En förbättring som är ute. Ett samtal som fick någon att tänka om.",
                "Och när det går trögt och är svårt? Då är vi kvar.",
              ],
            },
            {
              title: "AI behöver en förare",
              text: [
                "AI är ett verktyg. Inte svaret, och inte något man köper in för att det är ballt.",
                "Mer data och mer fart hjälper inte om ni är på väg åt fel håll. Därför lägger vi lika mycket kraft på människorna som styr som på tekniken. Och vi använder verktygen själva, så vi vet vad vi pratar om.",
              ],
            },
            {
              title: "Vi leder genom hantverk",
              text: [
                "Vi kan vår sak. Vi är nära nog att förstå er vardag och modiga nog att ifrågasätta den. Ödmjuka nog att lyssna, också.",
                "Ledare som tappar kontakten med det verkliga arbetet tappar också förtroendet. Alla märker det. Så vi leder genom att göra, hela vägen upp till ledningsgruppen.",
              ],
            },
            {
              title: "Helheten",
              text: [
                "Affär, design, teknik, research, marknad, juridik och säkerhet. Alla behövs för att skapa något som fungerar för kunderna, för företaget och för dem som jobbar där. Våra roller finns inom design, research och ledarskap. Våra huvuden är i alltihop.",
              ],
            },
          ],
        },
      ],
    },
    {
      heading: "Hur vi är",
      blocks: [
        {
          kind: "points",
          items: [
            {
              title: "Doers, makers, thinkers, builders.",
              text: [
                "Vi är fyra. De ni träffar är de som gör jobbet.",
              ],
            },
            {
              title: "Seniora.",
              text: [
                "Vi har suttit i produktteam, röriga scale-ups och kostymtunga organisationer. Inte mycket förvånar oss längre.",
              ],
            },
            {
              title: "Seriösa med hantverket.",
              text: [
                "Mindre seriösa med oss själva. En av oss har skrivit fyra artiklar om att vara medelmåttig på ett tv-spel.",
              ],
            },
          ],
        },
        {
          kind: "text",
          text: "Vi kallar blandningen Manfred Magic. Smart arbete, skarpt tänkande och lite kul.",
        },
      ],
    },
    {
      heading: "Möt Mmmms",
      blocks: [
        {
          kind: "people",
          items: [
            {
              name: "Jens Wedin",
              role: "Design Director och tjänstedesigner",
              text: "Över 20 år inom design. Coachar designledare, undervisar och var med och startade Design Leadership Community och State of Design Report.",
            },
            {
              name: "Moa Bogren",
              role: "Senior användarresearcher",
              text: "Över tio år av kundresearch, från banker till elsparkcyklar. Står också bakom Road to Average, artiklarna om tv-spel.",
            },
            {
              name: "Selma Hallqvist",
              role: "Senior produktdesigner",
              text: "Över tio år av digitala produkter. Native-appar, skarpt UI och tillgänglighet som inte kommer i efterhand.",
            },
            {
              name: "Markus Dahlbom",
              role: "Produktdesigner",
              text: "Jobbar där research, produkt och utveckling möts. Gillar ett bra experiment.",
            },
          ],
        },
      ],
    },
    {
      heading: "Vilka vi jobbar med",
      blocks: [
        {
          kind: "text",
          text: "Boka Direkt, Mentimeter, Fishbrain, Svea Bank och Trygg-Hansa, bland andra.",
        },
      ],
    },
    {
      heading: "Familjen",
      blocks: [
        {
          kind: "text",
          text: "Vi är en del av SeventyOne Group, tillsammans med SeventyOne Consulting (ledarskap, produkt och förändring) och Mather Studio (fristående konsulter). Behöver ni något vi inte gör? Då vet vi nog vem som gör det. [Mer om gruppen](/group)",
        },
      ],
    },
    {
      heading: "Det tråkiga men nyttiga",
      blocks: [
        {
          kind: "contact",
        },
      ],
    },
  ],
  cta: {
    heading: "Vill ni jobba med oss?",
    text: "Som kund? Hör av er, eller läs [vanliga frågor](/vanliga-fragor) först. Som kollega? [Så är det att jobba här](/join-us).",
    label: "Hör av er",
  },
};
