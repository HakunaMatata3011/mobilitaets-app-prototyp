// Zentraler App-State mit localStorage-Persistenz.
// Im Prototyp genügt localStorage; produktiv: Datenbank + Auth (siehe Doku).
import { seedData } from './data/seed.js'
import { EXERCISES, BEDARFE } from './data/exercises.js'
import { SCREENING_KATEGORIEN } from './data/screening.js'

const KEY = 'mobilapp_state_v1'

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return JSON.parse(raw)
  } catch (e) {
    console.warn('Konnte gespeicherten Zustand nicht laden, starte mit Beispieldaten.', e)
  }
  const seed = seedData()
  localStorage.setItem(KEY, JSON.stringify(seed))
  return seed
}

export function saveState(state) {
  localStorage.setItem(KEY, JSON.stringify(state))
}

export function resetState() {
  localStorage.removeItem(KEY)
  return seedData()
}

export function uid(prefix = 'id') {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`
}

export function todayISO() {
  return new Date().toISOString().slice(0, 10)
}

// --- Trainingsplan-Generierung (regelbasiert aus dem Screening) -------------

// Welches Fähigkeitstag hat Priorität, wenn ein Screening-Wert niedrig ist.
const FAEHIGKEIT_TAGS = {
  mobilitaet: ['Mobilität'],
  transfer: ['Transfer'],
  kraft: ['Kraft'],
  balance: ['Balance'],
  ausdauer: ['Ausdauer'],
  motorik: ['Feinmotorik', 'Grobmotorik'],
}

const BEDARF_TAGS = {
  haushalt: 'Haushalt',
  treppen: 'Treppen steigen',
  einkaeufe: 'Einkäufe',
  koerperpflege: 'Körperpflege',
  anziehen: 'An- und Ausziehen',
  essen: 'Essen und Trinken',
  mobilitaet: 'Mobilität',
}

const FRAGEN_ZU_KATEGORIE = {}
SCREENING_KATEGORIEN.forEach((k) => {
  FRAGEN_ZU_KATEGORIE[k.id] = k.fragen.map((f) => f.id)
})

export function kategorieDurchschnitt(screening, katId) {
  const ids = FRAGEN_ZU_KATEGORIE[katId] || []
  const werte = ids.map((id) => screening.werte[id]).filter((v) => typeof v === 'number')
  if (!werte.length) return null
  return werte.reduce((a, b) => a + b, 0) / werte.length
}

export function generierePlan(screening, version = 1, vorgaengerPlan = null) {
  const bedarfe = (screening.bedarfe || []).map((b) => BEDARF_TAGS[b]).filter(Boolean)
  const schwach = SCREENING_KATEGORIEN.filter((k) => {
    const d = kategorieDurchschnitt(screening, k.id)
    return d !== null && d <= 2.2
  }).map((k) => k.id)

  const benoetigteTags = new Set()
  schwach.forEach((k) => (FAEHIGKEIT_TAGS[k] || []).forEach((t) => benoetigteTags.add(t)))
  bedarfe.forEach((b) => benoetigteTags.add(b))

  // Übungen wählen: zuerst gezielte Defizit-/Bedarfs-Abdeckung, dann Allgemeinübungen.
  const gewaehlt = []
  const push = (ex) => { if (!gewaehlt.includes(ex.id)) gewaehlt.push(ex.id) }

  EXERCISES.forEach((ex) => {
    const decktBedarf = bedarfe.includes(ex.bedarf)
    const decktDefizit = schwach.some((k) => (FAEHIGKEIT_TAGS[k] || []).includes(ex.faehigkeit))
    if (decktBedarf && decktDefizit) push(ex)
  })
  EXERCISES.forEach((ex) => {
    if (bedarfe.includes(ex.bedarf) || (FAEHIGKEIT_TAGS[schwach.find((k) => (FAEHIGKEIT_TAGS[k] || []).includes(ex.faehigkeit))] && schwach.some((k) => (FAEHIGKEIT_TAGS[k] || []).includes(ex.faehigkeit)))) push(ex)
  })
  // Allgemeinübungen (Kraft/Balance/Mobilität) immer ergänzen:
  ;['ex11', 'ex12', 'ex05'].forEach((id) => {
    const ex = EXERCISES.find((e) => e.id === id)
    if (ex && kategorieDurchschnitt(screening, 'kraft') !== null) push(id)
  })

  const uebungen = gewaehlt.slice(0, 9)
  return {
    id: uid('p'),
    screeningId: screening.id,
    datum: todayISO(),
    version,
    status: 'aktiv',
    titel: `Trainingsplan v${version} (Basis: ${screening.typ})`,
    uebungen,
    manuellAusgeblendet: [],
    einheiten: [],
    begruendung: {
      schwaechen: schwach,
      bedarfe: screening.bedarfe || [],
    },
  }
}

// Anpassungsvorschlag nach Folge-Screening: erreichte Ziele -> Übung reduzieren,
// bestehende Defizite -> Schwierigkeit erhöhen / mehr Fokus.
export function passePlanAn(screeningAlt, screeningNeu, alterPlan) {
  const alt = {}, neu = {}
  SCREENING_KATEGORIEN.forEach((k) => {
    alt[k.id] = kategorieDurchschnitt(screeningAlt, k.id)
    neu[k.id] = kategorieDurchschnitt(screeningNeu, k.id)
  })
  const verbesserung = SCREENING_KATEGORIEN.filter((k) => alt[k.id] !== null && neu[k.id] !== null && neu[k.id] > alt[k.id] + 0.3).map((k) => k.id)
  const stagniert = SCREENING_KATEGORIEN.filter((k) => alt[k.id] !== null && neu[k.id] !== null && neu[k.id] <= alt[k.id] + 0.3).map((k) => k.id)

  const neueUebungen = new Set(alterPlan.uebungen)
  const begruendung = []

  // Fortschritt: leichtere Varianten der erreichten Übung -> härtere dazu
  verbesserung.forEach((k) => {
    const tags = FAEHIGKEIT_TAGS[k] || []
    const altern = EXERCISES.find((e) => tags.includes(e.faehigkeit) && e.schwierigkeit >= 3 && !neueUebungen.has(e.id))
    if (altern) {
      neueUebungen.add(altern.id)
      begruendung.push(`Fortschritt bei „${k}“: Übung „${altern.titel}“ (Schwierigkeit ${altern.schwierigkeit}) ergänzt.`)
    }
  })
  // Stagnation: zusätzliche Übung des Defizitbereichs
  stagniert.forEach((k) => {
    const tags = FAEHIGKEIT_TAGS[k] || []
    const zusaetzlich = EXERCISES.find((e) => tags.includes(e.faehigkeit) && !neueUebungen.has(e.id))
    if (zusaetzlich) {
      neueUebungen.add(zusaetzlich.id)
      begruendung.push(`Weiterhin Defizit bei „${k}“: Übung „${zusaetzlich.titel}“ verstärkt aufgenommen.`)
    }
  })

  return {
    ...generierePlan(screeningNeu, alterPlan.version + 1, alterPlan),
    uebungen: [...neueUebungen].slice(0, 10),
    begruendung: { ...(alterPlan.begruendung || {}), anpassungen: begruendung, verbesserung, stagniert },
  }
}

export function bedarfsLabel(id) {
  const b = BEDARFE.find((x) => x.id === id)
  return b ? b.label : id
}
