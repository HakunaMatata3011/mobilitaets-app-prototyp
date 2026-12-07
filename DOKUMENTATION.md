# Mobil & Selbstständig – Dokumentation zum React-Prototyp

Web-App-Prototyp für Pflegepersonal zur strukturierten Mobilisierung und zum
Alltagstraining von Bewohnerinnen und Bewohnern. Läuft vollständig im Browser,
State in `localStorage`.

## 1. Prototyp starten

```bash
cd mobilitaets-app
npm install        # einmalig
npm run dev        # Dev-Server auf http://127.0.0.1:5173
# produktiver Build: npm run build  →  dist/  (z. B. npm run preview)
```

Voraussetzungen: Node.js ≥ 18. Demo-Ablauf: Bewohner öffnen (z. B. „Erika
Bauer") → Screening → Plan → Einheit protokollieren → Auswertung → angepassten
Plan bestätigen. Oder „+ Neuer Bewohner anlegen" für einen kompletten Neufluss.

## 2. Vorgeschlagene Datenstruktur

```jsonc
Bewohner   { id, name, zimmer, alter, fotoFarbe, hinweise, erstelltAm,
             screenings: [Screening], plans: [Trainingsplan] }
Screening  { id, datum, typ: "Erstscreening"|"Verlaufskontrolle",
             gehhilfe, sturzrisiko,
             werte: { frageId: 0..4 },          // Funktionsassessment
             bedarfe: [bedarfId],               // Alltagsanforderungen
             ziele: [{ id, text, typ: "short"|"long", status }] }
Uebung     { id, titel, faehigkeit, bedarf, alltag, beschreibung,
             durchfuehrung, sicherheit, hilfsmittel, schwierigkeit: 1..3,
             icon, videoUrl }                   // videoUrl produktiv befüllen
Trainingsplan { id, screeningId, datum, version, status: "aktiv"|"abgeschlossen",
             titel, uebungen: [uebungId], manuellAusgeblendet: [uebungId],
             einheiten: [{ id, datum, dauerMin, absolviert: [uebungId], anmerkung }],
             begruendung: { schwaechen, bedarfe, anpassungen } }
```

Produkt mappings: Bewohner/Screening/Trainingsplan/Einheit → eigene Tabellen
(1:n), Übung → Katalogtabelle (n:m über Plan), DSGVO: Pseudonymisierung,
verschlüsselte Felder (at rest + in transit), rollenbasierte Rechte
(Pflege = Lesen/Schreiben eigene Einrichtung, Leitung = Auswertungen),
Löschfristen, Verfahrensverzeichnis, Auftragsverarbeitungsvertrag mit Hoster.

## 3. Screen-/Wireframe-Beschreibungen

1. **Bewohnerübersicht (Startseite):** Kopfzeile mit Logo + Demo-Navigation;
   Suchfeld (Name/Zimmer); Kartenraster mit Avatar, Name, Zimmer, Alter,
   Datum letztes Screening, aktiver Plan; Button „+ Neuer Bewohner".
2. **Bewohner anlegen:** Formular Name*, Zimmer*, Alter, Hinweise; große
   Felder; Speichern/Abbrechen.
3. **Bewohnerprofil:** Avatar, Name, Zimmer, Alter, Warn-Banner „Wichtige
   Hinweise"; Aktions-Buttons (Screening / Plan / Auswertung); Zielliste und
   Bedarfe als farbige Tags; Historie (Screenings, Pläne); Löschen.
4. **Modul 1 – Screening (Wizard):** Fortschrittsbalken; pro Kategorie Fragen
   mit Hilfetext und Radio-Skala 0–4 (nummerierte Kreise); Dropdowns für
   Gehhilfe/Sturzrisiko; Bedarfe als Checkbox-Karten; Zieleingabe mit Typ
   (kurz-/langfristig); Zusammenfassung mit Balkendiagramm je Kategorie.
5. **Modul 2 – Trainingsplan:** Plan-Kopf (Version, Status, Begründung der
   Auswahl); Übungskarten mit Piktogramm-Platzhalter, Tags (Fähigkeit/Bedarf/
   Schwierigkeit), „Anleitung öffnen“ + „Abwählen"; manuelles Hinzufügen aus
   Katalog; Protokoll-Liste der Einheiten; Modal „Einheit protokollieren“
   (Datum, Dauer, absolvierte Übungen, Anmerkung). Übungsdetail: Piktogramm/
   Video links, Beschreibung, Durchführung, Hilfsmittel, orange
   Sicherheitsbox mit Kontraindikationen.
6. **Modul 3 – Auswertung:** Vergleichsbalken je Fähigkeit (alt → neu mit
   Delta-Farbe); SVG-Liniendiagramm des Verlaufs; Zielliste mit Status;
   Button „Anpassungsvorschlag erstellen“; Karte mit Begründung und neuem
   Plan; „Angepassten Plan bestätigen & aktivieren".
7. **Übungskatalog:** Filter nach Fähigkeit; Karten aller 18 Übungen;
   Detailansicht wie im Plan.

## 4. Screening-Kategorien mit Beispielfragen (Skala 0–4)

Skala: 0 = nicht möglich/vollständige Hilfe, 1 = erhebliche Hilfe,
2 = partielle Hilfe/Aufsicht, 3 = geringe Hilfe/Hilfsmittel,
4 = vollständig selbstständig und sicher.

- **Mobilität & Gehen:** Gehen auf ebenem Boden (10 m, mit/ohne Gehhilfe);
  Treppen steigen; Sturzrisiko/Sicherheit beim Gehen (+ Dropdowns Gehhilfe,
  Sturzrisiko).
- **Transfers:** Aufstehen vom Stuhl; Transfer Bett↔Stuhl; kontrolliertes
  Hinsetzen.
- **Kraft:** Beinkraft (Aufstehen/Gehen); Arm-/Handkraft (Tragen, Flasche
  aufdrehen).
- **Balance:** sicheres Stehen (leichter Stoß); Gleichgewicht beim Anziehen
  im Stehen.
- **Ausdauer:** Belastbarkeit bei 15–20 Min. Aktivität.
- **Motorik:** Feinmotorik (Knöpfe, Reißverschluss, Besteck); Koordination.
- **Kognition (trainingrelevant):** Verstehen/Befolgen von Anweisungen;
  Aufmerksamkeit über 10–15 Min.
- **Bedarfe (Mehrfachauswahl):** Haushalt, Treppen steigen, Einkäufe,
  Körperpflege, An-/Ausziehen, Essen/Trinken, Mobilität in der Wohnung.
- **Ziele:** Freitext + Typ kurz-/langfristig, z. B. „allein zur Toilette
  gehen können“.

## 5. Übungskatalog (18 Übungen, Auszug – vollständig in src/data/exercises.js)

| # | Übung | Fähigkeit | Alltagsbedarf |
|---|-------|-----------|---------------|
| 1 | Flasche aufdrehen üben | Feinmotorik | Haushalt |
| 2 | Vom Stuhl aufstehen mit Armlehnen | Transfer | Mobilität |
| 3 | Transfer Bett ↔ Stuhl | Transfer | Mobilität |
| 4 | Stufensteigen am Handlauf | Mobilität | Treppen steigen |
| 5 | Gehen mit Gehstock | Mobilität | Einkäufe/außer Haus |
| 6 | Einkaufstasche tragen | Kraft | Einkäufe |
| 7 | Jacke an-/ausziehen | Feinmotorik | An-/Ausziehen |
| 8 | Glas greifen und trinken | Feinmotorik | Essen & Trinken |
| 9 | Teller aus dem Schrank | Mobilität | Haushalt |
| 10 | Kämmen & Zähne putzen | Feinmotorik | Körperpflege |
| 11 | Kniebeugen am Stuhl | Kraft | Mobilität |
| 12 | Einbeinstand am Waschbecken | Balance | Körperpflege |
| 13 | Fersen-/Zehengang | Kraft | Mobilität |
| 14 | Arm-Seitheben mit Flasche | Kraft | Haushalt |
| 15 | Gehen mit Richtungswechsel | Ausdauer | Einkäufe/außer Haus |
| 16 | Gegenstand vom Boden aufheben | Kraft | Haushalt |
| 17 | Aufstehen ohne Armlehnen | Transfer | Mobilität |
| 18 | Toilette vorbereiten (Hose öffnen) | Feinmotorik | Körperpflege |

Jede Übung enthält: Beschreibung, Alltagssituation, Durchführung
(Sätze/Wdh.), Sicherheitshinweise/Kontraindikationen, Hilfsmittel,
Schwierigkeitsgrad 1–3 und ein Piktogramm als Video-Platzhalter.

## 6. Next Steps Produktiventwicklung

1. **Datenbank & Backend:** PostgreSQL (relational, Row-Level-Security pro
   Einrichtung), REST/GraphQL-API, Audit-Log aller Zugriffe auf Gesundheitsdaten.
2. **Authentifizierung:** SSO (z. B. Keycloak/OIDC), 2FA für Leitung,
   Rollen: Pflegekraft, Alltagsbegleitung, Leitung/Admin; Session-Timeout.
3. **DSGVO:** Verschlüsselung at rest (TDE) + TLS 1.3 in transit;
   Pseudonymisierung der Bewohner-IDs; Löschfunktion mit Fristen (Art. 17);
   Einwilligungen dokumentieren; Verzeichnis von Verarbeitungstätigkeiten;
   AVV mit Hosting in EU; Datenschutz-Folgenabschätzung (Art. 35).
4. **Echte Videos:** Upload-Admin-Panel, transkodierte Formate (HLS),
   Speicherung beim Hoster/CDN mit Zugriffskontrolle; Platzhalter-Mechanismus
   (`exercise.videoUrl`) ist bereits vorbereitet.
5. **Auswertung ausbauen:** Echte 4-Wochen-Erinnerungen, PDF-Export für
   Angehörige/Ärzte (nach Einwilligung), KPI-Dashboard für die Leitung.
6. **Barrierefreiheit & Tests:** WCAG 2.1 AA, Kontraste ≥ 4,5:1, Fokus-Indikatoren,
   Nutzertests mit Pflegepersonal auf Tablets; offline-fähige PWA optional.
