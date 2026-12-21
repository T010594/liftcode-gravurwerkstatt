# Gravurwerkstatt · Wo ist Ben geblieben?

**LiftCode · KI-Wissen 01 · Übungsstand 1.0.1**

Ein runder Anhänger für Mia, ein Herz für Ben. Die Vorschau stimmt, im Warenkorb steht zweimal Mia. Wo würdest du suchen?

In dieser fiktiven Werkstatt lernst du, eine Fehlerbeschreibung, eine Vermutung und einen Test auseinanderzuhalten. Du brauchst einen Browser. Die Übung läuft ohne Installation, Anmeldung und Netzwerk. Du kannst sie mit oder ohne KI lösen. Es gibt keine echten Bestellungen.

**[Gravurwerkstatt als ZIP herunterladen](https://github.com/T010594/liftcode-gravurwerkstatt/archive/refs/tags/v1.0.1.zip)** · [Fünf Prompts](PROMPTS.md) · [Arbeitsblatt](ARBEITSBLATT.md)

## In einer Minute anfangen

1. Entpacke die ZIP-Datei vollständig. Öffne `START.html` in deinem Browser. Dort findest du die Anleitung und alle fünf Prompts zum Kopieren.
2. Kopiere den Ordner [uebung](uebung/) an einen eigenen Ort. So bleibt der Anfangszustand erhalten.
3. Öffne in dieser Kopie `index.html` per Doppelklick. Alle fünf Dateien müssen nebeneinander liegen.
4. Überlege dir vor dem Klick, was wohl passiert, wenn Ben zuerst kommt. Klicke dann auf **Reihenfolge tauschen**.
5. Klicke auf **6 Tests starten**. Zwei grüne Fälle sind am Anfang richtig. Die übrigen vier machen den absichtlich eingebauten Fehler sichtbar.

## Was möchtest du ausprobieren?

- **Ohne KI** kannst du Namen und Formen ändern, die Reihenfolge tauschen und die Daten von der Eingabe bis in den Warenkorb verfolgen.
- **Mit einem Chat** beginnst du mit der Beschreibung aus [Auftrag 1](PROMPTS.md). Welche Datei oder Beobachtung fordert der Chat an?
- **Mit einem Agenten** öffnest du nur die Kopie des Ordners `uebung`. Gib ihm zuerst [Auftrag 2](PROMPTS.md) mit Lesezugriff. So bleibt die Musterlösung außerhalb des Arbeitsordners. Prüfe, welche Dateien, Befehle und externen Werkzeuge freigegeben sind.

Halte eine Vermutung fest, bevor du den Code änderst. Benutze dafür bei Bedarf das [Arbeitsblatt](ARBEITSBLATT.md).

## Korrektur prüfen

Speichere deine Änderung, lade die Seite neu und starte dieselben sechs Tests erneut. Jetzt sollten **6 von 6** bestehen. Die Tests benutzen feste Beispieldaten. Deine beiden Eingabefelder im Browser sind davon unabhängig. Ändere zusätzlich nur Ben in Lea. Der Kreis muss weiter Mia zeigen.

Optional kannst du mit einer vorhandenen Node.js-Installation im Ordner `uebung` exakt dieselben Fälle ausführen.

```sh
node tests.js
```

Der Befehl endet bei mindestens einem gescheiterten Test mit Status 1 und bei sechs erfolgreichen Fällen mit Status 0. Das Startprojekt soll scheitern. Die Browseransicht und die Abfolge echter Eingaben prüfst du gesondert. Ein Bezahlsystem, eine Datenbank und eine Gravurmaschine gehören nicht zur Übung.

## Zusatzversuch

Kann eine fehlerhafte Lösung alle sechs Tests bestehen? Probiere nach deinem eigenen Versuch die [Gegenprobe mit drei Anhängern](loesung/gegenprobe.html) aus.

## Wenn du festhängst

Öffne erst nach deinem eigenen Versuch die [Auflösung mit Erklärung](loesung/README.md). Du kannst auch mit einer frischen Kopie neu anfangen. Es gibt keine versteckte Einstellung und keinen Server, den du neu starten musst.

Alle Namen und Bestellungen in diesem Beispiel sind erfunden. Die Quelltexte enthalten keine Abhängigkeiten von fremden Diensten.

## Darf ich das für meine eigenen Projekte verwenden?

Ja, ausdrücklich sogar! Du darfst dieses Übungsprojekt herunterladen, verändern, weitergeben und für deine eigenen privaten oder kommerziellen Projekte verwenden.

Für alle Dateien in diesem Repository gilt die [MIT-Lizenz](LICENSE). Dazu gehören auch der Code, die Prompts, das Arbeitsblatt und die Musterlösung. Wenn du das Projekt oder wesentliche Teile davon übernimmst, behalte den Copyright-Hinweis und den Lizenztext bei. Am einfachsten kopierst du dafür die Datei `LICENSE` mit.

Wenn daraus etwas Spannendes entsteht, freue ich mich, davon zu erfahren!
