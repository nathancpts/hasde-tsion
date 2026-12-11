import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { getDonationsRepas } from "./weekly-content.ts";

// Semaine du lundi 7 au dimanche 13 décembre 2026 (Chabbat Miketz, 12 déc)
const day = (m: number, d: number, h = 10, min = 0) => new Date(2026, m, d, h, min);

describe("Séouda Miketz : offrande de la semaine", () => {
  test("Dahan Franck est affiché pendant toute la semaine", () => {
    for (const [m, d] of [[11, 7], [11, 8], [11, 11], [11, 12], [11, 13]] as const) {
      const dons = getDonationsRepas(day(m, d));
      assert.deepEqual(
        dons.map((x) => x.donateur),
        ["Dahan Franck"],
        `liste attendue le ${d}/${m + 1}`,
      );
    }
  });

  test("aucune dédicace cette semaine", () => {
    const dons = getDonationsRepas(day(11, 11));
    assert.equal(dons.filter((x) => x.dedicace || x.dedicaceHe).length, 0);
  });

  test("la liste se vide le lundi suivant", () => {
    assert.deepEqual(getDonationsRepas(day(11, 14)), []);
    assert.deepEqual(getDonationsRepas(day(11, 21)), []);
  });
});
