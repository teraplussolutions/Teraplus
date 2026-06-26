import type { ServiceProcessStep } from "@/lib/types/content";

export function makeProcess(serviceName: string): ServiceProcessStep[] {
  return [
    {
      step: "Otkrivanje i zahtevi",
      description: `Počinjemo strukturiranim radionicama da bismo razumeli vaše poslovne ciljeve, potrebe korisnika i tehnička ograničenja za ${serviceName.toLowerCase()}.`,
    },
    {
      step: "Arhitektura i planiranje",
      description:
        "Naš tim definiše arhitekturu rešenja, plan isporuke, prekretnice i metrike uspeha usklađene sa vašim operativnim prioritetima.",
    },
    {
      step: "Dizajn i razvoj",
      description:
        "Radimo u agilnim sprintovima sa redovnim demonstracijama, transparentnim praćenjem napretka i kontinuiranim osiguravanjem kvaliteta tokom celog razvoja.",
    },
    {
      step: "Testiranje i implementacija",
      description:
        "Rigorozno testiranje, validacija bezbednosti i fazna implementacija obezbeđuju stabilno pokretanje sa minimalnim prekidom vaših operacija.",
    },
    {
      step: "Podrška i optimizacija",
      description:
        "Monitoring nakon pokretanja, podešavanje performansi i kontinuirana podrška održavaju vaše rešenje pouzdanim, bezbednim i usklađenim sa promenljivim potrebama.",
    },
  ];
}
