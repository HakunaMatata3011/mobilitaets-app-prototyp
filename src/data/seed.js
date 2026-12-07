// Fiktive Beispieldaten für die Demo.
// Bewohnerin 1 (Erika Bauer) hat bereits Erst- + Folge-Screening, Trainingsplan
// und protokollierte Einheiten – damit ist die Auswertung sofort demonstrierbar.

function isoDaysAgo(days) {
  const d = new Date()
  d.setDate(d.getDate() - days)
  return d.toISOString().slice(0, 10)
}

export function seedData() {
  return {
    residents: [
      {
        id: 'b1',
        name: 'Erika Bauer',
        zimmer: '12a',
        alter: 84,
        fotoFarbe: '#7c5cbf',
        hinweise: 'Sturzrisiko erhöht (2 Stürze im letzten Jahr), rechte Hüfte operiert (TEP 2022), nutzt Gehstock',
        erstelltAm: isoDaysAgo(120),
        screenings: [
          {
            id: 's1',
            datum: isoDaysAgo(90),
            typ: 'Erstscreening',
            gehhilfe: 'Gehstock',
            sturzrisiko: 'hoch',
            werte: { mob1: 2, mob2: 1, mob3: 1, tra1: 2, tra2: 1, tra3: 2, kra1: 2, kra2: 2, bal1: 1, bal2: 1, aus1: 2, mot1: 3, mot2: 3, kog1: 4, kog2: 3 },
            bedarfe: ['koerperpflege', 'mobilitaet', 'treppen', 'essen'],
            ziele: [
              { id: 'z1', text: 'Sicher vom Stuhl aufstehen können (ohne Hilfe)', typ: 'short', status: 'erreicht' },
              { id: 'z2', text: 'Allein zur Toilette gehen können', typ: 'short', status: 'in Arbeit' },
              { id: 'z3', text: 'Treppen im Hausflur allein steigen', typ: 'long', status: 'in Arbeit' },
            ],
          },
          {
            id: 's2',
            datum: isoDaysAgo(62),
            typ: 'Verlaufskontrolle',
            gehhilfe: 'Gehstock',
            sturzrisiko: 'mittel',
            werte: { mob1: 3, mob2: 2, mob3: 2, tra1: 3, tra2: 2, tra3: 3, kra1: 3, kra2: 3, bal1: 2, bal2: 2, aus1: 3, mot1: 3, mot2: 3, kog1: 4, kog2: 3 },
            bedarfe: ['koerperpflege', 'mobilitaet', 'treppen', 'essen'],
            ziele: [
              { id: 'z1', text: 'Sicher vom Stuhl aufstehen können (ohne Hilfe)', typ: 'short', status: 'erreicht' },
              { id: 'z2', text: 'Allein zur Toilette gehen können', typ: 'short', status: 'in Arbeit' },
              { id: 'z3', text: 'Treppen im Hausflur allein steigen', typ: 'long', status: 'in Arbeit' },
            ],
          },
          {
            id: 's3',
            datum: isoDaysAgo(28),
            typ: 'Verlaufskontrolle (4 Wochen)',
            gehhilfe: 'Gehstock',
            sturzrisiko: 'mittel',
            werte: { mob1: 3, mob2: 2, mob3: 2, tra1: 4, tra2: 3, tra3: 3, kra1: 3, kra2: 3, bal1: 2, bal2: 3, aus1: 3, mot1: 4, mot2: 3, kog1: 4, kog2: 4 },
            bedarfe: ['koerperpflege', 'mobilitaet', 'treppen', 'essen'],
            ziele: [
              { id: 'z1', text: 'Sicher vom Stuhl aufstehen können (ohne Hilfe)', typ: 'short', status: 'erreicht' },
              { id: 'z2', text: 'Allein zur Toilette gehen können', typ: 'short', status: 'in Arbeit' },
              { id: 'z3', text: 'Treppen im Hausflur allein steigen', typ: 'long', status: 'in Arbeit' },
            ],
          },
        ],
        plans: [
          {
            id: 'p1',
            screeningId: 's1',
            datum: isoDaysAgo(90),
            version: 1,
            status: 'abgeschlossen',
            titel: 'Trainingsplan v1 (Basis: Erstscreening)',
            uebungen: ['ex02', 'ex03', 'ex11', 'ex12', 'ex05', 'ex08', 'ex01', 'ex18'],
            manuellAusgeblendet: [],
            einheiten: [
              { id: 'e1', datum: isoDaysAgo(88), dauerMin: 25, absolviert: ['ex02', 'ex03', 'ex11'], anmerkung: 'Guter Start, Aufstehen noch unsicher.' },
              { id: 'e2', datum: isoDaysAgo(85), dauerMin: 30, absolviert: ['ex02', 'ex11', 'ex12', 'ex05'], anmerkung: 'Balance-Übung zuerst schwer, dann besser.' },
              { id: 'e3', datum: isoDaysAgo(81), dauerMin: 20, absolviert: ['ex02', 'ex08', 'ex01'], anmerkung: 'Kurze Einheit, Bewohnerin müde.' },
              { id: 'e4', datum: isoDaysAgo(76), dauerMin: 30, absolviert: ['ex02', 'ex03', 'ex11', 'ex12', 'ex05'], anmerkung: '' },
              { id: 'e5', datum: isoDaysAgo(71), dauerMin: 35, absolviert: ['ex02', 'ex03', 'ex11', 'ex12', 'ex05', 'ex08'], anmerkung: 'Aufstehen deutlich sicherer geworden.' },
              { id: 'e6', datum: isoDaysAgo(66), dauerMin: 30, absolviert: ['ex02', 'ex11', 'ex12', 'ex05', 'ex01'], anmerkung: '' },
              { id: 'e7', datum: isoDaysAgo(59), dauerMin: 30, absolviert: ['ex02', 'ex03', 'ex11', 'ex18'], anmerkung: 'Toiletten-Übung erstmals gut gelangen.' },
              { id: 'e8', datum: isoDaysAgo(55), dauerMin: 35, absolviert: ['ex02', 'ex03', 'ex11', 'ex12', 'ex05', 'ex08', 'ex18'], anmerkung: '' },
              { id: 'e9', datum: isoDaysAgo(48), dauerMin: 30, absolviert: ['ex02', 'ex11', 'ex12', 'ex05', 'ex01', 'ex18'], anmerkung: 'Weniger Pausen nötig.' },
              { id: 'e10', datum: isoDaysAgo(41), dauerMin: 35, absolviert: ['ex02', 'ex03', 'ex11', 'ex12', 'ex05', 'ex08', 'ex18'], anmerkung: '' },
              { id: 'e11', datum: isoDaysAgo(34), dauerMin: 30, absolviert: ['ex02', 'ex11', 'ex18', 'ex01'], anmerkung: '' },
              { id: 'e12', datum: isoDaysAgo(30), dauerMin: 35, absolviert: ['ex02', 'ex03', 'ex11', 'ex12', 'ex05', 'ex08', 'ex18'], anmerkung: 'Sehr motiviert heute.' },
            ],
          },
          {
            id: 'p2',
            screeningId: 's3',
            datum: isoDaysAgo(28),
            version: 2,
            status: 'aktiv',
            titel: 'Trainingsplan v2 (angepasst nach Auswertung)',
            uebungen: ['ex17', 'ex04', 'ex11', 'ex12', 'ex13', 'ex15', 'ex18', 'ex08', 'ex01'],
            manuellAusgeblendet: ['ex02'],
            einheiten: [
              { id: 'e13', datum: isoDaysAgo(24), dauerMin: 30, absolviert: ['ex17', 'ex11', 'ex12', 'ex18'], anmerkung: 'Aufstehen ohne Armlehnen erstmals sicher.' },
              { id: 'e14', datum: isoDaysAgo(20), dauerMin: 35, absolviert: ['ex04', 'ex11', 'ex12', 'ex13', 'ex15', 'ex18'], anmerkung: '5 Stufen geschafft!' },
              { id: 'e15', datum: isoDaysAgo(15), dauerMin: 30, absolviert: ['ex17', 'ex11', 'ex18', 'ex08'], anmerkung: '' },
              { id: 'e16', datum: isoDaysAgo(10), dauerMin: 35, absolviert: ['ex04', 'ex11', 'ex12', 'ex15', 'ex18', 'ex01'], anmerkung: '' },
              { id: 'e17', datum: isoDaysAgo(4), dauerMin: 35, absolviert: ['ex17', 'ex04', 'ex11', 'ex12', 'ex13', 'ex15', 'ex18'], anmerkung: 'Bestform seit Wochen.' },
            ],
          },
        ],
      },
      {
        id: 'b2',
        name: 'Heinz Krüger',
        zimmer: '7b',
        alter: 79,
        fotoFarbe: '#2e7d6b',
        hinweise: 'Demenz (leicht), hört schlecht auf dem linken Ohr, braucht bei längeren Wegen Rollator',
        erstelltAm: isoDaysAgo(45),
        screenings: [
          {
            id: 's1',
            datum: isoDaysAgo(40),
            typ: 'Erstscreening',
            gehhilfe: 'Rollator',
            sturzrisiko: 'mittel',
            werte: { mob1: 2, mob2: 0, mob3: 2, tra1: 3, tra2: 2, tra3: 3, kra1: 2, kra2: 2, bal1: 2, bal2: 2, aus1: 1, mot1: 2, mot2: 2, kog1: 2, kog2: 2 },
            bedarfe: ['haushalt', 'essen', 'koerperpflege', 'anziehen'],
            ziele: [
              { id: 'z1', text: 'Selbstständig essen und trinken können', typ: 'short', status: 'erreicht' },
              { id: 'z2', text: 'Jacke allein anziehen können', typ: 'short', status: 'in Arbeit' },
              { id: 'z3', text: 'Kurze Strecke ohne Rollator gehen', typ: 'long', status: 'offen' },
            ],
          },
        ],
        plans: [
          {
            id: 'p1',
            screeningId: 's1',
            datum: isoDaysAgo(40),
            version: 1,
            status: 'aktiv',
            titel: 'Trainingsplan v1 (Basis: Erstscreening)',
            uebungen: ['ex08', 'ex07', 'ex10', 'ex02', 'ex11', 'ex12', 'ex15', 'ex14'],
            manuellAusgeblendet: [],
            einheiten: [
              { id: 'e1', datum: isoDaysAgo(37), dauerMin: 20, absolviert: ['ex08', 'ex02', 'ex11'], anmerkung: 'Kurze Aufmerksamkeitsspanne, Pausen gemacht.' },
              { id: 'e2', datum: isoDaysAgo(32), dauerMin: 25, absolviert: ['ex08', 'ex07', 'ex02', 'ex11', 'ex12'], anmerkung: 'Jacke anziehen mit Hilfe gelungen.' },
              { id: 'e3', datum: isoDaysAgo(26), dauerMin: 20, absolviert: ['ex08', 'ex10', 'ex02'], anmerkung: '' },
              { id: 'e4', datum: isoDaysAgo(20), dauerMin: 25, absolviert: ['ex08', 'ex07', 'ex10', 'ex11', 'ex14'], anmerkung: 'Gute Stimmung heute.' },
              { id: 'e5', datum: isoDaysAgo(13), dauerMin: 25, absolviert: ['ex08', 'ex07', 'ex02', 'ex11', 'ex12'], anmerkung: '' },
              { id: 'e6', datum: isoDaysAgo(6), dauerMin: 30, absolviert: ['ex08', 'ex07', 'ex10', 'ex02', 'ex11', 'ex14', 'ex15'], anmerkung: 'Längere Einheit ohne Ermüdung.' },
            ],
          },
        ],
      },
      {
        id: 'b3',
        name: 'Maria Schneider',
        zimmer: '3c',
        alter: 91,
        fotoFarbe: '#b5543f',
        hinweise: 'Rollstuhlnutzerin, Rheuma in beiden Händen, douleur beim Greifen, kognitive Einschränkungen gering',
        erstelltAm: isoDaysAgo(10),
        screenings: [
          {
            id: 's1',
            datum: isoDaysAgo(8),
            typ: 'Erstscreening',
            gehhilfe: 'Rollstuhl',
            sturzrisiko: 'niedrig (sitzt)',
            werte: { mob1: 0, mob2: 0, mob3: 3, tra1: 2, tra2: 1, tra3: 2, kra1: 1, kra2: 1, bal1: 2, bal2: 1, aus1: 2, mot1: 1, mot2: 2, kog1: 3, kog2: 3 },
            bedarfe: ['koerperpflege', 'essen', 'anziehen', 'haushalt'],
            ziele: [
              { id: 'z1', text: 'Beim Transfer in den Stuhl weniger Hilfe brauchen', typ: 'short', status: 'in Arbeit' },
              { id: 'z2', text: 'Selbstständig aus dem Glas trinken', typ: 'short', status: 'in Arbeit' },
              { id: 'z3', text: 'Mit den Händen wieder eine Flasche öffnen können', typ: 'long', status: 'offen' },
            ],
          },
        ],
        plans: [
          {
            id: 'p1',
            screeningId: 's1',
            datum: isoDaysAgo(8),
            version: 1,
            status: 'aktiv',
            titel: 'Trainingsplan v1 (Basis: Erstscreening)',
            uebungen: ['ex03', 'ex08', 'ex01', 'ex10', 'ex14', 'ex07', 'ex18', 'ex12'],
            manuellAusgeblendet: [],
            einheiten: [
              { id: 'e1', datum: isoDaysAgo(5), dauerMin: 20, absolviert: ['ex03', 'ex08', 'ex14'], anmerkung: 'Transfer mit etwas weniger Hilfe.' },
              { id: 'e2', datum: isoDaysAgo(2), dauerMin: 25, absolviert: ['ex08', 'ex01', 'ex10', 'ex14'], anmerkung: '' },
            ],
          },
        ],
      },
    ],
  }
}
