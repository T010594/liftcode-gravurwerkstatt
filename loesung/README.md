# Warum Ben im Warenkorb verschwindet

In `app.js` hat jeder Anhänger einen eigenen Eintrag. Die Vorschau liest daraus Form und Gravur. Für die Anzeige im Warenkorb wird in `warenkorb.js` die Funktion `zeilenFuerKorb` aufgerufen. Sie erzeugt eine Zeile pro Anhänger.

In Zeile 8 der Startversion kommt der Name immer aus dem ersten Eintrag. Die Form kommt bereits vom aktuellen Anhänger. Deshalb bleibt das Herz ein Herz, übernimmt aber Mias Namen. Wenn du die Reihenfolge vertauschst, bekommen beide den Namen Ben.

```diff
-      gravur: korb[0].gravur
+      gravur: teil.gravur
```

Ändere diese eine Zeile in deiner Übungskopie. Alternativ kannst du die [korrigierte Datei](warenkorb.js) in eine frische Kopie von `uebung` einsetzen. Speichere, lade `index.html` neu und wähle **6 Tests starten**.

| Eingabe | Vorher | Nachher |
| --- | --- | --- |
| Kreis Mia | Kreis Mia ✓ | Kreis Mia ✓ |
| Kreis Mia · Herz Ben | Kreis Mia · Herz Mia ✗ | Kreis Mia · Herz Ben ✓ |
| Herz Ben · Kreis Mia | Herz Ben · Kreis Ben ✗ | Herz Ben · Kreis Mia ✓ |
| Kreis Mia · Herz Lea | Kreis Mia · Herz Mia ✗ | Kreis Mia · Herz Lea ✓ |
| Kreis Mia · Herz Mia | Kreis Mia · Herz Mia ✓ | Kreis Mia · Herz Mia ✓ |
| Kreis Mia · Kreis Ben | Kreis Mia · Kreis Mia ✗ | Kreis Mia · Kreis Ben ✓ |

Bei nur einem Anhänger ist der erste zugleich der aktuelle. Bei gleichen Gravuren ergibt selbst der falsche Zugriff den erwarteten Text. So konnten zwei Tests trotz Fehler bestehen.

## Eine zusätzliche Prüfung

Öffne [gegenprobe.html](gegenprobe.html) und klicke auf „Lea als dritten Artikel testen“. Die Vergleichsfunktion ist bewusst fehlerhaft und wurde eigens für diesen Versuch geschrieben. Du kannst zwischen sechs und sieben Fällen wechseln. Verwende dafür das unveränderte Paket.

Lege gedanklich Kreis Mia, Herz Ben und Kreis Lea in genau dieser Reihenfolge ab. Eine Lösung, die pauschal ab dem zweiten Artikel immer den zweiten Namen übernimmt, würde bei allen Zweierkörben funktionieren. Der dritte Anhänger hieße aber fälschlich Ben. Im Browser gibt es zwei Eingabefelder. In einer eigenen Kopie kannst du die folgende Zeile als weiteren Eintrag am Anfang von `faelle` in `tests.js` ergänzen.

```js
  ["Drei Anhänger", [["Kreis", "Mia"], ["Herz", "Ben"], ["Kreis", "Lea"]]],
```

Nach dem Neuladen bieten Starttaste und Ergebnisanzeige jetzt sieben Fälle an.
