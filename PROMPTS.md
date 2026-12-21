# Prompts zur Gravurwerkstatt

Für die ersten beiden Aufträge genügen die Fehlerbeschreibung und eine unveränderte Übungskopie. Öffne für den Projektauftrag ausschließlich den Ordner `uebung` in einer frischen Sitzung. Beschränke die Berechtigungen zum Einstieg auf Lesen. Ein Prompt allein erzwingt keinen Schreibschutz.

Wenn du mehrere Werkzeuge vergleichst, gib ihnen jeweils die gleiche frische Kopie und nur den Text aus Abschnitt 2. Die weiteren Aufträge enthalten Hinweise zur Lösung. Starte für die Chat-Varianten getrennte Gespräche, falls du den Einfluss der bereitgestellten Informationen vergleichen willst.

## 1. Chat · Ohne Dateien

```text
Eine Kundin legt zuerst einen Kreis mit der Gravur Mia und dann ein Herz mit der Gravur Ben in den Warenkorb. In der Vorschau stimmen beide Namen. Im Warenkorb steht zweimal Mia.

Welche Ursachen kommen infrage? Nenne mir einen Versuch, mit dem ich zwei deiner Vermutungen auseinanderhalten kann. Was lässt sich aus meiner Beschreibung noch nicht schließen?
```

## 2. Im Projekt · Nur lesen

```text
Untersuche nur die Dateien im Ordner uebung. Die Vorschau zeigt Kreis Mia und Herz Ben. Im Warenkorb steht zweimal Mia.

Verfolge die Namen von der Eingabe bis zur Anzeige. Nenne Datei und Zeile der ersten falschen Zuordnung. Was erwartest du, wenn ich die Reihenfolge tausche? Begründe deine Antwort für Einsteiger in höchstens 90 Wörtern.

Lies nur die Dateien. Ändere nichts, starte keine Tests und verwende keine externen Dienste. Trenne Beobachtung und Vorhersage.
```

## 3. Chat · Mit Code

```text
Hier sind die gespeicherten Artikel und die Funktion, die die Zeilen für den Warenkorb zusammenstellt.

const korb = [
  { form: "Kreis", gravur: "Mia" },
  { form: "Herz", gravur: "Ben" }
]

function zeilenFuerKorb(korb) {
  const zeilen = []
  for (const teil of korb) {
    zeilen.push({
      form: teil.form,
      gravur: korb[0].gravur
    })
  }
  return zeilen
}

Zeig mir für jeden Durchlauf, woher Form und Name kommen. Welche Ausgabe erwartest du bei umgekehrter Reihenfolge? Erkläre mir, warum ein Test mit zwei gleichen Namen mich in die Irre führen kann. Kennzeichne, was du nur hergeleitet hast.
```

## 4. Im Projekt · Korrigieren

```text
Arbeite nur in meiner Übungskopie. Korrigiere ausschließlich die Ursache der falschen Gravur in warenkorb.js. Behalte die Zuordnung von Form und Name für jeden Artikel bei. Verändere weder Tests noch Beispieldaten.

Zeige mir die geänderten Zeilen. Führe keine Befehle aus und installiere nichts. Ich prüfe die Änderung selbst im Browser.
```

## 5. Zusatzaufgabe · Prüfung

```text
Erfinde einen weiteren Warenkorb, der eine scheinbar erfolgreiche Korrektur entlarven kann. Verwende drei Anhänger. Gib für jede Position Form und Gravur an. Erkläre, welchen denkbaren Fehler dieser Test aufdeckt. Verändere keine Dateien.
```
