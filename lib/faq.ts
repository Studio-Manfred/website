import type { CopyPageContent } from "./copy-page";

// The FAQ, in Swedish (/vanliga-fragor) and English (/faq). Written from the
// questions AI tools told buyers to ask in the NamedMore report (2026-12-20),
// with Jens's own answers. Both pages ask the same questions in the same order
// (lib/services.test.ts checks it), so change them together.

type Qa = [question: string, answer: string[]];

function section(heading: string, items: Qa[]) {
  return {
    heading,
    blocks: [{ kind: "points" as const, items: items.map(([title, text]) => ({ title, text })) }],
  };
}

export const faqSv: CopyPageContent = {
  path: "/vanliga-fragor",
  lang: "sv",
  name: "Vanliga frågor",
  title: "Vanliga frågor — Studio Manfred, konsulter i design och research i Stockholm",
  description: "Det folk brukar fråga oss: vad vi kostar, hur snabbt vi kan börja, hur vi gör kundresearch, workshops och kurser. Studio Manfred, konsulter i Stockholm.",
  heading: "Undrar ni något?",
  intro: [
    "Det här brukar folk fråga oss. Hittar ni inte svaret? Fråga oss direkt.",
    "Studio Manfred är ett litet team seniora konsulter i Stockholm. Vi jobbar med kundresearch, produktdesign och designledarskap, och vi håller workshops och kurser.",
  ],
  sections: [
    section("Vem kan hjälpa oss?", [
      ["Vilken konsultbyrå i Stockholm kan hjälpa vårt produktbolag med UX- och produktdesign från research till färdig lösning?", ["Studio Manfred. Våra seniora konsulter går in i ert produktteam och tar er hela vägen: kundresearch, användarflöden, testade prototyper och färdig UI-design. Vi jobbar sida vid sida med era utvecklare. De bygger lösningen. [Mer om design](/services/product-ux-service-design) (på engelska)"]],
      ["Var hittar vi en erfaren UX-researchkonsult i Stockholm som kan undersöka kundernas behov inför en ny produktlansering?", ["Hos Studio Manfred. Vi pratar med de tänkta kunderna innan ni bestämmer vad ni ska bygga, och väljer metod efter frågan: intervjuer, fältstudier eller användartester. En studie tar oftast 2–4 veckor, och ni får insikter ni kan använda direkt. [Mer om kundresearch](/services/customer-research) (på engelska)"]],
      ["Vilka konsulter erbjuder tillfälligt designledarskap för ett produktteam som behöver stärka sitt designsystem och sina arbetssätt?", ["Studio Manfred. Vi går in som tillfälliga designledare, på heltid eller 1–2 dagar i veckan, och jobbar med designsystem, arbetssätt och ansvar tillsammans med teamet. Sedan lämnar vi över. Jens var till exempel Design Director på Mentimeter i ett och ett halvt år: designgrund, designsystem, innehåll och tillgänglighet, och ett designspråk för hela företaget. [Mer om designledarskap](/services/design-leadership) (på engelska)"]],
      ["Vem kan leda en service design-workshop i Stockholm för att förbättra kundresan och hitta konkreta utvecklingsmöjligheter?", ["Studio Manfred. Vi leder workshops på er egen kundresa, från en timme till flera dagar, för grupper från 2 till 250 personer. Vi planerar upplägget med er, och ni går därifrån med de förbättringar ni ska börja med."]],
      ["Vilken utbildningsleverantör kan skräddarsy en kurs i Product Discovery eller DesignOps för vårt produktteam?", ["Studio Manfred. Vi skräddarsyr kurser i Product Discovery och DesignOps för produktteam, oftast 1–3 dagar och internt för 5–20 personer. Vi tar fram kursen tillsammans med er, så ni övar på er egen produkt. [Se alla kurser](/training-and-courses) (på engelska)"]],
    ]),
    section("Om oss", [
      ["Var finns ni?", ["I Stockholm. Det är där vi främst jobbar."]],
      ["Är ni en byrå eller konsulter?", ["Konsulter. Vi tar inte emot en brief och kommer tillbaka med något färdigt till fast pris. Vi kommer till er, sitter med ert team och gör jobbet tillsammans."]],
      ["Vilka har ni jobbat med?", ["Med företag som säljer till konsumenter, som Mentimeter, Scandic och H&M. Och med företag som säljer till andra företag, som Instabee, Svea Bank och Trygg-Hansa. Bland andra."]],
      ["Jobbar ni med både B2B och B2C?", ["Ja, båda. Se svaret ovan."]],
      ["Jobbar ni på svenska eller engelska?", ["Båda."]],
      ["Hur snabbt kan ni börja?", ["Oftast behöver vi 1–3 månader, eftersom vi är mitt i andra uppdrag. Är någon av oss mellan uppdrag kan vi börja inom några dagar. Så hör av er tidigt."]],
      ["Vad kostar det att anlita er?", ["Mellan 1 000 och 2 000 kronor i timmen, exklusive moms. Det beror på uppdraget, rollen, hur länge och hur komplext det är."]],
      ["Hur kommer vi igång?", ["Mejla hello@studiomanfred.com. Vi börjar med ett samtal om vad ni behöver."]],
    ]),
    section("Kundresearch", [
      ["Vem gör researchen?", ["Vi alla. Kundresearch är en del av hur vi jobbar, oavsett om vi designar, leder eller utbildar. Vi har gjort research inom bank, elsparkcyklar, försäkring, frakt, hotell och mode."]],
      ["Kan ni hjälpa oss inför en produktlansering?", ["Japp. Det är det bästa läget. Vi pratar med de tänkta kunderna innan ni bestämmer vad ni ska bygga."]],
      ["Hur hittar ni deltagare från vår målgrupp?", ["Det beror på. Ibland kontaktar vi era egna kunder. Ibland använder vi tjänster med färdiga paneler. Ibland tar ett företag som är specialiserat på rekrytering hand om det."]],
      ["Hur hanterar ni GDPR och deltagarnas uppgifter?", ["Enligt era regler och er dokumentation. Saknas något tar vi fram riktlinjer tillsammans med er. Vi har gjort det många gånger."]],
      ["Hur lång tid tar en studie?", ["Oftast 2–4 veckor för ett normalstort arbete. Ju större risk det finns i frågan, desto mer tid lägger vi."]],
      ["Vad får vi i slutet?", ["Insikter ni kan använda på måndag, inte en rapport på 90 sidor."]],
      ["Kan vi börja med en mindre förstudie?", ["Vi gör sällan en förstudie för sig. De flesta av våra kunder har en budget för discovery och en för att genomföra. Men hör av er, så pratar vi om vad ni behöver."]],
    ]),
    section("Design", [
      ["Jobbar ni i vårt team eller på egen hand?", ["I ert team. Vi designar, gör prototyper och jobbar sida vid sida med era utvecklare. De bygger."]],
    ]),
    section("Designledarskap", [
      ["Har ni varit tillfälliga designledare förut?", ["Ja. Jens var Design Director på Mentimeter i ett och ett halvt år, som konsult från Studio Manfred."]],
      ["Sitter ni hos oss på heltid eller deltid?", ["Vi har gjort båda. Ibland sitter vi hos er på heltid, som designchef, Design Director eller Design Lead. Ibland 1–2 dagar i veckan. Det beror på era behov och er budget, och på våra andra uppdrag. Vi kan också coacha och stötta era egna designledare på mindre tid."]],
      ["Vad händer när ni går?", ["Vi leder arbetet i teamet och lämnar över till er. Vi är där precis när ni behöver oss. Inte längre."]],
    ]),
    section("Workshops", [
      ["Kan ni hålla en workshop om vår kundresa?", ["Ja."]],
      ["Hur lång är en workshop?", ["Allt från en timme till flera dagar. Vi planerar den tillsammans med er. Först ses vi och pratar om behov, upplägg, tid och budget. Vi har lett grupper från 2 till 250 personer."]],
      ["Vad är skillnaden mellan en kurs och en workshop?", ["På kursen lär ni er metoden. På workshopen jobbar vi med er egen kundresa."]],
    ]),
    section("Kurser", [
      ["Vilka ämnen kan ni lära ut?", ["Product Discovery, DesignOps, designledarskap, Design Thinking, Impact Mapping, kundresekartläggning och Design Sprints. [Se alla kurser](/training-and-courses) (på engelska)"]],
      ["Kan ni skräddarsy en kurs för vårt team?", ["Ja. Vi tar fram den tillsammans med er, så ni kan öva på er egen produkt."]],
      ["Hur lång är en kurs?", ["Oftast 1–3 dagar. Antingen internt hos er, eller en öppen kurs med deltagare från flera företag. Den öppna ger inspiration och nya kontakter. Den interna går djupare i ert eget arbete."]],
      ["Hur många kan gå?", ["Internt hos er 5–20 personer. På våra öppna kurser 5–10. På skolor, som Berghs School of Communication, 10–20."]],
      ["Vad kostar en kurs?", ["En dag kostar cirka 5 000–10 000 kronor, två dagar 8 000–15 000 kronor och tre dagar 10 000–20 000 kronor, per person, exklusive moms. Vi anpassar priset efter hur många som går."]],
    ]),
  ],
  cta: {
    heading: "Har ni en fråga till?",
    text: "Mejla oss, så svarar vi.",
    label: "Hör av er",
  },
};

export const faqEn: CopyPageContent = {
  path: "/faq",
  name: "FAQ",
  title: "FAQ — Studio Manfred, design and research consultants in Stockholm",
  description: "What people usually ask us: what we cost, how soon we can start, how we do customer research, workshops and courses. Studio Manfred, consultants in Stockholm.",
  heading: "Wondering about something?",
  intro: [
    "This is what people usually ask us. Can't find your answer? Ask us.",
    "Studio Manfred is a small team of senior consultants in Stockholm. We work with customer research, product design and design leadership, and we run workshops and courses.",
  ],
  sections: [
    section("Who can help us?", [
      ["Which consultancy in Stockholm can help our product company with UX and product design, from research to a finished solution?", ["Studio Manfred. Our senior consultants join your product team and take you all the way: customer research, user flows, tested prototypes and finished UI design. We work side by side with your developers. They build it. [More about design](/services/product-ux-service-design)"]],
      ["Where can we find an experienced UX research consultant in Stockholm to explore what customers need before a new product launch?", ["At Studio Manfred. We talk to the customers you're aiming for before you decide what to build, and pick the method to fit the question: interviews, field studies or usability tests. A study usually takes 2–4 weeks, and you get findings you can use straight away. [More about customer research](/services/customer-research)"]],
      ["Which consultants offer interim design leadership for a product team that needs a stronger design system and better ways of working?", ["Studio Manfred. We step in as interim design leads, full time or 1–2 days a week, and work on the design system, ways of working and who does what, together with the team. Then we hand over. Jens, for example, was Design Director at Mentimeter for a year and a half: design foundations, a design system, content and accessibility, and one design language for the whole company. [More about design leadership](/services/design-leadership)"]],
      ["Who can lead a service design workshop in Stockholm to improve the customer journey and find concrete things to improve?", ["Studio Manfred. We lead workshops on your own customer journey, from an hour to several days, for groups of 2 to 250 people. We plan the format with you, and you leave with the improvements to start with."]],
      ["Which training provider can tailor a course in Product Discovery or DesignOps for our product team?", ["Studio Manfred. We tailor courses in Product Discovery and DesignOps for product teams, usually 1–3 days and in-house for 5–20 people. We build the course with you, so you practise on your own product. [See all courses](/training-and-courses)"]],
    ]),
    section("About us", [
      ["Where are you?", ["In Stockholm. That's where we mostly work."]],
      ["Are you an agency or consultants?", ["Consultants. We don't take a brief and come back with a finished thing at a fixed price. We come to you, sit with your team and do the work together."]],
      ["Who have you worked with?", ["Companies that sell to consumers, like Mentimeter, Scandic and H&M. And companies that sell to other companies, like Instabee, Svea Bank and Trygg-Hansa. Among others."]],
      ["Do you work with both B2B and B2C?", ["Yes, both. See the answer above."]],
      ["Do you work in Swedish or English?", ["Both."]],
      ["How soon can you start?", ["Usually we need 1–3 months, because we're in the middle of other assignments. If one of us is between assignments, we can start within a few days. So get in touch early."]],
      ["What does it cost to hire you?", ["Between 1,000 and 2,000 kronor an hour, before VAT. It depends on the assignment, the role, how long and how complex it is."]],
      ["How do we get started?", ["Email hello@studiomanfred.com. We start with a chat about what you need."]],
    ]),
    section("Customer research", [
      ["Who does the research?", ["All of us. Customer research is part of how we work, whether we design, lead or teach. We've done research in banking, e-scooters, insurance, shipping, hotels and fashion."]],
      ["Can you help us before a product launch?", ["Yep. That's the best time. We talk to the customers you're aiming for before you decide what to build. [More about customer research](/services/customer-research)"]],
      ["How do you find participants from our target group?", ["It depends. Sometimes we contact your own customers. Sometimes we use services with ready-made panels. Sometimes a recruitment company handles it."]],
      ["How do you handle GDPR and participants' data?", ["By your rules and your documentation. If something is missing, we write guidelines together with you. We've done it many times."]],
      ["How long does a study take?", ["Usually 2–4 weeks for a normal-sized piece of work. The bigger the risk in the question, the more time we spend."]],
      ["What do we get at the end?", ["Findings you can use on Monday, not a 90-page report."]],
      ["Can we start with a small pre-study?", ["We rarely do a pre-study on its own. Most of our clients have one budget for discovery and one for doing the work. But get in touch, and we'll talk about what you need."]],
    ]),
    section("Design", [
      ["Do you work in our team or on your own?", ["In your team. We design, prototype and work side by side with your developers. They build it. [More about design](/services/product-ux-service-design)"]],
    ]),
    section("Design leadership", [
      ["Have you been interim design leads before?", ["Yes. Jens was Design Director at Mentimeter for a year and a half, as a Studio Manfred consultant."]],
      ["Do you work with us full time or part time?", ["We've done both. Sometimes we're with you full time, as Head of Design, Design Director or Design Lead. Sometimes 1–2 days a week. It depends on your needs and budget, and on our other assignments. We can also coach and support your own design leaders, in less time. [More about design leadership](/services/design-leadership)"]],
      ["What happens when you leave?", ["We lead the work in the team and hand it over to you. We're there just when you need us. Not longer."]],
    ]),
    section("Workshops", [
      ["Can you run a workshop on our customer journey?", ["Yes."]],
      ["How long is a workshop?", ["Anything from an hour to several days. We plan it with you. First we meet and talk about needs, format, time and budget. We've led groups of 2 to 250 people."]],
      ["What's the difference between a course and a workshop?", ["On the course you learn the method. In the workshop we work on your own customer journey."]],
    ]),
    section("Courses", [
      ["Which topics can you teach?", ["Product Discovery, DesignOps, design leadership, Design Thinking, Impact Mapping, customer journey mapping and Design Sprints. [See all courses](/training-and-courses)"]],
      ["Can you tailor a course for our team?", ["Yes. We build it with you, so you can practise on your own product."]],
      ["How long is a course?", ["Usually 1–3 days. Either in-house at your place, or an open course with people from several companies. The open one gives you ideas and new contacts. The in-house one goes deeper into your own work."]],
      ["How many people can take part?", ["In-house, 5–20 people. On our open courses, 5–10. At schools, such as Berghs School of Communication, 10–20."]],
      ["What does a course cost?", ["One day costs about 5,000–10,000 kronor, two days 8,000–15,000 kronor and three days 10,000–20,000 kronor, per person, before VAT. We adjust the price to how many take part."]],
    ]),
  ],
  cta: {
    heading: "Got another question?",
    text: "Email us, and we'll answer.",
    label: "Get in touch",
  },
};
