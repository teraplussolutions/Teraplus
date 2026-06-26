// Generates el, sq, sr locale companion files with full translations
import { writeFileSync, mkdirSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const localesDir = join(__dirname, "../lib/data/locales");

function esc(s) {
  return JSON.stringify(s);
}

function write(rel, content) {
  const fp = join(localesDir, rel);
  mkdirSync(dirname(fp), { recursive: true });
  writeFileSync(fp, content, "utf8");
}

const processSteps = {
  el: [
    {
      step: "Ανακάλυψη & Απαιτήσεις",
      desc: "Ξεκινάμε με δομημένα εργαστήρια για να κατανοήσουμε τους επιχειρηματικούς σας στόχους, τις ανάγκες των χρηστών και τους τεχνικούς περιορισμούς για __SERVICE__.",
    },
    {
      step: "Αρχιτεκτονική & Σχεδιασμός",
      desc: "Η ομάδα μας ορίζει την αρχιτεκτονική της λύσης, τον οδικό χάρτη παράδοσης, τα ορόσημα και τις μετρήσεις επιτυχίας ευθυγραμμισμένες με τις επιχειρηματικές σας προτεραιότητες.",
    },
    {
      step: "Σχεδιασμός & Ανάπτυξη",
      desc: "Εκτελούμε σε ευέλικτα sprints με τακτικές επιδείξεις, διαφανή παρακολούθηση προόδου και συνεχή διασφάλιση ποιότητας καθ' όλη τη διάρκεια της ανάπτυξης.",
    },
    {
      step: "Δοκιμές & Ανάπτυξη",
      desc: "Αυστηρές δοκιμές, επικύρωση ασφάλειας και σταδιακή ανάπτυξη εξασφαλίζουν σταθερή εκκίνηση με ελάχιστη διακοπή των λειτουργιών σας.",
    },
    {
      step: "Υποστήριξη & Βελτιστοποίηση",
      desc: "Η παρακολούθηση μετά την εκκίνηση, η βελτίωση απόδοσης και η συνεχής υποστήριξη διατηρούν τη λύση σας αξιόπιστη, ασφαλή και ευθυγραμμισμένη με εξελισσόμενες ανάγκες.",
    },
  ],
  sq: [
    {
      step: "Zbulimi & Kërkesat",
      desc: "Fillojmë me workshop-e të strukturuara për të kuptuar objektivat tuaja të biznesit, nevojat e përdoruesve dhe kufizimet teknike për __SERVICE__.",
    },
    {
      step: "Arkitektura & Planifikimi",
      desc: "Ekipi ynë përcakton arkitekturën e zgjidhjes, planin e dorëzimit, pikat kryesore dhe metrikat e suksesit të harmonizuara me prioritetet tuaja operacionale.",
    },
    {
      step: "Dizajni & Zhvillimi",
      desc: "Ekzekutojmë në sprint-e agile me demonstrime të rregullta, ndjekje transparente të progresit dhe sigurim të vazhdueshëm të cilësisë gjatë gjithë zhvillimit.",
    },
    {
      step: "Testimi & Deployimi",
      desc: "Testimi rigoroz, validimi i sigurisë dhe deployimi i fazuar sigurojnë një lansim të qëndrueshëm me ndërprerje minimale të operacioneve tuaja.",
    },
    {
      step: "Mbështetja & Optimizimi",
      desc: "Monitorimi pas lansimit, rregullimi i performancës dhe mbështetja e vazhdueshme e mbajnë zgjidhjen tuaj të besueshme, të sigurt dhe të harmonizuar me nevojat në zhvillim.",
    },
  ],
  sr: [
    {
      step: "Otkrivanje i zahtevi",
      desc: "Počinjemo strukturiranim radionicama da bismo razumeli vaše poslovne ciljeve, potrebe korisnika i tehnička ograničenja za __SERVICE__.",
    },
    {
      step: "Arhitektura i planiranje",
      desc: "Naš tim definiše arhitekturu rešenja, plan isporuke, prekretnice i metrike uspeha usklađene sa vašim operativnim prioritetima.",
    },
    {
      step: "Dizajn i razvoj",
      desc: "Radimo u agilnim sprintovima sa redovnim demonstracijama, transparentnim praćenjem napretka i kontinuiranim osiguravanjem kvaliteta tokom celog razvoja.",
    },
    {
      step: "Testiranje i implementacija",
      desc: "Rigorozno testiranje, validacija bezbednosti i fazna implementacija obezbeđuju stabilno pokretanje sa minimalnim prekidom vaših operacija.",
    },
    {
      step: "Podrška i optimizacija",
      desc: "Monitoring nakon pokretanja, podešavanje performansi i kontinuirana podrška održavaju vaše rešenje pouzdanim, bezbednim i usklađenim sa promenljivim potrebama.",
    },
  ],
};

function makeProcessFile(locale) {
  const steps = processSteps[locale];
  const desc0 = steps[0].desc.replace("__SERVICE__", "${serviceName.toLowerCase()}");
  return `import type { ServiceProcessStep } from "@/lib/types/content";

export function makeProcess(serviceName: string): ServiceProcessStep[] {
  return [
    { step: ${esc(steps[0].step)}, description: \`${desc0}\` },
    { step: ${esc(steps[1].step)}, description: ${esc(steps[1].desc)} },
    { step: ${esc(steps[2].step)}, description: ${esc(steps[2].desc)} },
    { step: ${esc(steps[3].step)}, description: ${esc(steps[3].desc)} },
    { step: ${esc(steps[4].step)}, description: ${esc(steps[4].desc)} },
  ];
}
`;
}

console.log("Use full translation data - this is a stub");
