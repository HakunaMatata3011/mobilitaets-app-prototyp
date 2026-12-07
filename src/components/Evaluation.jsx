// Modul 3: Auswertung & Anpassung – Verlaufsdiagramme je Fähigkeit und Ziel,
// 4-Wochen-Rhythmus, automatischer Anpassungsvorschlag für den Trainingsplan.
import React, { useMemo, useState } from 'react'
import { SCREENING_KATEGORIEN } from '../data/screening.js'
import { exerciseById } from '../data/exercises.js'
import { kategorieDurchschnitt, passePlanAn } from '../store.js'

function Liniendiagramm({ daten, titel }) {
  // daten: [{ label, werte: [v1, v2, ...] }] – einfache SVG-Liniengrafik (0-4 Skala)
  const breite = 560, hoehe = 240, pad = 36
  const alleWerte = daten.flatMap((d) => d.werte)
  const min = 0, max = 4
  const n = Math.max(...daten.map((d) => d.werte.length), 1)
  const x = (i) => pad + (n === 1 ? (breite - 2 * pad) / 2 : (i / (n - 1)) * (breite - 2 * pad))
  const y = (v) => hoehe - pad - ((v - min) / (max - min)) * (hoehe - 2 * pad)
  const farben = ['#2f5fb3', '#1d9e74', '#c2410c', '#7c5cbf']
  return (
    <div className="diagramm">
      <svg viewBox={`0 0 ${breite} ${hoehe}`} role="img" aria-label={titel}>
        {[0, 1, 2, 3, 4].map((g) => (
          <g key={g}>
            <line x1={pad} x2={breite - pad} y1={y(g)} y2={y(g)} stroke="#d8dee8" strokeWidth="1" />
            <text x={pad - 8} y={y(g) + 4} fontSize="11" fill="#5b6472" textAnchor="end">{g}</text>
          </g>
        ))}
        {daten.map((d, di) => (
          <g key={d.label}>
            <polyline
              points={d.werte.map((v, i) => `${x(i)},${y(v)}`).join(' ')}
              fill="none" stroke={farben[di % farben.length]} strokeWidth="3" strokeLinejoin="round"
            />
            {d.werte.map((v, i) => (
              <circle key={i} cx={x(i)} cy={y(v)} r="5" fill={farben[di % farben.length]} />
            ))}
          </g>
        ))}
        {daten[0]?.labels?.map((l, i) => (
          <text key={i} x={x(i)} y={hoehe - 10} fontSize="11" fill="#5b6472" textAnchor="middle">{l}</text>
        ))}
      </svg>
      <div>
        {daten.map((d, i) => (
          <span key={d.label} className="tag" style={{ background: farben[i % farben.length] + '22', color: farben[i % farben.length] }}>{d.label}</span>
        ))}
      </div>
    </div>
  )
}

export default function Evaluation({ resident, onConfirmAdaptation, onStartScreening, onBack, onOpenPlan }) {
  const screenings = resident.screenings
  const [angezeigt, setAngezeigt] = useState(false)
  const [neuerPlan, setNeuerPlan] = useState(null)

  const vergleich = useMemo(() => {
    if (screenings.length < 2) return null
    const alt = screenings[0]
    const neu = screenings[screenings.length - 1]
    return SCREENING_KATEGORIEN.map((k) => {
      const a = kategorieDurchschnitt(alt, k.id)
      const n = kategorieDurchschnitt(neu, k.id)
      return { id: k.id, titel: k.titel, alt: a, neu: n, delta: n !== null && a !== null ? n - a : null }
    })
  }, [screenings])

  const linienDaten = useMemo(() => {
    if (!screenings.length) return []
    return SCREENING_KATEGORIEN.slice(0, 4).map((k) => ({
      label: k.titel,
      werte: screenings.map((s) => kategorieDurchschnitt(s, k.id) ?? 0),
      labels: screenings.map((s) => s.datum.slice(5)),
    }))
  }, [screenings])

  if (screenings.length < 2) {
    return (
      <div>
        {onBack && <button className="zurueck-link" onClick={onBack}>‹ Zurück</button>}
        <div className="karte">
          <span className="modul-badge orange">Modul 3 · Auswertung</span>
          <h2>Auswertung: {resident.name}</h2>
          <p>Für eine Auswertung werden mindestens zwei Screenings benötigt (Erstscreening + Folge-Screening nach ca. 4 Wochen).</p>
          <div className="btn-zeile">
            <button className="prim" onClick={onStartScreening}>Jetzt Folge-Screening durchführen</button>
          </div>
        </div>
      </div>
    )
  }

  const aktiverPlan = resident.plans.find((p) => p.status === 'aktiv') || resident.plans[resident.plans.length - 1]

  function vorschlagErzeugen() {
    const p = passePlanAn(screenings[0], screenings[screenings.length - 1], aktiverPlan)
    setNeuerPlan(p)
    setAngezeigt(true)
  }

  return (
    <div>
      {onBack && <button className="zurueck-link" onClick={onBack}>‹ Zurück zum Bewohnerprofil</button>}
      <div className="karte">
        <span className="modul-badge orange">Modul 3 · Auswertung & Anpassung</span>
        <h2>Auswertung: {resident.name}</h2>
        <p className="hilfetext">
          Vergleich: {screenings[0].datum} (Erstscreening) vs. {screenings[screenings.length - 1].datum} (letztes Screening) ·
          insgesamt {screenings.length} Screenings · Rhythmus: alle 4 Wochen Verlaufskontrolle
        </p>

        <h3>Fortschritt je Fähigkeit (Skala 0–4)</h3>
        {vergleich.map((v) => (
          <div key={v.id} className="vergleich-zeile">
            <strong>{v.titel}</strong>
            <div className="balken-tabelle" title={`alt ${v.alt?.toFixed(1)}, neu ${v.neu?.toFixed(1)}`}>
              <div className={`fuellung ${v.delta > 0.3 ? 'gruen' : ''}`} style={{ width: `${((v.neu ?? 0) / 4) * 100}%` }} />
            </div>
            <span className={`delta ${v.delta > 0.3 ? 'plus' : v.delta < -0.3 ? 'minus' : 'neutral'}`}>
              {v.alt?.toFixed(1)} → {v.neu?.toFixed(1)} {v.delta !== null ? `(${v.delta > 0 ? '+' : ''}${v.delta.toFixed(1)})` : ''}
            </span>
          </div>
        ))}

        <h3>Verlaufsdiagramm (erste 4 Fähigkeiten)</h3>
        <Liniendiagramm daten={linienDaten} titel="Verlauf der Fähigkeiten" />

        <h3>Ziele</h3>
        {screenings[screenings.length - 1].ziele.map((z) => (
          <div key={z.id} style={{ marginBottom: '0.4rem' }}>
            <span className={`tag ${z.status === 'erreicht' ? 'gruen' : z.status === 'in Arbeit' ? 'orange' : 'grau'}`}>
              {z.typ === 'short' ? 'Kurzfristig' : 'Langfristig'}: {z.text} – {z.status}
            </span>
          </div>
        ))}

        <h3>Trainingsplan-Anpassung</h3>
        <p className="hilfetext">Auf Basis des Vergleichs wird ein angepasster Plan vorgeschlagen: erreichte Ziele werden reduziert, bestehende Defizite verstärkt.</p>
        <div className="btn-zeile">
          <button className="prim" onClick={vorschlagErzeugen}>Anpassungsvorschlag erstellen</button>
          <button className="dezent" onClick={onStartScreening}>Weiteres Folge-Screening durchführen</button>
        </div>
      </div>

      {angezeigt && neuerPlan && (
        <div className="karte" style={{ border: '2px solid var(--akzent)' }}>
          <h2>Vorgeschlagener Plan v{neuerPlan.version}</h2>
          {neuerPlan.begruendung?.anpassungen?.length > 0 && (
            <div className="banner erfolg">
              <strong>So wurde angepasst:</strong>
              <ul style={{ margin: '0.4rem 0 0' }}>
                {neuerPlan.begruendung.anpassungen.map((a, i) => <li key={i}>{a}</li>)}
              </ul>
            </div>
          )}
          <p><strong>Enthaltene Übungen ({neuerPlan.uebungen.length}):</strong></p>
          <ul>
            {neuerPlan.uebungen.map((id) => {
              const ex = exerciseById(id)
              return <li key={id}>{ex ? ex.titel : id}</li>
            })}
          </ul>
          <div className="btn-zeile">
            <button className="gruen" onClick={() => { onConfirmAdaptation(neuerPlan); setAngezeigt(false); setNeuerPlan(null) }}>
              Angepassten Plan bestätigen & aktivieren
            </button>
            <button className="dezent" onClick={() => { setAngezeigt(false); setNeuerPlan(null) }}>Verwerfen</button>
          </div>
        </div>
      )}
    </div>
  )
}
