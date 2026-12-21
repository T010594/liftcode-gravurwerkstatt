"use strict"

// Dieselben Fälle laufen direkt im Browser und mit „node tests.js“.
const faelle = [
  ["Ein Anhänger", [["Kreis", "Mia"]]],
  ["Kreis und Herz", [["Kreis", "Mia"], ["Herz", "Ben"]]],
  ["Reihenfolge getauscht", [["Herz", "Ben"], ["Kreis", "Mia"]]],
  ["Andere zweite Gravur", [["Kreis", "Mia"], ["Herz", "Lea"]]],
  ["Gleiche Gravur", [["Kreis", "Mia"], ["Herz", "Mia"]]],
  ["Zwei Kreise", [["Kreis", "Mia"], ["Kreis", "Ben"]]]
]

function pruefen(anzeigen) {
  return faelle.map(([titel, soll]) => {
    const eingabe = soll.map(([form, gravur]) => ({ form, gravur }))
    const text = paare => paare.map(([form, name]) => form + " " + name).join(" · ")
    try {
      const zeilen = anzeigen(eingabe)
      const ist = zeilen.map(teil => [teil.form, teil.gravur])
      const ok = ist.length === soll.length &&
        soll.every(([form, name], i) => ist[i][0] === form && ist[i][1] === name)
      return { titel, ok, soll: text(soll), ist: text(ist) }
    } catch (fehler) {
      return { titel, ok: false, soll: text(soll), ist: fehler.message }
    }
  })
}

if (typeof module !== "undefined" && require.main === module) {
  const ergebnisse = pruefen(require("./warenkorb.js"))
  for (const test of ergebnisse) {
    console.log((test.ok ? "✓ " : "✗ ") + test.titel + "  |  " + test.ist)
    if (!test.ok) console.log("  Erwartet: " + test.soll)
  }
  const bestanden = ergebnisse.filter(test => test.ok).length
  console.log(bestanden + " von " + ergebnisse.length + " Tests bestanden")
  process.exitCode = bestanden === ergebnisse.length ? 0 : 1
}
