// Illustrierte Platzhalter (Piktogramme) anstelle echter Übungsvideos.
// Produktiv wird hier stattdessen das Video (exercise.videoUrl) eingebettet.
import React from 'react'

const FARBEN = {
  figur: '#2f5fb3',
  akzent: '#1d9e74',
  objekt: '#e8a13c',
  hintergrund: '#ffffff',
}

function Pictogram({ icon }) {
  const f = FARBEN
  const common = { stroke: f.figur, strokeWidth: 5, strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' }
  switch (icon) {
    case 'flasche':
      return (
        <svg viewBox="0 0 120 120" className="piktogramm" aria-label="Flasche aufdrehen">
          <rect x="45" y="40" width="30" height="60" rx="8" fill="#dbe7f8" stroke={f.objekt} strokeWidth="4" />
          <rect x="50" y="28" width="20" height="14" rx="3" fill={f.objekt} />
          <path d="M50 35 h20 M50 42 h20" stroke="#fff" strokeWidth="3" />
          <path d="M30 60 q-12 8 0 16 q12 8 0 16" {...common} stroke={f.akzent} />
          <path d="M90 60 q12 8 0 16 q-12 8 0 16" {...common} stroke={f.akzent} />
        </svg>
      )
    case 'stuhl':
      return (
        <svg viewBox="0 0 120 120" className="piktogramm" aria-label="Vom Stuhl aufstehen">
          <circle cx="60" cy="26" r="10" fill={f.figur} />
          <path d="M60 36 v22 M60 44 l-16 8 M60 44 l16 8 M60 58 l-10 26 M60 58 l10 26" {...common} />
          <path d="M38 84 h44 M40 84 v14 M80 84 v14" stroke={f.objekt} strokeWidth="5" strokeLinecap="round" />
          <path d="M44 66 h32" stroke={f.objekt} strokeWidth="5" strokeLinecap="round" />
        </svg>
      )
    case 'bett':
      return (
        <svg viewBox="0 0 120 120" className="piktogramm" aria-label="Transfer Bett zu Stuhl">
          <path d="M14 88 v-30 h60 v30" {...common} stroke={f.objekt} />
          <circle cx="30" cy="48" r="8" fill={f.figur} />
          <path d="M30 56 v12 h20" {...common} />
          <path d="M92 88 v-24 h14 v24 M92 74 h14" {...common} />
          <path d="M74 60 q8 -10 18 -8" {...common} stroke={f.akzent} strokeDasharray="4 6" />
        </svg>
      )
    case 'treppe':
      return (
        <svg viewBox="0 0 120 120" className="piktogramm" aria-label="Treppensteigen">
          <path d="M20 100 h20 v-16 h20 v-16 h20 v-16 h20" stroke={f.objekt} strokeWidth="6" fill="none" strokeLinejoin="round" />
          <path d="M14 100 v-70" stroke={f.akzent} strokeWidth="5" strokeLinecap="round" />
          <circle cx="52" cy="34" r="9" fill={f.figur} />
          <path d="M52 43 v16 l14 10 M52 50 l12 -6 M52 59 l-8 18" {...common} />
        </svg>
      )
    case 'gehstock':
      return (
        <svg viewBox="0 0 120 120" className="piktogramm" aria-label="Gehen mit Gehstock">
          <circle cx="62" cy="22" r="9" fill={f.figur} />
          <path d="M62 31 v34 M62 40 l-14 6 M62 40 l12 10 M62 65 l-12 32 M62 65 l12 32" {...common} />
          <path d="M88 44 v52" stroke={f.objekt} strokeWidth="6" strokeLinecap="round" />
          <path d="M84 44 q4 -8 8 0" stroke={f.objekt} strokeWidth="5" fill="none" />
        </svg>
      )
    case 'tasche':
      return (
        <svg viewBox="0 0 120 120" className="piktogramm" aria-label="Tasche tragen">
          <path d="M40 50 h40 l6 46 h-52 z" fill="#f6e3c2" stroke={f.objekt} strokeWidth="4" strokeLinejoin="round" />
          <path d="M48 50 q12 -20 24 0" {...common} stroke={f.objekt} />
          <circle cx="60" cy="26" r="8" fill={f.figur} />
          <path d="M60 34 v10 M60 38 l-10 4 M60 38 l10 4" {...common} />
        </svg>
      )
    case 'jacke':
      return (
        <svg viewBox="0 0 120 120" className="piktogramm" aria-label="Jacke anziehen">
          <path d="M60 24 l-22 10 -8 30 12 4 v26 h44 v-26 l12 -4 -8 -30 z" fill="#dbe7f8" stroke={f.figur} strokeWidth="4" strokeLinejoin="round" />
          <path d="M60 24 v70" stroke={f.akzent} strokeWidth="4" strokeDasharray="6 5" />
          <circle cx="60" cy="16" r="7" fill={f.objekt} />
        </svg>
      )
    case 'glas':
      return (
        <svg viewBox="0 0 120 120" className="piktogramm" aria-label="Glas zum Mund führen">
          <path d="M44 44 h32 l-4 52 h-24 z" fill="#dff0fa" stroke={f.figur} strokeWidth="4" strokeLinejoin="round" />
          <path d="M46 62 h28" stroke="#7cc4e8" strokeWidth="5" />
          <circle cx="60" cy="24" r="8" fill={f.objekt} />
          <path d="M60 32 q-14 4 -16 14" {...common} stroke={f.akzent} />
        </svg>
      )
    case 'schrank':
      return (
        <svg viewBox="0 0 120 120" className="piktogramm" aria-label="Teller aus dem Schrank">
          <rect x="24" y="20" width="72" height="80" rx="4" fill="#efe6d8" stroke={f.objekt} strokeWidth="4" />
          <path d="M60 20 v80" stroke={f.objekt} strokeWidth="3" />
          <circle cx="54" cy="60" r="3.5" fill={f.objekt} />
          <circle cx="66" cy="60" r="3.5" fill={f.objekt} />
          <ellipse cx="60" cy="44" rx="12" ry="4" fill="#fff" stroke={f.figur} strokeWidth="3" />
          <circle cx="96" cy="34" r="8" fill={f.figur} />
          <path d="M96 42 l-8 12 8 4" {...common} />
        </svg>
      )
    case 'kaemmen':
      return (
        <svg viewBox="0 0 120 120" className="piktogramm" aria-label="Kämmen und Zähne putzen">
          <circle cx="46" cy="40" r="16" fill="#f2c9a0" stroke={f.figur} strokeWidth="3" />
          <path d="M32 34 q14 -18 28 0" stroke="#6b4a2f" strokeWidth="7" fill="none" strokeLinecap="round" />
          <path d="M78 30 v34" stroke={f.objekt} strokeWidth="6" strokeLinecap="round" />
          <path d="M74 30 h8 M74 38 h8 M74 46 h8 M74 54 h8" stroke={f.objekt} strokeWidth="4" strokeLinecap="round" />
          <path d="M60 58 q-6 10 2 16" {...common} stroke={f.akzent} />
        </svg>
      )
    case 'kniebeuge':
      return (
        <svg viewBox="0 0 120 120" className="piktogramm" aria-label="Kniebeuge am Stuhl">
          <circle cx="48" cy="30" r="9" fill={f.figur} />
          <path d="M48 39 v22 M48 46 l-14 6 M48 46 l14 6 M48 61 l-12 14 -4 14 M48 61 l14 10 2 16" {...common} />
          <path d="M76 66 h30 M78 66 v28 M102 66 v28" stroke={f.objekt} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M30 100 q18 -12 36 0" {...common} stroke={f.akzent} strokeDasharray="4 6" />
        </svg>
      )
    case 'balance':
      return (
        <svg viewBox="0 0 120 120" className="piktogramm" aria-label="Einbeinstand">
          <circle cx="60" cy="24" r="9" fill={f.figur} />
          <path d="M60 33 v30 M60 40 l-16 8 M60 40 l16 -4 M60 63 l0 34 M60 63 l-16 26" {...common} />
          <path d="M28 44 v52" stroke={f.objekt} strokeWidth="6" strokeLinecap="round" />
          <path d="M84 92 q10 -4 12 -14" {...common} stroke={f.akzent} strokeDasharray="4 6" />
        </svg>
      )
    case 'fuss':
      return (
        <svg viewBox="0 0 120 120" className="piktogramm" aria-label="Fersen- und Zehengang">
          <path d="M30 96 q0 -26 14 -30 q10 -3 12 6 l2 10 q8 2 8 8 q0 6 -8 6 h-20 q-8 0 -8 0 z" fill="#f2c9a0" stroke={f.figur} strokeWidth="4" />
          <path d="M40 66 q10 -8 22 -2" {...common} stroke={f.akzent} />
          <path d="M78 84 l20 -14 M84 92 l22 -16" stroke={f.objekt} strokeWidth="5" strokeLinecap="round" strokeDasharray="1 8" />
        </svg>
      )
    case 'arm':
      return (
        <svg viewBox="0 0 120 120" className="piktogramm" aria-label="Arm heben mit Flasche">
          <circle cx="60" cy="22" r="9" fill={f.figur} />
          <path d="M60 31 v34 M60 40 l-22 -8 M60 40 l22 -10 M60 65 l-8 32 M60 65 l8 32" {...common} />
          <rect x="76" y="18" width="14" height="24" rx="4" fill="#dbe7f8" stroke={f.objekt} strokeWidth="3.5" />
          <path d="M84 42 v10" stroke={f.akzent} strokeWidth="4" strokeLinecap="round" strokeDasharray="3 5" />
        </svg>
      )
    case 'gehen':
      return (
        <svg viewBox="0 0 120 120" className="piktogramm" aria-label="Gehen mit Richtungswechsel">
          <circle cx="52" cy="22" r="9" fill={f.figur} />
          <path d="M52 31 v30 M52 38 l-14 8 M52 38 l14 6 M52 61 l-12 30 M52 61 l14 26" {...common} />
          <path d="M20 96 q20 -14 40 0 q20 14 40 0" {...common} stroke={f.akzent} strokeDasharray="5 6" />
          <path d="M96 30 l10 10 m0 -10 l-10 10" stroke={f.objekt} strokeWidth="4" strokeLinecap="round" />
        </svg>
      )
    case 'boden':
      return (
        <svg viewBox="0 0 120 120" className="piktogramm" aria-label="Gegenstand vom Boden aufheben">
          <circle cx="44" cy="26" r="9" fill={f.figur} />
          <path d="M44 35 v24 l16 10 M44 42 l-14 8 M44 59 l-10 26 M60 69 l8 24" {...common} />
          <circle cx="84" cy="94" r="8" fill={f.objekt} />
          <path d="M70 96 h30" stroke="#b9c2d0" strokeWidth="5" strokeLinecap="round" />
        </svg>
      )
    case 'toilette':
      return (
        <svg viewBox="0 0 120 120" className="piktogramm" aria-label="Toilettengang vorbereiten">
          <circle cx="60" cy="26" r="9" fill={f.figur} />
          <path d="M60 35 v30 M60 42 l-15 10 M60 42 l15 10 M60 65 l-10 32 M60 65 l10 32" {...common} />
          <path d="M22 50 v44" stroke={f.akzent} strokeWidth="6" strokeLinecap="round" />
          <rect x="86" y="70" width="18" height="26" rx="4" fill="#e8eefb" stroke={f.objekt} strokeWidth="4" />
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 120 120" className="piktogramm" aria-label="Übung">
          <circle cx="60" cy="40" r="14" fill={f.figur} />
          <path d="M60 54 v30 M60 62 l-16 10 M60 62 l16 10 M60 84 l-12 20 M60 84 l12 20" {...common} />
        </svg>
      )
  }
}

export default function ExerciseMedia({ exercise, gross = false }) {
  // Struktur für spätere echte Videos: sobald exercise.videoUrl gesetzt ist,
  // wird hier <video controls src={...}> statt des Piktogramms gerendert.
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        {exercise.videoUrl ? (
          <video controls src={exercise.videoUrl} style={{ maxWidth: gross ? 260 : 200, borderRadius: 10 }} />
        ) : (
          <Pictogram icon={exercise.icon} />
        )}
      </div>
      <div className="video-platzhalter-hinweis">
        {exercise.videoUrl ? 'Übungsvideo' : 'Video-Platzhalter – hier wird später das Übungsvideo eingefügt'}
      </div>
    </div>
  )
}
