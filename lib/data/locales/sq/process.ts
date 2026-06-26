import type { ServiceProcessStep } from "@/lib/types/content";

export function makeProcess(serviceName: string): ServiceProcessStep[] {
  return [
    {
      step: "Zbulimi & Kërkesat",
      description: `Fillojmë me workshop-e të strukturuara për të kuptuar objektivat tuaja të biznesit, nevojat e përdoruesve dhe kufizimet teknike për ${serviceName.toLowerCase()}.`,
    },
    {
      step: "Arkitektura & Planifikimi",
      description:
        "Ekipi ynë përcakton arkitekturën e zgjidhjes, planin e dorëzimit, pikat kryesore dhe metrikat e suksesit të harmonizuara me prioritetet tuaja operacionale.",
    },
    {
      step: "Dizajni & Zhvillimi",
      description:
        "Ekzekutojmë në sprint-e agile me demonstrime të rregullta, ndjekje transparente të progresit dhe sigurim të vazhdueshëm të cilësisë gjatë gjithë zhvillimit.",
    },
    {
      step: "Testimi & Deployimi",
      description:
        "Testimi rigoroz, validimi i sigurisë dhe deployimi i fazuar sigurojnë një lansim të qëndrueshëm me ndërprerje minimale të operacioneve tuaja.",
    },
    {
      step: "Mbështetja & Optimizimi",
      description:
        "Monitorimi pas lansimit, rregullimi i performancës dhe mbështetja e vazhdueshme e mbajnë zgjidhjen tuaj të besueshme, të sigurt dhe të harmonizuar me nevojat në zhvillim.",
    },
  ];
}
