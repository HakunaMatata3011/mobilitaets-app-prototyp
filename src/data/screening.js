// Screening-Fragenkatalog (Modul 1).
// Skala 0–4 (nach Barthel-ähnlicher Abstufung, für Pflegepersonal ohne
// therapeutisches Fachwissen formuliert):
//   0 = nicht möglich / nur mit vollständiger Hilfe
//   1 = nur mit erheblicher Hilfe (Körperhilfe einer Person)
//   2 = mit partieller Hilfe / unter Aufsicht
//   3 = mit geringer Hilfe / Hilfsmittel
//   4 = vollständig selbstständig und sicher

export const SKALA = [
  { wert: 0, label: 'Nicht möglich / vollständige Hilfe nötig' },
  { wert: 1, label: 'Nur mit erheblicher Hilfe (Körperhilfe)' },
  { wert: 2, label: 'Mit partieller Hilfe / unter Aufsicht' },
  { wert: 3, label: 'Mit geringer Hilfe / Hilfsmittel' },
  { wert: 4, label: 'Vollständig selbstständig und sicher' },
]

export const SCREENING_KATEGORIEN = [
  {
    id: 'mobilitaet',
    titel: 'Mobilität & Gehen',
    fragen: [
      {
        id: 'mob1',
        label: 'Gehen auf ebenem Boden (mit/ohne Gehhilfe)',
        hilfe: 'Beobachten Sie einen Gang über ca. 10 Meter im Flur. Welche Gehhilfe wird genutzt?',
      },
      {
        id: 'mob2',
        label: 'Treppen steigen (eine Etage oder wenige Stufen)',
        hilfe: 'Kann die Person eine kurze Treppe steigen – mit Handlauf, Gehhilfe oder Hilfe?',
      },
      {
        id: 'mob3',
        label: 'Sturzrisiko / Sicherheit beim Gehen',
        hilfe: 'Wie sicher wirkt die Person beim Gehen? Gab es Stürze in den letzten 3 Monaten? (wenig Sturzrisiko = hoher Wert)',
      },
    ],
  },
  {
    id: 'transfer',
    titel: 'Transfers (Aufstehen, Hinsetzen, Umsetzen)',
    fragen: [
      {
        id: 'tra1',
        label: 'Aufstehen vom Stuhl',
        hilfe: 'Kann die Person allein vom Stuhl aufstehen – mit oder ohne Armlehnen?',
      },
      {
        id: 'tra2',
        label: 'Transfer Bett ↔ Stuhl / Rollstuhl',
        hilfe: 'Kann die Person allein vom Bett in den Stuhl wechseln oder braucht sie Hilfe?',
      },
      {
        id: 'tra3',
        label: 'Hinsetzen (kontrolliert, ohne „Fallenlassen")',
        hilfe: 'Setzt die Person sich kontrolliert hin oder lässt sie sich fallen?',
      },
    ],
  },
  {
    id: 'kraft',
    titel: 'Kraft',
    fragen: [
      {
        id: 'kra1',
        label: 'Beinkraft (Aufstehen, Gehen, Treppensteigen)',
        hilfe: 'Wie kraftvoll wirken die Beine beim Aufstehen und Gehen?',
      },
      {
        id: 'kra2',
        label: 'Arm- und Handkraft (Tragen, Greifen, Aufdrehen)',
        hilfe: 'Kann die Person leichte Gegenstände tragen, eine Flasche aufdrehen, eine Tasche halten?',
      },
    ],
  },
  {
    id: 'balance',
    titel: 'Balance & Gleichgewicht',
    fragen: [
      {
        id: 'bal1',
        label: 'Sicheres Stehen (auch mit leichtem Stoß/Anstoßen)',
        hilfe: 'Steht die Person sicher, auch wenn sie leicht angestoßen wird oder sich umdreht?',
      },
      {
        id: 'bal2',
        label: 'Gleichgewicht beim An-/Ausziehen im Stehen',
        hilfe: 'Kann die Person sich im Stehen anziehen, ohne sich festhalten zu müssen?',
      },
    ],
  },
  {
    id: 'ausdauer',
    titel: 'Ausdauer',
    fragen: [
      {
        id: 'aus1',
        label: 'Belastbarkeit bei längeren Aktivitäten (15–20 Min.)',
        hilfe: 'Wie lange kann die Person eine Aktivität durchhalten, ohne erschöpft zu sein?',
      },
    ],
  },
  {
    id: 'motorik',
    titel: 'Motorik (Grob- und Feinmotorik)',
    fragen: [
      {
        id: 'mot1',
        label: 'Feinmotorik der Hände (Greifen, Knöpfe, Reißverschluss, Besteck)',
        hilfe: 'Kann die Person feine Tätigkeiten mit den Händen ausführen – z. B. Knöpfe schließen, Besteck halten, eine Flasche aufdrehen?',
      },
      {
        id: 'mot2',
        label: 'Koordination (gezielte Bewegungen, z. B. Gegenstand greifen)',
        hilfe: 'Trifft die Person Gegenstände gezielt, oder ist die Bewegung unsicher/zittrig?',
      },
    ],
  },
  {
    id: 'kognition',
    titel: 'Kognitive Aspekte (für das Training relevant)',
    fragen: [
      {
        id: 'kog1',
        label: 'Verstehen und Befolgen von Anweisungen',
        hilfe: 'Versteht die Person Anweisungen und kann sie sie umsetzen – auch bei mehreren Schritten?',
      },
      {
        id: 'kog2',
        label: 'Aufmerksamkeit & Konzentration während einer Übung',
        hilfe: 'Kann die Person sich ca. 10–15 Minuten konzentrieren, oder ist sie schnell abgelenkt?',
      },
    ],
  },
]

export const ZIEL_TYPEN = [
  { id: 'short', label: 'Kurzfristiges Ziel (2–4 Wochen)' },
  { id: 'long', label: 'Langfristiges Ziel (3–6 Monate)' },
]
