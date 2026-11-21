# Aktualisierung der Methodik – 21. November 2026

Dieses Paket aktualisiert die Texte auf der statischen GitHub-Pages-Website des Brettspielkanons.
Die freigegebene methodische Fassung wurde als `Methodik_01_bis_04_freigegeben.md` neben dem Repository gesichert.

## Geänderte Dateien
- `methodik.html`: Ersetzt die überholten fünf gewichteten Kriterien, die drei Aufnahmewege, die starren Zeitgrenzen und die F0–F3-Methodikbeschreibung durch die vollständig freigegebenen Kapitel 01–04. Bewahrt Navigation, CSS, Footer und bestehende Literaturliste; ergänzt Quellenhinweise aus dem Übergabepaket (bibliografisch noch zu prüfen).
- `index.html`: Kurzbeschreibung der Methodik und Unterscheidung von Kandidaten/aufgenommenen Werken.
- `projektplan.html`: Klarstellung zur offenen Kandidatensammlung und zum wiederholten Einzelprüfungs- und Aufnahmeverfahren; fünf Projektphasen bleiben unverändert.
- `kanon.html`: Sichtbare Bezeichnungen der vorläufigen Sammlung als Kandidatensammlung.
- `kanon.js`: Anzeigenamen für Kandidaten und Aufgenommene geändert, aber keine Datensatzwerte verändert. Alte `beitrag`-Felder mit historischen Kategorien werden nicht mehr auf den Karten angezeigt.

## Absichtlich unverändert
- `spiele.json` mit 25 Spiel-Datensätzen (enthält noch Legacy-Werte wie `aufnahme=Vorläufig aufgenommen` und historische `beitrag`-Bezeichnungen; nicht als bereits geprüfte Kanonwürdigkeit verstehen).
- `css/`, `impressum.html`, übrige technische Funktionen, Domain `CNAME`.
- Der Untersuchungsbogen 3.0 ist in Arbeit und wird hier nicht veröffentlicht.

## Installation über GitHub
1. Das Repository auf GitHub öffnen.
2. Aus dem Änderungs-ZIP die fünf Dateien `methodik.html`, `index.html`, `projektplan.html`, `kanon.html`, `kanon.js` ins Repository-Stammverzeichnis hochladen und bestehende Dateien ersetzen. **Nicht den übergeordneten Archivordner als zusätzlichen Website-Ordner hochladen.**
3. Commit durchführen und abwarten, bis die bestehende GitHub-Pages-Veröffentlichung abgeschlossen ist.
4. Seiten `methodik.html`, `projektplan.html`, `index.html` und `kanon.html` im Browser öffnen, Such- und Filterfunktion prüfen.

Alternativ enthält das vollständige Repository-ZIP den gesamten Site-Stand samt `css/`, `spiele.json` und `CNAME`.

## Inhaltliche Vorbehalte
Das Methodik-Archiv enthält historische und bibliografische Aussagen aus dem freigegebenen Projekttext. Deren unabhängige Prüfung ist weiterhin offen; die Aktualisierung ist keine neue externe Quellenvalidierung. Die Website wurde hier vorbereitet, **nicht automatisch auf GitHub veröffentlicht**.
