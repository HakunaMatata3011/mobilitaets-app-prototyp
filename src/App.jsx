// Haupt-App: Navigation zwischen Startseite (Bewohnerübersicht) und den
// drei Modulen + Übungskatalog. Gesamter Zustand liegt im localStorage.
import React, { useEffect, useState } from 'react'
import { loadState, saveState, resetState, generierePlan } from './store.js'
import { ResidentList, ResidentForm, ResidentDetail } from './components/Residents.jsx'
import ScreeningWizard from './components/Screening.jsx'
import { PlanView, ExerciseCatalog } from './components/Plan.jsx'
import Evaluation from './components/Evaluation.jsx'

export default function App() {
  const [state, setState] = useState(loadState)
  // ansicht: { name: 'liste' | 'neu' | 'profil' | 'screening' | 'plan' | 'auswertung' | 'katalog', residentId?, planId? }
  const [ansicht, setAnsicht] = useState({ name: 'liste' })

  useEffect(() => {
    saveState(state)
  }, [state])

  const resident = state.residents.find((b) => b.id === ansicht.residentId)
  const plan = resident?.plans.find((p) => p.id === ansicht.planId)

  function updateResident(id, fn) {
    setState((s) => ({
      ...s,
      residents: s.residents.map((b) => (b.id === id ? fn(b) : b)),
    }))
  }

  function neuerBewohner(b) {
    setState((s) => ({ ...s, residents: [...s.residents, b] }))
    setAnsicht({ name: 'profil', residentId: b.id })
  }

  function screeningAbschliessen(screening) {
    const rid = ansicht.residentId
    updateResident(rid, (b) => {
      const screenings = [...b.screenings, screening]
      // Alten aktiven Plan abschließen, neuen Plan generieren
      const plans = b.plans.map((p) => ({ ...p, status: 'abgeschlossen' }))
      const planNeu = generierePlan(screening, plans.length + 1)
      return { ...b, screenings, plans: [...plans, planNeu] }
    })
    setAnsicht({ name: 'plan', residentId: rid, planId: 'latest' })
  }

  function planAnpassen(neuerPlan) {
    const rid = ansicht.residentId
    updateResident(rid, (b) => ({
      ...b,
      plans: [...b.plans.map((p) => ({ ...p, status: 'abgeschlossen' })), neuerPlan],
    }))
    setAnsicht({ name: 'plan', residentId: rid, planId: neuerPlan.id })
  }

  const aktiverPlanId = ansicht.planId === 'latest' && resident ? resident.plans[resident.plans.length - 1]?.id : ansicht.planId
  const aktiverPlan = resident?.plans.find((p) => p.id === aktiverPlanId)

  function demoNav() {
    const r = resident
    const items = [
      { label: '🏠 Bewohnerübersicht', ansicht: { name: 'liste' } },
      { label: '📚 Übungskatalog', ansicht: { name: 'katalog' } },
    ]
    if (r) {
      items.push({ label: '👤 Profil', ansicht: { name: 'profil', residentId: r.id } })
      items.push({ label: '1️⃣ Screening', ansicht: { name: 'screening', residentId: r.id } })
      const p = aktiverPlan
      if (p) items.push({ label: '2️⃣ Trainingsplan', ansicht: { name: 'plan', residentId: r.id, planId: p.id } })
      if (r.screenings.length >= 1) items.push({ label: '3️⃣ Auswertung', ansicht: { name: 'auswertung', residentId: r.id } })
    }
    return (
      <nav className="demo-nav" aria-label="Demo-Navigation">
        {items.map((it) => (
          <button
            key={it.label}
            className={ansicht.name === it.ansicht.name && ansicht.residentId === it.ansicht.residentId ? 'aktiv' : ''}
            onClick={() => setAnsicht(it.ansicht)}
          >
            {it.label}
          </button>
        ))}
      </nav>
    )
  }

  return (
    <div>
      <header className="app-kopf">
        <div className="titel-zeile">
          <h1><span className="logo">Mobil &amp; Selbstständig</span> – Prototyp für Pflegeeinrichtungen</h1>
          <button className="klein" style={{ background: 'rgba(255,255,255,.16)', color: '#fff', borderColor: 'rgba(255,255,255,.45)' }}
            onClick={() => { if (window.confirm('Alle Demo-Daten zurücksetzen?')) { const s = resetState(); setState(s); setAnsicht({ name: 'liste' }) } }}>
            Demo-Daten zurücksetzen
          </button>
        </div>
        {demoNav()}
      </header>

      <main className="inhalt">
        {ansicht.name === 'liste' && (
          <ResidentList
            residents={state.residents}
            onOpen={(id) => setAnsicht({ name: 'profil', residentId: id })}
            onNew={() => setAnsicht({ name: 'neu' })}
          />
        )}

        {ansicht.name === 'neu' && (
          <ResidentForm onSave={neuerBewohner} onCancel={() => setAnsicht({ name: 'liste' })} />
        )}

        {ansicht.name === 'profil' && resident && (
          <ResidentDetail
            resident={resident}
            onBack={() => setAnsicht({ name: 'liste' })}
            onStartScreening={() => setAnsicht({ name: 'screening', residentId: resident.id })}
            onOpenPlan={(pid) => setAnsicht({ name: 'plan', residentId: resident.id, planId: pid })}
            onEvaluation={() => setAnsicht({ name: 'auswertung', residentId: resident.id })}
            onDelete={() => {
              if (window.confirm(`${resident.name} wirklich löschen (inkl. aller Screenings und Pläne)?`)) {
                setState((s) => ({ ...s, residents: s.residents.filter((b) => b.id !== resident.id) }))
                setAnsicht({ name: 'liste' })
              }
            }}
          />
        )}

        {ansicht.name === 'screening' && resident && (
          <ScreeningWizard
            resident={resident}
            onFinish={screeningAbschliessen}
            onCancel={() => setAnsicht({ name: 'profil', residentId: resident.id })}
          />
        )}

        {ansicht.name === 'plan' && resident && aktiverPlan && (
          <PlanView
            resident={resident}
            plan={aktiverPlan}
            onBack={() => setAnsicht({ name: 'profil', residentId: resident.id })}
            onToggleUebung={(pid, exId) => updateResident(resident.id, (b) => ({
              ...b, plans: b.plans.map((p) => p.id === pid
                ? { ...p, manuellAusgeblendet: p.manuellAusgeblendet.includes(exId) ? p.manuellAusgeblendet.filter((x) => x !== exId) : [...p.manuellAusgeblendet, exId] }
                : p) }))}
            onAddManual={(pid, exId) => updateResident(resident.id, (b) => ({
              ...b, plans: b.plans.map((p) => p.id === pid && !p.uebungen.includes(exId) ? { ...p, uebungen: [...p.uebungen, exId] } : p) }))}
            onLogSession={(pid, einheit) => updateResident(resident.id, (b) => ({
              ...b, plans: b.plans.map((p) => p.id === pid ? { ...p, einheiten: [...p.einheiten, einheit] } : p) }))}
          />
        )}

        {ansicht.name === 'auswertung' && resident && (
          <Evaluation
            resident={resident}
            onBack={() => setAnsicht({ name: 'profil', residentId: resident.id })}
            onStartScreening={() => setAnsicht({ name: 'screening', residentId: resident.id })}
            onOpenPlan={(pid) => setAnsicht({ name: 'plan', residentId: resident.id, planId: pid })}
            onConfirmAdaptation={planAnpassen}
          />
        )}

        {ansicht.name === 'katalog' && <ExerciseCatalog onBack={() => setAnsicht({ name: 'liste' })} />}
      </main>

      <footer className="hinweis">
        Prototyp zur Demonstration · Daten werden nur lokal im Browser gespeichert (localStorage) · DSGVO-Hinweis: produktiv nur mit Verschlüsselung, Zugriffskontrolle und Löschkonzept.
      </footer>
    </div>
  )
}
