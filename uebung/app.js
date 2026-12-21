"use strict"

const korb = [
  { form: "Kreis", gravur: "Mia" },
  { form: "Herz", gravur: "Ben" }
]
const finde = id => document.getElementById(id)
const karten = [...document.querySelectorAll(".produkt")]
const spalten = [...document.querySelectorAll(".position")]

function anzeigen() {
  karten.forEach((karte, index) => {
    const teil = korb[index]
    karte.querySelector("use").setAttribute("href", "#" + teil.form)
    const schrift = karte.querySelector("output")
    schrift.textContent = teil.gravur || "–"
    schrift.classList.toggle("lang", teil.gravur.length > 4)
    karte.querySelector("select").value = teil.form
    karte.querySelector("input").value = teil.gravur
  })

  const zeilen = zeilenFuerKorb(korb)
  spalten.forEach((zeile, index) => {
    const daten = zeilen[index]
    zeile.querySelector("use").setAttribute("href", "#" + daten.form)
    zeile.querySelector("h3").textContent = "Anhänger · " + daten.form
    zeile.querySelector("b").textContent = daten.gravur || "–"
    zeile.querySelector("b").classList.toggle("anders", daten.gravur !== korb[index].gravur)
  })
}

karten.forEach((karte, index) => {
  karte.querySelector("select").onchange = event => {
    korb[index].form = event.target.value
    anzeigen()
  }
  karte.querySelector("input").oninput = event => {
    korb[index].gravur = event.target.value
    anzeigen()
  }
})

finde("tauschen").onclick = () => {
  korb.reverse()
  anzeigen()
}
finde("reset").onclick = () => {
  korb.splice(0, 2, { form: "Kreis", gravur: "Mia" }, { form: "Herz", gravur: "Ben" })
  anzeigen()
}
finde("ausfuehren").textContent = faelle.length + " Tests starten"
finde("hinweis").textContent = "Die Tests verwenden " + faelle.length + " feste Beispielkörbe."
finde("ausfuehren").onclick = () => {
  const tests = pruefen(zeilenFuerKorb)
  const liste = finde("faelle")
  liste.replaceChildren()
  for (const test of tests) {
    const zeile = finde("testzeile").content.cloneNode(true)
    const felder = zeile.querySelectorAll("td")
    felder[0].textContent = (test.ok ? "✓ " : "✗ ") + test.titel
    felder[0].className = test.ok ? "ok" : "falsch"
    felder[1].textContent = test.soll
    felder[2].textContent = test.ist
    liste.append(zeile)
  }
  const anzahl = tests.filter(test => test.ok).length
  finde("ergebnis").hidden = false
  finde("stand").textContent = anzahl + " von " + tests.length + " Tests bestanden"
  finde("stand").className = anzahl === tests.length ? "ok" : "falsch"
  finde("ergebnis").scrollIntoView({ block: "nearest" })
}
anzeigen()
