// Modul 2: Trainingsplan – Übungen ansehen/öffnen, abwählen, Einheiten protokollieren.
import React, { useState } from 'react'
import { EXERCISES, exerciseById, FAEHIGKEITEN } from '../data/exercises.js'
import ExerciseMedia from './Pictogram.jsx'
import { uid, todayISO } from '../store.js'

export function PlanView({ resident, plan, onBack, onToggleUebung, onAddManual, onLogSession }) {
  const [detail, setDetail] = useState(null) // exerciseId
  const [logOffen, setLogOffen] = useState(false)

  const aktive = plan.uebungen.filter((id) => !plan.manuellAusgeblendet.includes(id))
  const detailEx = detail ? exerciseById(detail) : null

  return (
    <div>
      <button className="zurueck-link" onClick={onBack}>‹ Zurück zum Bewohnerprofil</button>
      <div className="karte">
        <div className="kopf-zeile">
          <div>
            <span className="modul-badge">Modul 2 · Trainingsplan</span>
            <h2 style={{ marginBottom: 0 }}>{plan.titel}</h2>
            <span className="hilfetext">{resident.name} · erstellt am {plan.datum} · Status: {plan.status} · {aktive.length} aktive Übungen</span>
          </div>
          <button className="gruen" onClick={() => setLogOffen(true)}>+ Trainingseinheit protokollieren</button>
        </div>

        {plan.begruendung?.anpassungen?.length > 0 && (
          <div className="banner">
            <strong>Anpassungsvorschläge (automatisch):</strong>
            <ul style={{ margin: '0.4rem 0 0' }}>
              {plan.begruendung.anpassungen.map((a, i) => <li key={i}>{a}</li>)}
            </ul>
          </div>
        )}

        <h3>Wochenstruktur (Empfehlung: 2–3 Einheiten pro Woche)</h3>
        <p className="hilfetext">Jede Einheit dauert ca. 25–35 Minuten. Übungen können angehakt, geöffnet oder abgewählt werden.</p>

        <div className="raster raster-3">
          {plan.uebungen.map((id) => {
            const ex = exerciseById(id)
            if (!ex) return null
            const aus = plan.manuellAusgeblendet.includes(id)
            return (
              <div key={id} className={`uebung-karte ${aus ? 'ausgeblendet' : ''}`}>
                <div className="bild"><ExerciseMedia exercise={ex} /></div>
                <div className="koerper">
                  <h4>{ex.titel}</h4>
                  <div>
                    <span className="tag">{ex.faehigkeit}</span>
                    <span className="tag gruen">{ex.bedarf}</span>
                    <span className="tag grau">Schwierigkeit {ex.schwierigkeit}/3</span>
                  </div>
                  <div className="btn-zeile" style={{ marginTop: '0.6rem' }}>
                    <button className="klein prim" onClick={() => setDetail(id)}>Anleitung öffnen</button>
                    <button className="klein dezent" onClick={() => onToggleUebung(plan.id, id)}>
                      {aus ? 'Wieder einblenden' : 'Abwählen'}
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <h3>Übung manuell ergänzen</h3>
        <ManualAdd onAdd={(id) => onAddManual(plan.id, id)} ausblenden={plan.uebungen} />

        <h3>Protokollierte Einheiten ({plan.einheiten.length})</h3>
        {plan.einheiten.length === 0 && <p className="hilfetext">Noch keine Einheiten protokolliert.</p>}
        {[...plan.einheiten].reverse().map((e) => (
          <div key={e.id} className="einheit-row">
            <strong>{e.datum}</strong>
            <span>{e.dauerMin} Min.</span>
            <span>
              {e.absolviert.length} Übung(en) absolviert
              {e.anmerkung ? <><br /><em className="hilfetext">{e.anmerkung}</em></> : null}
            </span>
            <span className="tag gruen">erfasst</span>
          </div>
        ))}
      </div>

      {detailEx && (
        <div className="karte">
          <div className="kopf-zeile">
            <h2 style={{ margin: 0 }}>{detailEx.titel}</h2>
            <button className="dezent" onClick={() => setDetail(null)}>Schließen</button>
          </div>
          <div style={{ margin: '0.4rem 0' }}>
            <span className="tag">{detailEx.faehigkeit}</span>
            <span className="tag gruen">{detailEx.bedarf}</span>
            <span className="tag grau">Schwierigkeit {detailEx.schwierigkeit}/3</span>
          </div>
          <div className="detail-raster">
            <div className="bild" style={{ background: 'linear-gradient(135deg,#e8eefb,#dcebe4)', borderRadius: 12, padding: '1rem' }}>
              <ExerciseMedia exercise={detailEx} gross />
            </div>
            <div>
              <h3>Alltagssituation</h3>
              <p>{detailEx.alltag}</p>
              <h3>Beschreibung</h3>
              <p>{detailEx.beschreibung}</p>
              <div className="infozeile">
                <span><strong>Durchführung:</strong> {detailEx.durchfuehrung}</span>
                <span><strong>Hilfsmittel:</strong> {detailEx.hilfsmittel}</span>
              </div>
              <div className="sicherheitsbox">
                <strong>⚠ Sicherheitshinweise / Kontraindikationen:</strong>
                <p style={{ margin: '0.3rem 0 0' }}>{detailEx.sicherheit}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {logOffen && (
        <SessionLogModal
          plan={plan}
          onClose={() => setLogOffen(false)}
          onSave={(einheit) => { onLogSession(plan.id, einheit); setLogOffen(false) }}
        />
      )}
    </div>
  )
}

function ManualAdd({ onAdd, ausblenden }) {
  const [offen, setOffen] = useState(false)
  const verfuegbar = EXERCISES.filter((e) => !ausblenden.includes(e.id))
  if (!offen) return <button className="dezent" onClick={() => setOffen(true)}>Übung aus dem Katalog hinzufügen</button>
  return (
    <div>
      <div className="raster raster-3">
        {verfuegbar.map((e) => (
          <div key={e.id} className="uebung-karte">
            <div className="koerper">
              <h4>{e.titel}</h4>
              <span className="tag">{e.faehigkeit}</span> <span className="tag gruen">{e.bedarf}</span>
              <div className="btn-zeile"><button className="klein prim" onClick={() => { onAdd(e.id); setOffen(false) }}>Hinzufügen</button></div>
            </div>
          </div>
        ))}
      </div>
      <div className="btn-zeile"><button className="dezent" onClick={() => setOffen(false)}>Abbrechen</button></div>
    </div>
  )
}

function SessionLogModal({ plan, onClose, onSave }) {
  const aktive = plan.uebungen.filter((id) => !plan.manuellAusgeblendet.includes(id))
  const [datum, setDatum] = useState(todayISO())
  const [dauer, setDauer] = useState(30)
  const [anmerkung, setAnmerkung] = useState('')
  const [gemacht, setGemacht] = useState([])

  function toggle(id) {
    setGemacht((g) => (g.includes(id) ? g.filter((x) => x !== id) : [...g, id]))
  }

  return (
    <div className="karte" style={{ border: '2px solid var(--akzent)' }}>
      <div className="kopf-zeile">
        <h2 style={{ margin: 0 }}>Trainingseinheit protokollieren</h2>
        <button className="dezent" onClick={onClose}>Schließen</button>
      </div>
      <div className="raster raster-2">
        <label className="feld">Datum
          <input type="date" value={datum} onChange={(e) => setDatum(e.target.value)} />
        </label>
        <label className="feld">Dauer (Minuten)
          <input type="number" min="5" max="120" value={dauer} onChange={(e) => setDauer(e.target.value)} />
        </label>
      </div>
      <fieldset style={{ border: 'none', padding: 0 }}>
        <legend style={{ fontWeight: 700 }}>Welche Übungen wurden absolviert?</legend>
        {aktive.map((id) => {
          const ex = exerciseById(id)
          return (
            <label key={id} className={`check-option ${gemacht.includes(id) ? 'aktiv' : ''}`}>
              <input type="checkbox" checked={gemacht.includes(id)} onChange={() => toggle(id)} />
              <span>{ex?.titel}</span>
            </label>
          )
        })}
      </fieldset>
      <label className="feld">Anmerkungen des Personals
        <textarea value={anmerkung} onChange={(e) => setAnmerkung(e.target.value)} placeholder="z. B. Bewohner war heute sehr motiviert …" />
      </label>
      <div className="btn-zeile">
        <button className="gruen" onClick={() => onSave({ id: uid('e'), datum, dauerMin: Number(dauer), absolviert: gemacht, anmerkung })}>
          Einheit speichern
        </button>
        <button className="dezent" onClick={onClose}>Abbrechen</button>
      </div>
    </div>
  )
}

export function ExerciseCatalog({ onBack }) {
  const [kat, setKat] = useState('alle')
  const [detail, setDetail] = useState(null)
  const liste = kat === 'alle' ? EXERCISES : EXERCISES.filter((e) => e.faehigkeit === kat)
  const detailEx = detail ? exerciseById(detail) : null
  return (
    <div>
      {onBack && <button className="zurueck-link" onClick={onBack}>‹ Zurück</button>}
      <div className="karte">
        <h2>Übungskatalog ({EXERCISES.length} Übungen)</h2>
        <p className="hilfetext">Jede Übung ist einer Fähigkeit und einem Alltagsbedarf zugeordnet (Tagging). Videos werden später an den markierten Stellen eingefügt.</p>
        <label className="feld" style={{ maxWidth: 360 }}>
          Nach Fähigkeit filtern
          <select value={kat} onChange={(e) => setKat(e.target.value)}>
            <option value="alle">Alle Fähigkeiten</option>
            {FAEHIGKEITEN.map((f) => <option key={f}>{f}</option>)}
          </select>
        </label>
        <div className="raster raster-3">
          {liste.map((ex) => (
            <div key={ex.id} className="uebung-karte">
              <div className="bild"><ExerciseMedia exercise={ex} /></div>
              <div className="koerper">
                <h4>{ex.titel}</h4>
                <span className="tag">{ex.faehigkeit}</span> <span className="tag gruen">{ex.bedarf}</span>
                <div className="btn-zeile"><button className="klein prim" onClick={() => setDetail(ex.id)}>Anleitung öffnen</button></div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {detailEx && (
        <div className="karte">
          <div className="kopf-zeile">
            <h2 style={{ margin: 0 }}>{detailEx.titel}</h2>
            <button className="dezent" onClick={() => setDetail(null)}>Schließen</button>
          </div>
          <div className="detail-raster" style={{ marginTop: '0.8rem' }}>
            <div className="bild" style={{ background: 'linear-gradient(135deg,#e8eefb,#dcebe4)', borderRadius: 12, padding: '1rem' }}>
              <ExerciseMedia exercise={detailEx} gross />
            </div>
            <div>
              <p><span className="tag">{detailEx.faehigkeit}</span> <span className="tag gruen">{detailEx.bedarf}</span> <span className="tag grau">Schwierigkeit {detailEx.schwierigkeit}/3</span></p>
              <h3>Alltagssituation</h3><p>{detailEx.alltag}</p>
              <h3>Beschreibung</h3><p>{detailEx.beschreibung}</p>
              <div className="infozeile"><span><strong>Durchführung:</strong> {detailEx.durchfuehrung}</span><span><strong>Hilfsmittel:</strong> {detailEx.hilfsmittel}</span></div>
              <div className="sicherheitsbox"><strong>⚠ Sicherheitshinweise:</strong><p style={{ margin: '0.3rem 0 0' }}>{detailEx.sicherheit}</p></div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
