"use strict"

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

if (typeof module !== "undefined") module.exports = zeilenFuerKorb
