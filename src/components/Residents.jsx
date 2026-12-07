// Modul: Bewohnerübersicht, Bewohner anlegen, Bewohnerprofil mit Historie.
import React, { useState } from 'react'
import { uid, todayISO } from '../store.js'
import { bedarfsLabel } from '../store.js'

export function initialen(name) {
  return name.split(' ').map((p) => p[0]).join('').slice(0, 2).toUpperCase()
}

const FARBEN = ['#7c5cbf', '#2e7d6b', '#b5543f', '#2f5fb3', '#a05a2c', '#4a7a3a']

export function ResidentList({ residents, onOpen, onNew }) {
  const [suche, setSuche] = useState('')
  const gefiltert = residents.filter((b) =>
    b.name.toLowerCase().includes(suche.toLowerCase()) || b.zimmer.toLowerCase().includes(suche.toLowerCase())
  )
  return (
    <div>
      <div className="kopf-zeile">
        <h2 style={{ margin: 0 }}>Bewohnerinnen und Bewohner</h2>
        <button className="prim" onClick={onNew}>+ Neuer Bewohner anlegen</button>
      </div>
      <p className="hilfetext">Startseite: Übersicht aller Bewohner der Einrichtung. Tippen Sie auf eine Karte, um das Profil zu öffnen.</p>
      <label className="feld" style={{ maxWidth: 420 }}>
        Suche (Name oder Zimmer)
        <input type="text" value={suche} onChange={(e) => setSuche(e.target.value)} placeholder="z. B. Bauer oder 12a" />
      </label>
      {gefiltert.length === 0 && <div className="leer-hinweis">Keine Bewohner gefunden.</div>}
      <div className="raster raster-2">
        {gefiltert.map((b) => {
          const letzter = b.screenings[b.screenings.length - 1]
          const aktiverPlan = b.plans.find((p) => p.status === 'aktiv')
          return (
            <button key={b.id} className="bewohner-karte" onClick={() => onOpen(b.id)}>
              <div className="avatar" style={{ background: b.fotoFarbe }}>{initialen(b.name)}</div>
              <div style={{ flex: 1 }}>
                <div className="name">{b.name}</div>
                <div className="meta">Zimmer {b.zimmer} · {b.alter} Jahre</div>
                <div className="meta">
                  {letzter ? `Letztes Screening: ${letzter.datum}` : 'Noch kein Screening'}
                  {aktiverPlan ? ` · Plan v${aktiverPlan.version} aktiv` : ''}
                </div>
              </div>
              <span aria-hidden>›</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export function ResidentForm({ onSave, onCancel }) {
  const [name, setName] = useState('')
  const [zimmer, setZimmer] = useState('')
  const [alter, setAlter] = useState('')
  const [hinweise, setHinweise] = useState('')
  const [fehler, setFehler] = useState('')

  function submit(e) {
    e.preventDefault()
    if (!name.trim() || !zimmer.trim()) {
      setFehler('Bitte Name und Zimmer angeben.')
      return
    }
    onSave({
      id: uid('b'),
      name: name.trim(),
      zimmer: zimmer.trim(),
      alter: alter ? Number(alter) : null,
      fotoFarbe: FARBEN[Math.floor(Math.random() * FARBEN.length)],
      hinweise: hinweise.trim(),
      erstelltAm: todayISO(),
      screenings: [],
      plans: [],
    })
  }

  return (
    <div className="karte" style={{ maxWidth: 640 }}>
      <h2>Neuen Bewohner anlegen</h2>
      {fehler && <div className="banner warnung">{fehler}</div>}
      <form onSubmit={submit}>
        <label className="feld">Name <span className="pflicht">*</span>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Vor- und Nachname" autoFocus />
        </label>
        <label className="feld">Zimmer <span className="pflicht">*</span>
          <input type="text" value={zimmer} onChange={(e) => setZimmer(e.target.value)} placeholder="z. B. 12a" />
        </label>
        <label className="feld">Alter (Jahre)
          <input type="number" min="0" max="120" value={alter} onChange={(e) => setAlter(e.target.value)} />
        </label>
        <label className="feld">Wichtige Hinweise
          <textarea value={hinweise} onChange={(e) => setHinweise(e.target.value)} placeholder="z. B. Sturzrisiko, Demenz, Rollstuhl, Allergien …" />
          <span className="hilfetext">Diese Hinweise werden im Bewohnerprofil prominent angezeigt.</span>
        </label>
        <div className="btn-zeile">
          <button type="submit" className="prim">Bewohner speichern</button>
          <button type="button" className="dezent" onClick={onCancel}>Abbrechen</button>
        </div>
      </form>
    </div>
  )
}

export function ResidentDetail({ resident, onBack, onStartScreening, onOpenPlan, onEvaluation, onDelete }) {
  const letzter = resident.screenings[resident.screenings.length - 1]
  const aktiverPlan = resident.plans.find((p) => p.status === 'aktiv') || resident.plans[resident.plans.length - 1]
  const gesamtEinheiten = resident.plans.reduce((n, p) => n + p.einheiten.length, 0)

  return (
    <div>
      <button className="zurueck-link" onClick={onBack}>‹ Zurück zur Übersicht</button>
      <div className="karte">
        <div className="kopf-zeile">
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <div className="avatar" style={{ background: resident.fotoFarbe, width: 80, height: 80, fontSize: '1.9rem' }}>{initialen(resident.name)}</div>
            <div>
              <h2 style={{ margin: 0 }}>{resident.name}</h2>
              <div className="meta">Zimmer {resident.zimmer}{resident.alter ? ` · ${resident.alter} Jahre` : ''}</div>
            </div>
          </div>
          <button className="klein warnung" onClick={onDelete}>Bewohner löschen</button>
        </div>
        {resident.hinweise && (
          <div className="banner warnung" style={{ marginTop: '0.8rem' }}><strong>Wichtige Hinweise:</strong> {resident.hinweise}</div>
        )}

        <h3>Aktionen</h3>
        <div className="btn-zeile">
          <button className="prim" onClick={onStartScreening}>
            {letzter ? 'Folge-Screening durchführen' : 'Screening durchführen (Modul 1)'}
          </button>
          {aktiverPlan && <button className="gruen" onClick={() => onOpenPlan(aktiverPlan.id)}>Trainingsplan öffnen (Modul 2)</button>}
          {resident.screenings.length >= 2 && <button onClick={onEvaluation}>Auswertung ansehen (Modul 3)</button>}
        </div>

        {letzter && (
          <>
            <h3>Zielliste</h3>
            <div>
              {letzter.ziele.map((z) => (
                <span key={z.id} className={`tag ${z.status === 'erreicht' ? 'gruen' : z.status === 'in Arbeit' ? 'orange' : 'grau'}`}>
                  {z.typ === 'short' ? 'Kurzfristig' : 'Langfristig'}: {z.text} – {z.status}
                </span>
              ))}
            </div>
            <h3>Bedarfe (Alltagsanforderungen)</h3>
            <div>{letzter.bedarfe.map((b) => <span key={b} className="tag">{bedarfsLabel(b)}</span>)}</div>
          </>
        )}

        <h3>Historie</h3>
        <p className="hilfetext">{resident.screenings.length} Screening(s) · {resident.plans.length} Trainingsplan/Pläne · {gesamtEinheiten} protokollierte Einheit(en)</p>
        <div>
          {[...resident.screenings].reverse().map((s) => (
            <div key={s.id} style={{ padding: '0.4rem 0', borderBottom: '1px solid var(--linie)' }}>
              📋 Screening „{s.typ}“ vom {s.datum} · Gehhilfe: {s.gehhilfe} · Sturzrisiko: {s.sturzrisiko}
            </div>
          ))}
          {[...resident.plans].reverse().map((p) => (
            <div key={p.id} style={{ padding: '0.4rem 0', borderBottom: '1px solid var(--linie)' }}>
              📘 {p.titel} vom {p.datum} · {p.status} · {p.einheiten.length} Einheiten
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
