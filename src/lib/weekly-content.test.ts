import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { getDonationsRepas } from "./weekly-content.ts";

// Semaine du lundi 30 novembre au dimanche 6 décembre 2026 (Chabbat Vayeshev, 5 déc)
const day = (m: number, d: number, h = 10, min = 0) => new Date(2026, m, d, h, min);

describe("Séouda Vayeshev : offrande de la semaine", () => {
  test("Avram Niddam est affiché pendant toute la semaine", () => {
    for (const [m, d] of [[10, 30], [11, 1], [11, 4], [11, 5], [11, 6]] as const) {
      const dons = getDonationsRepas(day(m, d));
      assert.deepEqual(
        dons.map((x) => x.donateur),
        ["Avram Niddam"],
        `liste attendue le ${d}/${m + 1}`,
      );
    }
  });

  test("aucune dédicace cette semaine", () => {
    const dons = getDonationsRepas(day(11, 4));
    assert.equal(dons.filter((x) => x.dedicace || x.dedicaceHe).length, 0);
  });

  test("la liste se vide le lundi suivant", () => {
    assert.deepEqual(getDonationsRepas(day(11, 7)), []);
    assert.deepEqual(getDonationsRepas(day(11, 14)), []);
  });
});
