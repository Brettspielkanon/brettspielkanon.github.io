# Der Brettspielkanon – Website

Statische Website mit HTML, CSS, JavaScript und JSON. Zum lokalen Ansehen alle Dateien in einen Ordner entpacken und `index.html` öffnen. Die Ordnerstruktur und relativen Pfade beibehalten.

`spiele.json` ist die maßgebliche Datenquelle. `js/spiele-lokal.js` ist eine daraus erzeugte Vorschaukopie für die direkte lokale Dateiansicht (`file://`). Über HTTP(S) wird nur `spiele.json` verwendet. Bei Datenaktualisierungen beide Dateien konsistent halten.

Die Domain wird über `CNAME` konfiguriert.


Hinweis: Das BK-Logo ist lokal unter `images/logo-bk.png` eingebunden.
