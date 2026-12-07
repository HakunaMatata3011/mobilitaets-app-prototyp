// Modul 1: Strukturiertes Screening als Wizard (Fähigkeiten -> Bedarfe -> Ziele).
// Ohne therapeutisches Fachwissen durchführbar: Skala 0-4, Hilfetexte, Dropdowns.
import React, { useMemo, useState } from 'react'
import { SCREENING_KATEGORIEN, SKALA, ZIEL_TYPEN } from '../data/screening.js'
import { BEDARFE } from '../data/exercises.js'
import { uid, todayISO } from '../store.js'

export default function ScreeningWizard({ resident, onFinish, onCancel }) {
  // Schritt 0..N-1: Kategorien, dann Bedarfe, dann Ziele, dann Zusammenfassung
  const schritte = [...SCREENING_KATEGORIEN.map((k) => ({ typ: 'kat', kat: k })), { typ: 'bedarfe' }, { typ: 'ziele' }, { typ: 'fertig' }]
  const [schritt, setSchritt] = useState(0)
  const [werte, setWerte] = useState({})
  const [gehhilfe, setGehhilfe] = useState('Keine')
  const [sturzrisiko, setSturzrisiko] = useState('niedrig')
  const [bedarfe, setBedarfe] = useState([])
  const [ziele, setZiele] = useState([])
  const [neuesZiel, setNeuesZiel] = useState('')
  const [neuesZielTyp, setNeuesZielTyp] = useState('short')

  const akt = schritte[schritt]
  const fortschritt = Math.round(((schritt + 1) / schritte.length) * 100)

  function setWert(frageId, wert) {
    setWerte((w) => ({ ...w, [frageId]: wert }))
  }

  function toggleBedarf(id) {
    setBedarfe((b) => (b.includes(id) ? b.filter((x) => x !== id) : [...b, id]))
  }

  function zielHinzufuegen() {
    if (!neuesZiel.trim()) return
    setZiele((z) => [...z, { id: uid('z'), text: neuesZiel.trim(), typ: neuesZielTyp, status: 'offen' }])
    setNeuesZiel('')
  }

  const alleBeantwortet = useMemo(() => {
    if (akt.typ !== 'kat') return true
    return akt.kat.fragen.every((f) => typeof werte[f.id] === 'number')
  }, [akt, werte])

  function weiter() {
    if (schritt < schritte.length - 1) setSchritt(schritt + 1)
  }
  function zurueck() {
    if (schritt > 0) setSchritt(schritt - 1)
  }

  function abschliessen() {
    const screening = {
      id: uid('s'),
      datum: todayISO(),
      typ: resident.screenings.length === 0 ? 'Erstscreening' : `Verlaufskontrolle (${resident.screenings.length + 1}. Screening)`,
      gehhilfe,
      sturzrisiko,
      werte,
      bedarfe,
      ziele,
    }
    onFinish(screening)
  }

  return (
    <div className="karte">
      <div className="kopf-zeile">
        <div>
          <span className="modul-badge blau">Modul 1 · Screening</span>
          <h2 style={{ marginBottom: 0 }}>Screening: {resident.name}</h2>
          <span className="hilfetext">Dauer ca. 10–15 Minuten. Alle Fragen mit der Skala 0–4 bewerten.</span>
        </div>
        <button className="dezent" onClick={onCancel}>Abbrechen</button>
      </div>
      <div className="fortschritt"><div style={{ width: `${fortschritt}%` }} /></div>

      {akt.typ === 'kat' && (
        <div>
          <h3>Schritt {schritt + 1} von {schritte.length}: {akt.kat.titel}</h3>
          {akt.kat.id === 'mobilitaet' && schritt === 0 && (
            <div className="raster raster-2">
              <label className="feld">Genutzte Gehhilfe
                <select value={gehhilfe} onChange={(e) => setGehhilfe(e.target.value)}>
                  <option>Keine</option><option>Gehstock</option><option>Rollator</option><option>Gehgestell</option><option>Rollstuhl</option><option>Sonstige</option>
                </select>
              </label>
              <label className="feld">Sturzrisiko (Einschätzung)
                <select value={sturzrisiko} onChange={(e) => setSturzrisiko(e.target.value)}>
                  <option value="niedrig">niedrig</option><option value="mittel">mittel</option><option value="hoch">hoch</option>
                </select>
              </label>
            </div>
          )}
          {akt.kat.fragen.map((frage) => (
            <fieldset key={frage.id} style={{ border: 'none', padding: 0, marginBottom: '1rem' }}>
              <legend style={{ fontWeight: 700, padding: 0, marginBottom: '0.3rem' }}>{frage.label}</legend>
              <div className="hilfetext" style={{ marginBottom: '0.5rem' }}>{frage.hilfe}</div>
              {SKALA.map((s) => (
                <label key={s.wert} className={`skala-option ${werte[frage.id] === s.wert ? 'aktiv' : ''}`}>
                  <input type="radio" name={frage.id} checked={werte[frage.id] === s.wert} onChange={() => setWert(frage.id, s.wert)} />
                  <span className="skala-nummer">{s.wert}</span>
                  <span>{s.label}</span>
                </label>
              ))}
            </fieldset>
          ))}
        </div>
      )}

      {akt.typ === 'bedarfe' && (
        <div>
          <h3>Bedarfe: Welche Tätigkeiten soll {resident.name.split(' ')[0]} im Alltag (wieder) selbst bewältigen?</h3>
          <p className="hilfetext">Mehrfachauswahl möglich. Daraus werden später passende Übungen ausgewählt.</p>
          {BEDARFE.map((b) => (
            <label key={b.id} className={`check-option ${bedarfe.includes(b.id) ? 'aktiv' : ''}`}>
              <input type="checkbox" checked={bedarfe.includes(b.id)} onChange={() => toggleBedarf(b.id)} />
              <span><strong>{b.label}</strong></span>
            </label>
          ))}
        </div>
      )}

      {akt.typ === 'ziele' && (
        <div>
          <h3>Ziele erfassen</h3>
          <p className="hilfetext">Konkrete, messbare Ziele – z. B. „wieder allein zur Toilette gehen können“. Wünsche der Person ausdrücklich erfassen.</p>
          <div className="raster raster-2">
            <label className="feld">Neues Ziel
              <input type="text" value={neuesZiel} onChange={(e) => setNeuesZiel(e.target.value)} placeholder="z. B. Treppen allein steigen" />
            </label>
            <label className="feld">Typ
              <select value={neuesZielTyp} onChange={(e) => setNeuesZielTyp(e.target.value)}>
                {ZIEL_TYPEN.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
              </select>
            </label>
          </div>
          <button className="dezent" onClick={zielHinzufuegen}>+ Ziel hinzufügen</button>
          <div style={{ marginTop: '0.8rem' }}>
            {ziele.length === 0 && <p className="hilfetext">Noch keine Ziele erfasst.</p>}
            {ziele.map((z, i) => (
              <div key={z.id} className="check-option aktiv" style={{ justifyContent: 'space-between' }}>
                <span><strong>{z.typ === 'short' ? 'Kurzfristig' : 'Langfristig'}:</strong> {z.text}</span>
                <button className="klein dezent" onClick={() => setZiele(ziele.filter((_, j) => j !== i))}>Entfernen</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {akt.typ === 'fertig' && (
        <div>
          <h3>Zusammenfassung</h3>
          <p className="hilfetext">Kurze Kontrolle vor dem Speichern. Danach wird automatisch ein Trainingsplan erstellt.</p>
          {SCREENING_KATEGORIEN.map((k) => {
            const vals = k.fragen.map((f) => werte[f.id])
            const schnitt = vals.filter((v) => typeof v === 'number')
            const ds = schnitt.length ? (schnitt.reduce((a, b) => a + b, 0) / schnitt.length) : null
            return (
              <div key={k.id} className="vergleich-zeile">
                <strong>{k.titel}</strong>
                <div className="balken-tabelle"><div className="fuellung" style={{ width: `${ds !== null ? (ds / 4) * 100 : 0}%` }} /></div>
                <span>{ds !== null ? ds.toFixed(1) : '–'} / 4</span>
              </div>
            )
          })}
          <p><strong>Gehhilfe:</strong> {gehhilfe} · <strong>Sturzrisiko:</strong> {sturzrisiko}</p>
          <p><strong>Bedarfe:</strong> {bedarfe.length ? bedarfe.map((b) => BEDARFE.find((x) => x.id === b)?.label).join(', ') : '–'}</p>
          <p><strong>Ziele:</strong> {ziele.length ? ziele.map((z) => z.text).join('; ') : '–'}</p>
        </div>
      )}

      <div className="btn-zeile">
        {schritt > 0 && <button className="dezent" onClick={zurueck}>Zurück</button>}
        {akt.typ !== 'fertig' && (
          <button className="prim" onClick={weiter} disabled={!alleBeantwortet || (akt.typ === 'bedarfe' && bedarfe.length === 0)}>
            Weiter
          </button>
        )}
        {akt.typ === 'fertig' && <button className="gruen" onClick={abschliessen}>Screening speichern & Trainingsplan erstellen</button>}
      </div>
      {!alleBeantwortet && akt.typ === 'kat' && <p className="hilfetext">Bitte alle Fragen dieses Abschnitts beantworten, um weiterzukommen.</p>}
      {akt.typ === 'bedarfe' && bedarfe.length === 0 && <p className="hilfetext">Bitte mindestens einen Alltagsbedarf auswählen.</p>}
    </div>
  )
}
