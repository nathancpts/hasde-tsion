import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { getCommunityMinha, getCommunityTime, getCommunitySchedule } from "./zmanim-overrides.ts";

describe("Bereshit 9 et 10 octobre 2026", () => {
  test("Minha vendredi à 18:50", () => {
    assert.equal(getCommunityMinha("2026-10-09"), "18:50");
    assert.equal(getCommunityTime("2026-10-09", "Minha"), "18:50");
  });
  test("entrée de Chabbat à 18:57", () => {
    assert.equal(getCommunityTime("2026-10-09", "Entrée de Chabbat"), "18:57");
  });
  test("Chaharit samedi à 09:00", () => {
    assert.equal(getCommunityTime("2026-10-10", "Chaharit"), "09:00");
  });
  test("Minha samedi à 18:30", () => {
    assert.equal(getCommunityMinha("2026-10-10"), "18:30");
    assert.equal(getCommunityTime("2026-10-10", "Minha"), "18:30");
  });
  test("sortie de Chabbat à 19:59", () => {
    assert.equal(getCommunityTime("2026-10-10", "Sortie de Chabbat"), "19:59");
  });
});

describe("Noah 16 et 17 octobre 2026", () => {
  test("Minha vendredi à 18:40", () => {
    assert.equal(getCommunityMinha("2026-10-16"), "18:40");
    assert.equal(getCommunityTime("2026-10-16", "Minha"), "18:40");
  });
  test("Arvit vendredi à 19:20", () => {
    assert.equal(getCommunityTime("2026-10-16", "Arvit"), "19:20");
  });
  test("Chaharit samedi à 09:00", () => {
    assert.equal(getCommunityTime("2026-10-17", "Chaharit"), "09:00");
  });
  test("Minha samedi à 18:20", () => {
    assert.equal(getCommunityMinha("2026-10-17"), "18:20");
    assert.equal(getCommunityTime("2026-10-17", "Minha"), "18:20");
  });
  test("Sheqyia samedi à 18:59 et Arvit à 19:40", () => {
    assert.equal(getCommunityTime("2026-10-17", "Sheqyia"), "18:59");
    assert.equal(getCommunityTime("2026-10-17", "Arvit"), "19:40");
  });
});

describe("Toldot 13 et 14 novembre 2026", () => {
  test("vendredi : allumage 16:55, Minha 17:00, Arvit 17:45", () => {
    assert.equal(getCommunityTime("2026-11-13", "Entrée de Chabbat"), "16:55");
    assert.equal(getCommunityMinha("2026-11-13"), "17:00");
    assert.equal(getCommunityTime("2026-11-13", "Minha"), "17:00");
    assert.equal(getCommunityTime("2026-11-13", "Arvit"), "17:45");
  });
  test("samedi : Chaharit 09:15, Torah 10:15, Minha 16:30, Arvit 18:00", () => {
    assert.equal(getCommunityTime("2026-11-14", "Chaharit"), "09:15");
    assert.equal(getCommunityTime("2026-11-14", "Torah"), "10:15");
    assert.equal(getCommunityMinha("2026-11-14"), "16:30");
    assert.equal(getCommunityTime("2026-11-14", "Minha"), "16:30");
    assert.equal(getCommunityTime("2026-11-14", "Arvit"), "18:00");
  });
  test("aucune exception le dimanche 15 novembre", () => {
    assert.equal(getCommunitySchedule("2026-11-15"), null);
  });
});

describe("Vayechev 4 et 5 décembre 2026", () => {
  test("Minha vendredi à 16:30", () => {
    assert.equal(getCommunityMinha("2026-12-04"), "16:30");
    assert.equal(getCommunityTime("2026-12-04", "Minha"), "16:30");
  });
  test("allumage vendredi à 16:30", () => {
    assert.equal(getCommunityTime("2026-12-04", "Entrée de Chabbat"), "16:30");
  });
  test("Arvit vendredi à 17:20", () => {
    assert.equal(getCommunityTime("2026-12-04", "Arvit"), "17:20");
  });
  test("Lachon Hara vendredi de 17:35 à 18:05", () => {
    assert.equal(getCommunityTime("2026-12-04", "Lois sur le Lachon Hara"), "17:35 - 18:05");
  });
  test("Chaharit samedi à 09:15", () => {
    assert.equal(getCommunityTime("2026-12-05", "Chaharit"), "09:15");
  });
  test("Torah samedi à 10:15", () => {
    assert.equal(getCommunityTime("2026-12-05", "Torah"), "10:15");
  });
  test("Minha samedi à 16:10", () => {
    assert.equal(getCommunityMinha("2026-12-05"), "16:10");
    assert.equal(getCommunityTime("2026-12-05", "Minha"), "16:10");
  });
  test("Sih'a du Rabbi samedi à 17:00", () => {
    assert.equal(getCommunityTime("2026-12-05", "Sih'a du Rabbi"), "17:00");
  });
  test("Arvit samedi à 17:50", () => {
    assert.equal(getCommunityTime("2026-12-05", "Arvit"), "17:50");
  });
  test("limite du Chéma samedi à 09:42", () => {
    assert.equal(getCommunityTime("2026-12-05", "Limite Shema M\"A"), "09:42");
  });
  test("seconde limite du Chéma samedi à 10:33", () => {
    assert.equal(getCommunityTime("2026-12-05", "Limite Shema GR\"A"), "10:33");
  });
  test("retour aux horaires habituels dimanche 6 décembre", () => {
    assert.equal(getCommunitySchedule("2026-12-06"), null);
    assert.equal(getCommunityMinha("2026-12-06"), null);
  });
});

describe("exceptions limitées aux dates indiquées", () => {
  test("aucune exception hors des deux weekends", () => {
    assert.equal(getCommunitySchedule("2026-10-11"), null);
    assert.equal(getCommunitySchedule("2026-10-15"), null);
    assert.equal(getCommunitySchedule("2026-10-23"), null);
    assert.equal(getCommunitySchedule("2026-10-24"), null);
  });
});
